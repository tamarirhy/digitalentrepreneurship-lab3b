import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard({ name, email, onLogout }) {
  // The list of messages from the database, and what the user is typing
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  // Ask the server for the latest messages
  const loadMessages = async () => {
    try {
      const response = await axios.get('/messages');
      setMessages(response.data.messages);
    } catch (err) {
      setError('Could not load messages.');
    }
  };

  // Load the messages once, when the dashboard first appears
  useEffect(() => {
    loadMessages();
  }, []);

  // Send the new message to the server, then reload the list
  const handlePost = async () => {
    setError('');
    try {
      await axios.post('/messages', { name, text });
      setText('');
      loadMessages();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not post message.');
    }
  };

  return (
    <div className="dashboard">
      <h2>Welcome to Your Dashboard</h2>
      <div className="user-greeting">
        <h3>Hello, {name}! </h3>
        <p>You've successfully logged in with: {email}</p>
      </div>

      <div className="dashboard-content">
        <h3>Message Board</h3>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message..."
        />
        <button onClick={handlePost}>Post</button>
        {error && <p className="message">{error}</p>}

        <ul className="message-list">
          {messages.map((m) => (
            <li key={m.id}>
              <strong>{m.name}</strong>: {m.text}
              <small>{new Date(m.created_at).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Log Out
      </button>
    </div>
  );
}

export default Dashboard;
