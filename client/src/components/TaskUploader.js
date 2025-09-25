import React, { useState } from 'react';
import api from '../services/api';

const TaskUploader = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      // Basic client-side validation for file type
      const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
      if (validTypes.includes(uploadedFile.type)) {
        setFile(uploadedFile);
        setMessage('');
      } else {
        setFile(null);
        setMessage('Invalid file type. Please upload a CSV, XLSX, or AXLS file.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('listFile', file);

    try {
      await api.post('/tasks/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage('File uploaded and lists distributed successfully!');
      setFile(null);
    } catch (err) {
      setMessage('Error uploading file. Check file format or server logs.');
    }
  };

  return (
    <div className="form-container">
      <h2>Upload and Distribute Lists</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".csv, .xlsx, .axls" onChange={handleFileChange} />
        <button type="submit">Upload & Distribute</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default TaskUploader;