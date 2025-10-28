import React, { useEffect, useState } from 'react';
import { getAllStudents } from '../api';

export default function StudentList({ refreshSignal }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message || 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    load();
  }, [refreshSignal]);
  if (loading) return <div>Loading students...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  return (
    <table border="1" cellPadding="8">
      {' '}
      <thead>
        {' '}
        <tr>
          {' '}
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Phone</th>{' '}
        </tr>{' '}
      </thead>{' '}
      <tbody>
        {' '}
        {students.map(s => (
          <tr key={s.id}>
            {' '}
            <td>{s.id}</td> <td>{s.firstName}</td> <td>{s.lastName}</td> <td>{s.email}</td> <td>{s.phoneNumber}</td>{' '}
          </tr>
        ))}{' '}
      </tbody>{' '}
    </table>
  );
}
