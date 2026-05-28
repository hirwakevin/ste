// Dashboard — stat cards, salary bar chart, and employee overview table
import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Building2, DollarSign, BarChart3 } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ employees: 0, departments: 0, salaries: 0, totalPayroll: 0 });
  const [salaryChart, setSalaryChart] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [deptMap, setDeptMap] = useState({});

  const headers = () => ({ Authorization: 'Bearer ' + localStorage.getItem('token') });

  // Fetch employees, departments, and salary data on mount
  useEffect(() => {
    const base = 'http://localhost:5000/api';
    axios.get(base + '/employees', { headers: headers() }).then(empRes => {
      const emps = empRes.data;
      setEmployees(emps);
      axios.get(base + '/departments', { headers: headers() }).then(deptRes => {
        const dm = {};
        deptRes.data.forEach(d => { dm[d.DepartementCode] = d.DepartementName; });
        setDeptMap(dm);
        axios.get(base + '/salary', { headers: headers() }).then(salRes => {
          const total = salRes.data.reduce((sum, sal) => sum + sal.NetSalary, 0);
          setStats({
            employees: emps.length,
            departments: deptRes.data.length,
            salaries: salRes.data.length,
            totalPayroll: total
          });
          const empMap = {};
          emps.forEach(e => { empMap[e.employeeNumber] = e.FirstName + ' ' + e.LastName; });
          const grouped = {};
          salRes.data.forEach(sal => {
            const name = empMap[sal.employeeNumber] || sal.employeeNumber;
            if (!grouped[name]) grouped[name] = 0;
            grouped[name] += sal.NetSalary;
          });
          const chart = Object.keys(grouped).map(name => ({ name, total: grouped[name] }));
          chart.sort((a, b) => b.total - a.total);
          setSalaryChart(chart.slice(0, 10));
        }).catch(() => {});
      }).catch(() => {});
    }).catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 flex items-center gap-4 border-l-4 border-blue-400 cursor-no-drop hover:scale-110 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-blue-500">
            <Users size={24} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Employees</p>
            <p className="text-xl font-bold text-gray-800">{stats.employees}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex items-center gap-4 border-l-4 border-purple-400 cursor-no-drop hover:scale-110 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-purple-500">
            <Building2 size={24} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Departments</p>
            <p className="text-xl font-bold text-gray-800">{stats.departments}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex items-center gap-4 border-l-4 border-lime-400 cursor-no-drop hover:scale-110 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-lime-500">
            <DollarSign size={24} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Salary Records</p>
            <p className="text-xl font-bold text-gray-800">{stats.salaries}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex items-center gap-4 border-l-4 border-orange-400 cursor-no-drop hover:scale-110 transition-all duration-300">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-orange-500">
            <BarChart3 size={24} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Payroll</p>
            <p className="text-xl font-bold text-gray-800">{stats.totalPayroll.toLocaleString()} RWF</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-xl p-6 border border-green-400">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Employee Salary Distribution</h3>
        {salaryChart.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No salary data available</p>
        ) : (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryChart} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => val.toLocaleString() + ' RWF'} />
                <Bar dataKey="total" fill="#84cc16" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-xl border border-green-400 mt-6">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">Employees Overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-green-400 italic font-bold border-b">
              <tr>
                <th className="px-4 py-3 text-left text-gray-700">#</th>
                <th className="px-4 py-3 text-left text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-gray-700">Position</th>
                <th className="px-4 py-3 text-left text-gray-700">Department</th>
                <th className="px-4 py-3 text-left text-gray-700">Gender</th>
                <th className="px-4 py-3 text-left text-gray-700">Phone</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr><td colSpan="6" className="px-4 py-6 text-center text-gray-500">No employees found</td></tr>
              ) : (
                employees.slice(0, 10).map((emp, i) => (
                  <tr key={emp._id} className="hover:odd:bg-gray-100 odd:bg-gray-300 hover:even:bg-white even:bg-gray-200">
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3">{emp.FirstName} {emp.LastName}</td>
                    <td className="px-4 py-3">{emp.Position}</td>
                    <td className="px-4 py-3">{deptMap[emp.DepartementCode] || emp.DepartementCode}</td>
                    <td className="px-4 py-3">{emp.Gender}</td>
                    <td className="px-4 py-3">{emp.Telephone}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
