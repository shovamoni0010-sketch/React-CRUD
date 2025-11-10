

import React, { useState, useEffect } from 'react';

const apiUrl = 'http://localhost/makelistfetchapi/index.php';

export default function Crud() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', salary: '' });
  const [editEmail, setEditEmail] = useState(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 3;

  // fetch users
  const fetchUsers = async () => {
    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // handle input
  const handleChange = e => setForm({ ...form, [e.target.id]: e.target.value });

  // add or update
  const handleSubmit = async e => {
    e.preventDefault();
    const { name, email, salary } = form;
    if (!name || !email || !salary) return;

    try {
      await fetch(apiUrl, {
        method: editEmail ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      setUsers(
        editEmail
          ? users.map(u => (u.email === editEmail ? form : u))
          : [...users, form]
      );

      setForm({ name: '', email: '', salary: '' });
      setEditEmail(null);
    } catch (err) {
      console.error('Error saving user:', err);
    }
  };

  // delete
  const handleDelete = async email => {
    try {
      await fetch(`${apiUrl}?email=${encodeURIComponent(email)}`, {
        method: 'DELETE',
      });
      setUsers(users.filter(u => u.email !== email));
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  // edit
  const handleEdit = user => {
    setForm(user);
    setEditEmail(user.email);
  };

  // search
  const filteredUsers = users.filter(
    u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  // pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const startIdx = (currentPage - 1) * usersPerPage;
  const currentUsers = filteredUsers.slice(startIdx, startIdx + usersPerPage);

  return (
    <div className="p-6 font-mono max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Information</h1>

      <input
        className="p-2 border rounded mb-4 w-full max-w-sm"
        placeholder="Search..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <form className="flex gap-2 mb-6 flex-wrap" onSubmit={handleSubmit}>
        {['name', 'email', 'salary'].map(k => (
          <input
            key={k}
            id={k}
            type={k === 'salary' ? 'number' : 'text'}
            placeholder={k.charAt(0).toUpperCase() + k.slice(1)}
            value={form[k]}
            onChange={handleChange}
            disabled={k === 'email' && editEmail}
            className="p-2 border rounded flex-1 min-w-[150px]"
          />
        ))}

        <button className="bg-black text-white px-4 rounded">
          {editEmail ? 'Update' : '+ Add'}
        </button>
      </form>

      <table className="min-w-full border rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Salary</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((u, idx) => (
            <tr key={`${u.email}-${idx}`} className="text-center">
              <td className="p-2 border">{startIdx + idx + 1}</td>
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">{u.salary}</td>
              <td className="p-2 border space-x-2">
                <button
                  className="bg-black text-white px-2 rounded"
                  onClick={() => handleEdit(u)}
                >
                  Edit
                </button>
                <button
                  className="bg-black text-white px-2 rounded"
                  onClick={() => handleDelete(u.email)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === i + 1 ? 'bg-black text-white' : ''
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
