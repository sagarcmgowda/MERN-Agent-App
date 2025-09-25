const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const Task = require('../models/Task');
const User = require('../models/User');
const { protect, admin } = require('../middlewares/auth');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// --- 1. Multer Setup for file uploads ---
// NOTE: 'uploads/' folder must exist in the server root directory.
const upload = multer({
    dest: 'uploads/',
    fileFilter: (req, file, cb) => {
        // Allowing common CSV MIME types
        if (file.mimetype === 'text/csv' || file.mimetype === 'application/vnd.ms-excel') {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type, only CSV is allowed!'), false);
        }
    }
});

// @route POST /api/tasks/upload
// @desc Upload a CSV file and distribute tasks (Admin only)
router.post('/upload', protect, admin, (req, res) => {
    
    // Call Multer's single file middleware
    upload.single('listFile')(req, res, async function (err) {
        
        // Explicit Multer Error Handling
        if (err instanceof multer.MulterError) {
            console.error("MULTER ERROR (File System/Config):", err.message);
            return res.status(400).json({ message: `Multer Error: ${err.message}. Check if 'uploads/' folder exists.` });
        } else if (err) {
            console.error("General Upload Error:", err.message);
            return res.status(400).json({ message: `Upload Error: ${err.message}` });
        }
        
        // --- Start Core Logic ---
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const tasks = [];
        // Correctly join the absolute path using process.cwd()
        const filePath = path.join(process.cwd(), req.file.path); 

        try {
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => {
                    // Validation using actual CSV headers
                    if (data.ClientName && data.ContactNumber) { 
                        tasks.push(data);
                    }
                })
                .on('end', async () => {
                    fs.unlinkSync(filePath); // Clean up the uploaded file

                    if (tasks.length === 0) {
                        return res.status(400).json({ message: 'CSV file is empty or missing required headers (ClientName, ContactNumber)' });
                    }

                    const agents = await User.find({ role: 'agent' }).select('_id');
                    if (agents.length === 0) {
                        return res.status(400).json({ message: 'No agents available for distribution' });
                    }

                    // Round-robin distribution and MAPPING LOGIC WITH .trim()
                    const newTasks = tasks.map((task, index) => {
                        const agentIndex = index % agents.length;
                        return {
                            // Apply .trim() to ensure clean string data and check for null
                            firstName: task.ClientName ? task.ClientName.trim() : null,
                            phone: task.ContactNumber ? task.ContactNumber.trim() : null,
                            priority: task.Priority ? task.Priority.trim() : 'Medium', // Use default if field is missing/empty
                            status: task.Status ? task.Status.trim() : 'New',         // Use default if field is missing/empty
                            notes: task.Notes ? task.Notes.trim() : '',
                            assignedTo: agents[agentIndex]._id
                        };
                    });

                    // 🛑 CORRECTED: Added robust try...catch for database insertion
                    try {
                        await Task.insertMany(newTasks, { ordered: false });
                        res.status(200).json({ message: 'Lists distributed successfully' });
                    } catch (dbError) {
                        // This prints the actual Mongoose validation error to the terminal
                        console.error("MONGO DB INSERTION ERROR:", dbError.message); 
                        
                        // Provide a more specific error message to the client
                        if (dbError.name === 'ValidationError') {
                            return res.status(400).json({ message: `Database Validation Failed: ${dbError.message}. Check CSV data for enum violations (Priority/Status).` });
                        }
                        return res.status(500).json({ message: 'Database error during task insertion. Check server logs.' });
                    }
                })
                // Add error handling for streaming/parsing
                .on('error', (err) => {
                    fs.unlinkSync(filePath); // Cleanup on error
                    console.error("CSV STREAM ERROR:", err.message);
                    return res.status(500).json({ message: 'CSV parsing failed. Check file encoding or structure.' });
                });
        } catch (err) {
            // Catches synchronous errors
            console.error("FILE READ CATCH ERROR:", err.message);
            res.status(500).json({ message: 'Server error during file processing' });
        }
    });
});

// @route GET /api/tasks
// @desc Get tasks for the user (Admin sees all, Agent sees their own)
router.get('/', protect, async (req, res) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.find().populate('assignedTo', 'name email');
        } else {
            tasks = await Task.find({ assignedTo: req.user.id });
        }
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;