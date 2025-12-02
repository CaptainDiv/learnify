import { useState, useEffect } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // Fetch all users when page loads
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Add a new user
  function addUser(e) {
    e.preventDefault();

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    })
      .then(res => res.json())
      .then(newUser => {
        setUsers([...users, newUser]);
        setName("");
      });
  }

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">User Manager</h1>

      {/* Add User Form */}
      <form onSubmit={addUser} className="mb-6">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Add User
        </button>
      </form>

      {/* Render Users */}
      <h2 className="text-xl font-semibold mb-2">Users:</h2>
      <ul className="space-y-2">
        {users.map(user => (
          <li key={user.id} className="p-3 bg-gray-100 rounded">
            {user.id}. {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
