const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    // Required fields mapped from CSV: ClientName -> firstName, ContactNumber -> phone
    firstName: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        required: true 
    },
    
    // Fields for distribution/status tracking from CSV
    priority: { 
        type: String, 
        enum: ['Low', 'Medium', 'High'], // Strictly enforced enum values
        default: 'Medium' 
    },
    status: { 
        type: String, 
        enum: ['New', 'Pending', 'Completed', 'Closed'], // Strictly enforced enum values
        default: 'New', 
        required: true 
    },
    
    // Notes field from CSV
    notes: { 
        type: String 
    },
    
    // Required reference field for round-robin distribution
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    // Add timestamps for tracking creation/update time
    timestamps: true
});

// IMPORTANT: Export the Mongoose MODEL, which contains methods like insertMany
module.exports = mongoose.model('Task', taskSchema);