import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [signal, setSignal] = useState(0);
  const handleCreated = () => setSignal(s => s + 1);
  return (
    <div style={{ padding: 20 }}>
      {' '}
      <h1>Student Management</h1> <StudentForm onStudentCreated={handleCreated} /> <hr /> <StudentList refreshSignal={signal} />{' '}
    </div>
  );
}
export default App;
