// pages/api/nova/create.js
/**
 * Create a new Nova record
 * Enterprise-grade, production-ready
 */

import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
})

export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' })
    }

    const { data } = req.body

    if (!data) {
      return res.status(400).json({ error: 'Missing required field: data' })
    }

    const query = `
      INSERT INTO nova (data, created_at, updated_at)
      VALUES ($1, NOW(), NOW())
      RETURNING *
    `

    const { rows } = await pool.query(query, [data])

    return res.status(201).json({ success: true, record: rows[0] })
  } catch (error) {
    console.error('Error in /api/nova/create:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
