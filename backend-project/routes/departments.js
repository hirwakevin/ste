// Department CRUD routes
const express = require('express');
const router = express.Router();
const Department = require('../models/Department');

router.post('/', async (req, res) => {
  try {
    const department = new Department(req.body);
    await department.save();
    res.status(201).json({ message: 'Department created', department });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });
    res.json(departments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:code', async (req, res) => {
  try {
    const department = await Department.findOne({ DepartementCode: req.params.code.toUpperCase() });
    if (!department) return res.status(404).json({ message: 'Department not found' });
    res.json(department);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
