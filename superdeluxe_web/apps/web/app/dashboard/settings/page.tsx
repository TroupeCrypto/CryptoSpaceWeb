'use client';
import { useState } from 'react';

export default function SettingsPage() {
  const [theme, setTheme] = useState<'light'|'dark'>('light');
  return (
    <main style={{ padding: '2rem' }}>
      <h2>Settings</h2>
      <label>Theme:&nbsp;
        <select value={theme} onChange={(e) => setTheme(e.target.value as 'light'|'dark')}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </main>
  );
}
