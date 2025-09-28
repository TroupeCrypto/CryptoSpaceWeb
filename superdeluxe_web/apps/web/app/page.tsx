export default function HomePage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Troupe Inc.</h1>
      <p>Welcome. Use the dashboard to manage data.</p>
      <ul>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/dashboard/users">Users</a></li>
        <li><a href="/dashboard/settings">Settings</a></li>
      </ul>
    </main>
  );
}
