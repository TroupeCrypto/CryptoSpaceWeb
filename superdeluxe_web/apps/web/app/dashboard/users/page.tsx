'use client';
import { useEffect, useState } from 'react';

type User = { id: number; email: string };

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then((d) => setUsers(d.users || []));
  }, []);

  return (
    <main style={{ padding: '2rem' }}>
      <h2>Users</h2>
      {users.length === 0 ? <p>No users found.</p> : (
        <ul>{users.map(u => <li key={u.id}>{u.email}</li>)}</ul>
      )}
    </main>
  );
}
