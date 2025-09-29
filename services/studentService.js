// In-memory student data for demo purposes
let students = [];
let nextId = 1;

exports.createStudent = ({ name, age }) => {
  const student = { id: nextId++, name, age };
  students.push(student);
  return student;
};

exports.getAllStudents = () => students;

exports.getStudentById = (id) => students.find(s => s.id === id);

exports.updateStudent = (id, { name, age }) => {
  const student = students.find(s => s.id === id);
  if (!student) return null;
  if (name) student.name = name;
  if (age) student.age = age;
  return student;
};

exports.deleteStudent = (id) => {
  const index = students.findIndex(s => s.id === id);
  if (index === -1) return false;
  students.splice(index, 1);
  return true;
};
