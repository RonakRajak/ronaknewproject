import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const userRes = await axios.get('/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(userRes.data);
        const chatRes = await axios.get('/api/admin/chats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setChats(chatRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const deleteUser = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Users</h2>
          <div className="space-y-2">
            {users.map((u) => (
              <div key={u._id} className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow flex justify-between items-center">
                <div>
                  {u.name} ({u.email}) - {u.role}
                </div>
                <button onClick={() => deleteUser(u._id)} className="text-red-500">Delete</button>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Chats</h2>
          <div className="space-y-2">
            {chats.map((c) => (
              <div key={c._id} className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
                <p><strong>{c.userId?.name || 'Unknown'}:</strong> {c.message}</p>
                <p><strong>Bot:</strong> {c.response}</p>
                <p className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminDashboard;