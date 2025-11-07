import React from 'react';
import { motion } from 'framer-motion';

interface Student {
  name: string;
  progress: number;
  streak: number;
}

const students: Student[] = [
  { name: 'Juan Pérez', progress: 80, streak: 5 },
  { name: 'María Gómez', progress: 60, streak: 3 },
  { name: 'Luis Fernández', progress: 40, streak: 2 },
  { name: 'Ana Torres', progress: 100, streak: 10 },
];

export default function StudentTable() {
  return (
    <div style={{ marginTop: '2rem', borderRadius: '0.5rem', overflow: 'hidden', flex: 1 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#3b82f6', color: 'white' }}>
          <tr>
            <th style={{ padding: '0.75rem' }}>Nombre</th>
            <th>Progreso (%)</th>
            <th>Racha 🔥</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, idx) => (
            <motion.tr
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              style={{ backgroundColor: idx % 2 === 0 ? '#f3f4f6' : '#e5e7eb' }}
            >
              <td style={{ padding: '0.75rem' }}>{student.name}</td>
              <td>{student.progress}%</td>
              <td>{student.streak}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
