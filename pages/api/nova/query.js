import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, command } = req.body;
  if (!userId || !command) return res.status(400).json({ error: 'Missing fields' });

  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT memory FROM nova_state WHERE user_id = $1',
      [userId]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });

    const memory = result.rows[0].memory || {};
    memory.lastCommand = command;

    await client.query(
      'UPDATE nova_state SET memory = $1, last_updated = NOW() WHERE user_id = $2',
      [memory, userId]
    );

    res.status(200).json({ memory });
  } finally {
    client.release();
  }
}
