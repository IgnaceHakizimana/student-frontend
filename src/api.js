const BASE_URL = 'http://localhost:8080';

export async function getAllStudents() {
  const res = await fetch(`${BASE_URL}/student/find-all`);
  if (!res.ok) throw new Error('Failed to fetch students');
  return res.json();
}

export async function createStudent(student) {
  const res = await fetch(`${BASE_URL}/student/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || 'Failed to create student');
  }
  return res.json();
}
