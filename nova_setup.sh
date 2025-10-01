#!/bin/bash
set -e

echo "=== Starting NOVA full setup & persistence test ==="

# 1️⃣ Ensure project root
cd ~/Desktop/CryptoSpaceWeb || { echo "Repo not found!"; exit 1; }

# 2️⃣ Create .env.local if missing
if [ ! -f .env.local ]; then
cat > .env.local << 'EOF'
DATABASE_URL=postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE
EOF
  echo "✅ Created .env.local. Replace USERNAME, PASSWORD, HOST, PORT, DATABASE with your Neon creds."
fi

# Export DATABASE_URL for current session
export DATABASE_URL=$(grep DATABASE_URL .env.local | cut -d '=' -f2-)
echo "✅ DATABASE_URL exported for local testing."

# 3️⃣ Create NOVA API directories if missing
mkdir -p pages/api/nova
echo "✅ Verified/created pages/api/nova/"

# 4️⃣ Create init.js
cat > pages/api/nova/init.js << 'EOF'
// pages/api/nova/init.js
import { Pool } from "pg";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "Missing userId" });
  try {
    await pool.query(
      `INSERT INTO users (id, activated, memory, last_updated)
       VALUES ($1, true, '{}'::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE
       SET activated = true, last_updated = NOW()`,
      [userId]
    );
    res.status(200).json({ success: true, userId });
  } catch (err) { console.error("NOVA INIT ERROR:", err); res.status(500).json({ error: "DB error" }); }
}
EOF
echo "✅ Created pages/api/nova/init.js"

# 5️⃣ Create memory.js
cat > pages/api/nova/memory.js << 'EOF'
// pages/api/nova/memory.js
import { Pool } from "pg";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { userId, memoryUpdate } = req.body;
  if (!userId || !memoryUpdate) return res.status(400).json({ error: "Missing userId or memoryUpdate" });
  try {
    await pool.query(
      `UPDATE users
       SET memory = memory || $2::jsonb,
           last_updated = NOW()
       WHERE id = $1`,
      [userId, JSON.stringify(memoryUpdate)]
    );
    res.status(200).json({ success: true });
  } catch (err) { console.error("NOVA MEMORY ERROR:", err); res.status(500).json({ error: "DB error" }); }
}
EOF
echo "✅ Created pages/api/nova/memory.js"

# 6️⃣ Create query.js
cat > pages/api/nova/query.js << 'EOF'
// pages/api/nova/query.js
import { Pool } from "pg";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

function processCommand(memory, command) {
  return { ...memory, lastCommand: command, timestamp: new Date().toISOString() };
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { userId, command } = req.body;
  if (!userId || !command) return res.status(400).json({ error: "Missing userId or command" });
  try {
    const client = await pool.connect();
    const result = await client.query(`SELECT memory FROM users WHERE id = $1`, [userId]);
    const currentMemory = result.rows[0]?.memory || {};
    const updatedMemory = processCommand(currentMemory, command);
    await client.query(`UPDATE users SET memory = $2::jsonb, last_updated = NOW() WHERE id = $1`, [userId, JSON.stringify(updatedMemory)]);
    client.release();
    res.status(200).json({ success: true, memory: updatedMemory });
  } catch (err) { console.error("NOVA QUERY ERROR:", err); res.status(500).json({ error: "DB error" }); }
}
EOF
echo "✅ Created pages/api/nova/query.js"

# 7️⃣ Install ESLint plugin
npm install eslint-plugin-security --save-dev
echo "✅ Installed eslint-plugin-security"

# 8️⃣ Create .eslintrc.json if missing
if [ ! -f .eslintrc.json ]; then
cat > .eslintrc.json << 'EOF'
{
  "env": { "browser": true, "es2021": true, "node": true },
  "extends": ["eslint:recommended", "plugin:security/recommended"],
  "plugins": ["security"],
  "rules": {}
}
EOF
echo "✅ Created default .eslintrc.json"
fi

# 9️⃣ Start server in background
echo "Starting Next.js server..."
npm run dev &
SERVER_PID=$!
sleep 5  # give server a few seconds to spin up

#  🔟 Run persistence test script
if [ -f scripts/test-nova-persistence.js ]; then
  echo "Running NOVA persistence tests..."
  node scripts/test-nova-persistence.js
else
  echo "⚠️ test-nova-persistence.js not found. Skipping test."
fi

# 1️⃣1️⃣ Kill background server
kill $SERVER_PID
echo "✅ NOVA setup & persistence test complete!"
