// Salary CRUD routes — PUT strips immutable fields to prevent overwrite
const express = require('express');
const router = express.Router();
const Salary = require('../models/Salary');

router.post('/', async (req, res) => {
  try {
    const salary = new Salary(req.body);
    await salary.save();
    res.status(201).json({ message: 'Salary record created', salary });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const salaryRecords = await Salary.find().sort({ createdAt: -1 });
    res.json(salaryRecords);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id);
    if (!salary) return res.status(404).json({ message: 'Salary record not found' });
    res.json(salary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update — strip system fields so they are not overwritten
router.put('/:id', async (req, res) => {
  try {
    const { _id, SalaryID, createdAt, updatedAt, ...updateData } = req.body;
    const salary = await Salary.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!salary) return res.status(404).json({ message: 'Salary record not found' });
    res.json({ message: 'Salary record updated', salary });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) return res.status(404).json({ message: 'Salary record not found' });
    res.json({ message: 'Salary record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
