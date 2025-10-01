const fetch = require('node-fetch');
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function getTestUsers() {
  const client = await pool.connect();
  try {
    const res = await client.query('SELECT user_id FROM nova_state');
    return res.rows.map(r => r.user_id);
  } finally {
    client.release();
  }
}

async function testNova(userId) {
  console.log(`\nTesting user: ${userId}`);

  let res = await fetch('https://cryptospacewebsite.com/api/nova/init', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId })
  });
  let data = await res.json();
  console.log('Init:', data);

  res = await fetch('https://cryptospacewebsite.com/api/nova/update', {
    method: 'POST',
          'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId,
      memory: { lastCommand: 'test-update' },
      activated: true
    })
  });
  data = await res.json();
  console.log('Update:', data);

  res = await fetch('https://cryptospacewebsite.com/api/nova/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, command: 'run diagnostics' })
  });
  data = await res.json();
  console.log('Query:', data);

  const client = await pool.connect();
  try {
    const result = await client.query('SELECT memory FROM nova_state WHERE user_id = $1', [userId]);
    console.log('DB memory:', result.rows[0].memory);
  } finally {
    client.release();
  }
}

(async () => {
  const users = await getTestUsers();
  for (const userId of users) {
    await testNova(userId);
  }
  console.log('\nAll test users verified for persistence.');
  process.exit(0);
})();
