import React from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function NOVA() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>NOVA Admin</h1>
      <p>Your AI is online and ready to manage tasks, employees, and assets.</p>
    </div>
  );
}
