// Reports route — builds enriched payroll by joining salary + employee + department
const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Department = require('../models/Department');
const Salary = require('../models/Salary');

router.get('/payroll', async (req, res) => {
  try {
    const salaries = await Salary.find().sort({ createdAt: -1 });
    const employees = await Employee.find();
    const departments = await Department.find();

    // Map department code → name
    const deptMap = {};
    departments.forEach(d => { deptMap[d.DepartementCode] = d.DepartementName; });

    // Map employee number → full employee object
    const empMap = {};
    employees.forEach(e => { empMap[e.employeeNumber] = e; });

    // Enrich each salary record with employee details and department name
    const payroll = salaries.map(s => {
      const emp = empMap[s.employeeNumber] || {};
      const deptCode = emp.DepartementCode || '';
      return {
        employeeNumber: s.employeeNumber,
        FirstName: emp.FirstName || 'N/A',
        LastName: emp.LastName || 'N/A',
        Position: emp.Position || 'N/A',
        Departement: deptMap[deptCode] || deptCode || 'N/A',
        GrossSalary: s.GrossSalary,
        TotalDeduction: s.TotalDeduction,
        NetSalary: s.NetSalary,
        month: s.month
      };
    });

    res.json(payroll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
