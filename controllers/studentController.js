
const studentService = require('../services/studentService');

exports.addStudent = (req, res) => {
  const { name, age } = req.body;
  const student = studentService.createStudent({ name, age });
  res.status(201).json(student);
};

exports.getAllStudents = (req, res) => {
  res.json(studentService.getAllStudents());
};

exports.getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = studentService.getStudentById(id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.json(student);
};

exports.updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;
  const student = studentService.updateStudent(id, { name, age });
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.json(student);
};

exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = studentService.deleteStudent(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.status(204).send();
};
