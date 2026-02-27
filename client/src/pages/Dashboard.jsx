import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/admin/chats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setChats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchChats();
  }, []);

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name}</h1>
        <h2 className="text-xl font-semibold mb-2">Your chats:</h2>
        <div className="space-y-2">
          {chats.length === 0 && <p>No chats yet.</p>}
          {chats.map((c) => (
            <div key={c._id} className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
              <p><strong>You:</strong> {c.message}</p>
              <p><strong>Bot:</strong> {c.response}</p>
              <p className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;