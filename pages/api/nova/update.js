// pages/api/nova/update.js
/**
 * CryptoSpaceWeb – Nova API Update Endpoint
 * Enterprise-grade PostgreSQL integration
 * Led by ZIG ZAG (Gregg Leidy Jr., GLJ)
 */

import { Pool } from 'pg'

// Use DATABASE_URL from environment variables
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // Ensure secure connections in prod
})

export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' })
    }

    const { id, data } = req.body

    if (!id || !data) {
      return res.status(400).json({ error: 'Missing required fields: id or data' })
    }

    // Example: Update a record in your `nova` table
    const query = `
      UPDATE nova
      SET data = $2, updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `

    const { rows } = await pool.query(query, [id, data])

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Record not found' })
    }

    return res.status(200).json({ success: true, record: rows[0] })
  } catch (error) {
    console.error('Error in /api/nova/update:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
