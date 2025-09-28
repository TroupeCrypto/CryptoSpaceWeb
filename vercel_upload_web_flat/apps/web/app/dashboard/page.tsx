export default function DashboardPage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome to the Troupe dashboard.</p>
      <ul>
        <li><a href="/dashboard/users">Manage Users</a></li>
        <li><a href="/dashboard/settings">Settings</a></li>
      </ul>
    </main>
  );
}
