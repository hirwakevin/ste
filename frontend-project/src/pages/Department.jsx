// Department management — add form + list table
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Department() {
  const [departments, setDepartments] = useState([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [gross, setGross] = useState('');
  const [deduction, setDeduction] = useState('');
  const [msg, setMsg] = useState('');

  const headers = () => ({ Authorization: 'Bearer ' + localStorage.getItem('token') });

  // Fetch departments on mount
  useEffect(() => {
    axios.get('http://localhost:5000/api/departments', { headers: headers() }).then(r => setDepartments(r.data)).catch(() => {});
  }, []);

  const addDepartment = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await axios.post('http://localhost:5000/api/departments', {
        DepartementCode: code.toUpperCase(), DepartementName: name, GrossSalary: Number(gross), TotalDeduction: Number(deduction)
      }, { headers: headers() });
      setMsg('Department added successfully');
      setCode(''); setName(''); setGross(''); setDeduction('');
      const r = await axios.get('http://localhost:5000/api/departments', { headers: headers() });
      setDepartments(r.data);
    } catch {
      setMsg('Error adding department');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Department Management</h2>
      {msg && (
        <div className={'p-3 rounded mb-4 ' + (msg.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-lime-100 text-lime-700')}>{msg}</div>
      )}
      <div className="bg-white rounded-lg shadow-xl p-6 mb-6 border border-green-400">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Add New Department</h3>
        <form onSubmit={addDepartment} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Department Code</label>
            <input type="text" value={code} onChange={e => setCode(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500 uppercase" placeholder="e.g. CW" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Department Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Gross Salary (RWF)</label>
            <input type="number" value={gross} onChange={e => setGross(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Total Deduction (RWF)</label>
            <input type="number" value={deduction} onChange={e => setDeduction(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div className="col-span-2 lg:col-span-4 flex justify-end">
            <button type="submit" className="bg-lime-500 text-white px-6 py-2 rounded hover:bg-lime-600 transition">Add Department</button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-green-400 italic font-bold border-b">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">Code</th>
              <th className="px-4 py-3 text-left text-gray-700">Department</th>
              <th className="px-4 py-3 text-right text-gray-700">Gross Salary</th>
              <th className="px-4 py-3 text-right text-gray-700">Total Deduction</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr><td colSpan="4" className="px-4 py-6 text-center text-gray-500">No departments found</td></tr>
            ) : (
              departments.map(d => (
                <tr key={d._id} className="hover:odd:bg-gray-100 odd:bg-gray-300 hover:even:bg-white even:bg-gray-200">
                  <td className="px-4 py-3 font-medium">{d.DepartementCode}</td>
                  <td className="px-4 py-3">{d.DepartementName}</td>
                  <td className="px-4 py-3 text-right">{d.GrossSalary.toLocaleString()} RWF</td>
                  <td className="px-4 py-3 text-right">{d.TotalDeduction.toLocaleString()} RWF</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
