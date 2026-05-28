// Salary management — CRUD with auto-fill gross from employee's department
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Salary() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [empNum, setEmpNum] = useState('');
  const [gross, setGross] = useState('');
  const [deduction, setDeduction] = useState('');
  const [net, setNet] = useState('');
  const [month, setMonth] = useState('');
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');

  const headers = () => ({ Authorization: 'Bearer ' + localStorage.getItem('token') });

  // Load salaries, employees, and departments on mount
  useEffect(() => {
    loadSalaries();
    axios.get('http://localhost:5000/api/employees', { headers: headers() }).then(r => setEmployees(r.data)).catch(() => {});
    axios.get('http://localhost:5000/api/departments', { headers: headers() }).then(r => setDepartments(r.data)).catch(() => {});
  }, []);

  const loadSalaries = () => {
    axios.get('http://localhost:5000/api/salary', { headers: headers() }).then(r => setSalaries(r.data)).catch(() => {});
  };

  // Auto-calculate Net = Gross - Deduction
  const calcNet = (g, d) => {
    const n = (Number(g) || 0) - (Number(d) || 0);
    setNet(String(n));
  };

  // On employee select, auto-fill GrossSalary and TotalDeduction from the employee's department
  const handleEmpChange = (e) => {
    const val = e.target.value;
    setEmpNum(val);
    const emp = employees.find(x => x.employeeNumber === val);
    if (emp) {
      const dept = departments.find(d => d.DepartementCode === emp.DepartementCode);
      if (dept) {
        setGross(String(dept.GrossSalary));
        setDeduction(String(dept.TotalDeduction));
        calcNet(String(dept.GrossSalary), String(dept.TotalDeduction));
      }
    }
  };

  const clearForm = () => {
    setEmpNum(''); setGross(''); setDeduction(''); setNet(''); setMonth(''); setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const payload = { employeeNumber: empNum, GrossSalary: Number(gross), TotalDeduction: Number(deduction), NetSalary: Number(net), month };
    try {
      if (editId) {
        const res = await axios.put('http://localhost:5000/api/salary/' + editId, payload, { headers: headers() });
        setMsg(res.data.message || 'Salary updated');
      } else {
        const res = await axios.post('http://localhost:5000/api/salary', payload, { headers: headers() });
        setMsg(res.data.message || 'Salary added');
      }
      clearForm();
      loadSalaries();
    } catch (err) {
      const m = err.response?.data?.message || 'Error saving salary';
      setMsg(m);
    }
  };

  const editSalary = (s) => {
    setEmpNum(s.employeeNumber);
    setGross(String(s.GrossSalary));
    setDeduction(String(s.TotalDeduction));
    setNet(String(s.NetSalary));
    setMonth(s.month);
    setEditId(s._id);
  };

  const deleteSalary = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      const res = await axios.delete('http://localhost:5000/api/salary/' + id, { headers: headers() });
      setMsg(res.data.message || 'Salary deleted');
      loadSalaries();
    } catch {
      setMsg('Error deleting salary');
    }
  };

  const empName = (num) => {
    const e = employees.find(x => x.employeeNumber === num);
    return e ? e.FirstName + ' ' + e.LastName : num;
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Salary Management</h2>
      {msg && (
        <div className={'p-3 rounded mb-4 ' + (msg.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-lime-100 text-lime-700')}>{msg}</div>
      )}
      <div className="bg-white rounded-lg shadow-xl p-6 mb-6 border border-green-400">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">{editId ? 'Edit Salary' : 'Add New Salary'}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Employee</label>
            <select value={empNum} onChange={handleEmpChange} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required>
              <option value="">Select Employee</option>
              {employees.map(e => (
                <option key={e.employeeNumber} value={e.employeeNumber}>{e.employeeNumber} - {e.FirstName} {e.LastName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Month</label>
            <input type="month" value={month} onChange={e => setMonth(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Gross Salary (RWF)</label>
            <input type="number" value={gross} onChange={e => { setGross(e.target.value); calcNet(e.target.value, deduction); }} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Total Deduction (RWF)</label>
            <input type="number" value={deduction} onChange={e => { setDeduction(e.target.value); calcNet(gross, e.target.value); }} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Net Salary (RWF)</label>
            <input type="number" value={net} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl bg-lime-50 font-bold text-lime-800" readOnly />
          </div>
          <div className="md:col-span-2 lg:col-span-3 flex gap-3 justify-end">
            {editId && (
              <button type="button" onClick={clearForm} className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500 transition">Cancel</button>
            )}
            <button type="submit" className="bg-lime-500 text-white px-6 py-2 rounded hover:bg-lime-600 transition">{editId ? 'Update' : 'Add'} Salary</button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-green-400 italic font-bold border-b">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">SalaryID</th>
              <th className="px-4 py-3 text-left text-gray-700">Employee</th>
              <th className="px-4 py-3 text-right text-gray-700">Gross</th>
              <th className="px-4 py-3 text-right text-gray-700">Deduction</th>
              <th className="px-4 py-3 text-right text-gray-700">Net Salary</th>
              <th className="px-4 py-3 text-center text-gray-700">Month</th>
              <th className="px-4 py-3 text-center text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {salaries.length === 0 ? (
              <tr><td colSpan="7" className="px-4 py-6 text-center text-gray-500">No salary records found</td></tr>
            ) : (
              salaries.map(s => (
                <tr key={s._id} className="hover:odd:bg-gray-100 odd:bg-gray-300 hover:even:bg-white even:bg-gray-200">
                  <td className="px-4 py-3">{s.SalaryID}</td>
                  <td className="px-4 py-3">{empName(s.employeeNumber)}</td>
                  <td className="px-4 py-3 text-right">{s.GrossSalary.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">{s.TotalDeduction.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-semibold text-lime-700">{s.NetSalary.toLocaleString()} RWF</td>
                  <td className="px-4 py-3 text-center">{s.month}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex gap-2 justify-center">
                      <button onClick={() => editSalary(s)} className="bg-lime-600 text-white px-3 py-1 rounded text-xs hover:bg-lime-700">Edit</button>
                      <button onClick={() => deleteSalary(s._id)} className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600">Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
