import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    };
    
    const loggedInUser = JSON.parse(localStorage.getItem('user'));
    if (loggedInUser) {
      setUser(loggedInUser);
      fetchTasks();
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <button onClick={handleLogout}>Logout</button>
        {user.role === 'admin' && (
          <>
            <button onClick={() => navigate('/agents')}>Manage Agents</button>
            <button onClick={() => navigate('/upload')}>Upload Lists</button>
          </>
        )}
      </nav>
      <h2>{user.role === 'admin' ? 'Admin Dashboard' : 'Agent Dashboard'}</h2>
      {user.role === 'admin' ? (
        <h3>All Distributed Tasks</h3>
      ) : (
        <h3>My Assigned Tasks</h3>
      )}
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id} className="task-item">
            <strong>{task.firstName}</strong> - {task.phone}
            {user.role === 'admin' && task.assignedTo && ` (Assigned to: ${task.assignedTo.name})`}
            <p className="task-notes">Notes: {task.notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;