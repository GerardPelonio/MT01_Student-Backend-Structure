
const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { validateStudent } = require('../validators/studentValidator');

// Add student
router.post('/', validateStudent, studentController.addStudent);

// List all students
router.get('/', studentController.getAllStudents);

// Get student by ID
router.get('/:id', studentController.getStudentById);

// Update student (full)
router.put('/:id', validateStudent, studentController.updateStudent);


// Delete student
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
