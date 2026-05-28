// Department model — PK: DepartementCode, includes GrossSalary and TotalDeduction
const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  DepartementCode: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  DepartementName: {
    type: String,
    required: true
  },
  GrossSalary: {
    type: Number,
    required: true
  },
  TotalDeduction: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
