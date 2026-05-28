// Salary model — auto-increment SalaryID via pre-save hook
const mongoose = require('mongoose');

const salarySchema = new mongoose.Schema({
  SalaryID: {
    type: Number,
    unique: true,
    sparse: true
  },
  employeeNumber: {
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
  },
  NetSalary: {
    type: Number,
    required: true
  },
  month: {
    type: String,
    required: true
  }
}, { timestamps: true });

// Auto-increment SalaryID before saving a new record
salarySchema.pre('save', async function () {
  if (!this.SalaryID) {
    const last = await this.constructor.findOne({ SalaryID: { $ne: null } }).sort({ SalaryID: -1 });
    this.SalaryID = last ? last.SalaryID + 1 : 1;
  }
});

module.exports = mongoose.model('Salary', salarySchema);
