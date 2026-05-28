// Employee management — add form + list table
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Employee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [empNum, setEmpNum] = useState('');
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [position, setPosition] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [hired, setHired] = useState('');
  const [deptCode, setDeptCode] = useState('');
  const [msg, setMsg] = useState('');

  const headers = () => ({ Authorization: 'Bearer ' + localStorage.getItem('token') });

  // Fetch employees and departments on mount
  useEffect(() => {
    axios.get('http://localhost:5000/api/employees', { headers: headers() }).then(r => setEmployees(r.data)).catch(() => {});
    axios.get('http://localhost:5000/api/departments', { headers: headers() }).then(r => setDepartments(r.data)).catch(() => {});
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await axios.post('http://localhost:5000/api/employees', {
        employeeNumber: empNum, FirstName: fname, LastName: lname, Position: position,
        Address: address, Telephone: phone, Gender: gender, hiredDate: hired, DepartementCode: deptCode
      }, { headers: headers() });
      setMsg('Employee added successfully');
      setEmpNum(''); setFname(''); setLname(''); setPosition('');
      setAddress(''); setPhone(''); setGender('Male'); setHired(''); setDeptCode('');
      const r = await axios.get('http://localhost:5000/api/employees', { headers: headers() });
      setEmployees(r.data);
    } catch {
      setMsg('Error adding employee');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Employee Management</h2>
      {msg && (
        <div className={'p-3 rounded mb-4 ' + (msg.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-lime-100 text-lime-700')}>{msg}</div>
      )}
      <div className="bg-white rounded-lg shadow-xl p-6 mb-6 border border-green-400">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Add New Employee</h3>
        <form onSubmit={addEmployee} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Employee Number</label>
            <input type="text" value={empNum} onChange={e => setEmpNum(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">First Name</label>
            <input type="text" value={fname} onChange={e => setFname(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Last Name</label>
            <input type="text" value={lname} onChange={e => setLname(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Position</label>
            <input type="text" value={position} onChange={e => setPosition(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
            <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Telephone</label>
            <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Gender</label>
            <select value={gender} onChange={e => setGender(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500">
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Hired Date</label>
            <input type="date" value={hired} onChange={e => setHired(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Department</label>
            <select value={deptCode} onChange={e => setDeptCode(e.target.value)} className="w-full px-3 py-2 border-2 border-gray-400 shadow-lg rounded-xl focus:outline-none focus:border-lime-500" required>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d.DepartementCode} value={d.DepartementCode}>{d.DepartementName} ({d.DepartementCode})</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 lg:col-span-3 flex justify-end">
            <button type="submit" className="bg-lime-500 text-white px-6 py-2 rounded hover:bg-lime-600 transition">Add Employee</button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-green-400 italic font-bold border-b">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">Emp#</th>
              <th className="px-4 py-3 text-left text-gray-700">Name</th>
              <th className="px-4 py-3 text-left text-gray-700">Position</th>
              <th className="px-4 py-3 text-left text-gray-700">Dept</th>
              <th className="px-4 py-3 text-left text-gray-700">Phone</th>
              <th className="px-4 py-3 text-left text-gray-700">Gender</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr><td colSpan="6" className="px-4 py-6 text-center text-gray-500">No employees found</td></tr>
            ) : (
              employees.map(emp => (
                <tr key={emp._id} className=" hover:odd:bg-gray-100 odd:bg-gray-300 hover:even:bg-white even:bg-gray-200">
                  <td className="px-4 py-3">{emp.employeeNumber}</td>
                  <td className="px-4 py-3">{emp.FirstName} {emp.LastName}</td>
                  <td className="px-4 py-3">{emp.Position}</td>
                  <td className="px-4 py-3">{emp.DepartementCode}</td>
                  <td className="px-4 py-3">{emp.Telephone}</td>
                  <td className="px-4 py-3">{emp.Gender}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
