"use client";

import React, { useEffect, useState } from "react";

export default function MediaDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Test users for media
  const mediaUsers = ["media-user1", "media-user2"]; // Replace with actual user IDs

  const fetchUsers = async () => {
    try {
      const fetched = [];
      for (const userId of mediaUsers) {
        const res = await fetch("/api/nova/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });
        const data = await res.json();
        fetched.push({ userId, ...data });
      }
      setUsers(fetched);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const activateUser = async (userId) => {
    const res = await fetch("/api/nova/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, memory: { lastCommand: "activated via Media Dashboard" }, activated: true }),
    });
    const data = await res.json();
    setUsers((prev) => prev.map(u => u.userId === userId ? { ...u, ...data } : u));
  };

  const deactivateUser = async (userId) => {
    const res = await fetch("/api/nova/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, memory: { lastCommand: "deactivated via Media Dashboard" }, activated: false }),
    });
    const data = await res.json();
    setUsers((prev) => prev.map(u => u.userId === userId ? { ...u, ...data } : u));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div>Loading Media Dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Media Dashboard</h1>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {users.map(user => (
          <div key={user.userId} style={{ border: "1px solid #ccc", padding: "10px", width: "220px" }}>
            <h3>{user.userId}</h3>
            <p>Activated: {user.activated ? "Yes" : "No"}</p>
            <button onClick={() => activateUser(user.userId)} style={{ marginRight: "5px" }}>Activate</button>
            <button onClick={() => deactivateUser(user.userId)}>Deactivate</button>
            <pre style={{ marginTop: "5px", fontSize: "12px" }}>{JSON.stringify(user.memory, null, 2)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
