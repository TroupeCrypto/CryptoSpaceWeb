import { Pool } from 'pg';

const pool = new Pool({
  connectionString: proc  connectioABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { userId, memory, activated } = req.body;
  if (!userId || memory === undefined || activated === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  const client = await pool.connect();
  try {
    const query = `
      UPDATE nova_state
      SET memory = $1, activated = $2, last_updated = NOW()
      WHERE user_id = $3
      RETURNING *;
    `;
    const result = await client.query(query, [memory, activated, userId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(result.rows[0]);
  } finally {
    client.release();
  }
}
