import React, { useState } from 'react';
import api from '../services/api';

const AgentManagement = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/agents', formData);
      setMessage('Agent created successfully!');
      setFormData({ name: '', email: '', mobileNumber: '', password: '' });
    } catch (err) {
      setMessage('Error creating agent. Please try again.');
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Agent</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="mobileNumber" placeholder="Mobile Number" value={formData.mobileNumber} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit">Add Agent</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AgentManagement;