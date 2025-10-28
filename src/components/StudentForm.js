import React, { useState } from 'react';
import { createStudent } from '../api';

export default function StudentForm({ onStudentCreated }) {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);
    if (!firstName || !lastName || !email) {
      setError('Please fill required fields (firstName, lastName, email).');
      return;
    }
    setLoading(true);
    try {
      const student = { firstName, lastName, email, phoneNumber };
      const created = await createStudent(student);
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhoneNumber('');
      if (onStudentCreated) onStudentCreated(created);
    } catch (err) {
      setError(err.message || 'Error creating student');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {' '}
      {error && <div style={{ color: 'red' }}>{error}</div>}{' '}
      <div>
        {' '}
        <label>First Name</label> <input value={firstName} onChange={e => setFirstName(e.target.value)} required />{' '}
      </div>{' '}
      <div>
        {' '}
        <label>Last Name</label> <input value={lastName} onChange={e => setLastName(e.target.value)} required />{' '}
      </div>{' '}
      <div>
        {' '}
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />{' '}
      </div>{' '}
      <div>
        {' '}
        <label>Phone Number</label> <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} />{' '}
      </div>{' '}
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Add Student'}
      </button>{' '}
    </form>
  );
}
