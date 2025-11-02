import React from 'react';
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Search Filter 🔍</h2>
      <input
        type="text"
        placeholder="Search user by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "15px" }}
      />

      {filteredUsers.map((user) => (
        <div key={user.id} style={{ padding: "10px 0", borderBottom: "1px solid #ddd" }}>
          <strong>{user.name}</strong> — {user.email}
        </div>
      ))}
    </div>
  );
}

export default App;
