// Payroll report — table with totals and xlsx download
import { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';

export default function Reports() {
  const [payroll, setPayroll] = useState([]);

  const headers = () => ({ Authorization: 'Bearer ' + localStorage.getItem('token') });

  // Fetch payroll data on mount
  useEffect(() => {
    axios.get('http://localhost:5000/api/reports/payroll', { headers: headers() }).then(r => setPayroll(r.data)).catch(() => {});
  }, []);

  let total = 0;
  for (let i = 0; i < payroll.length; i++) {
    total += payroll[i].NetSalary;
  }

  // Generate and download an xlsx file from the payroll data
  const downloadExcel = () => {
    const data = payroll.map((r, i) => ({
      '#': i + 1,
      'First Name': r.FirstName,
      'Last Name': r.LastName,
      'Position': r.Position,
      'Department': r.Departement,
      'Net Salary': r.NetSalary,
      'Month': r.month
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Payroll');
    XLSX.writeFile(wb, 'Payroll_Report.xlsx');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Monthly Payroll Report</h2>
        {payroll.length > 0 && (
          <button onClick={downloadExcel} className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg transition-all duration-200 cursor-pointer">
            Download .xlsx
          </button>
        )}
      </div>
      <div className="bg-white rounded-lg shadow-xl overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <thead className="bg-green-400 italic font-bold border-b">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">#</th>
              <th className="px-4 py-3 text-left text-gray-700">First Name</th>
              <th className="px-4 py-3 text-left text-gray-700">Last Name</th>
              <th className="px-4 py-3 text-left text-gray-700">Position</th>
              <th className="px-4 py-3 text-left text-gray-700">Department</th>
              <th className="px-4 py-3 text-right text-gray-700">Net Salary</th>
              <th className="px-4 py-3 text-center text-gray-700">Month</th>
            </tr>
          </thead>
          <tbody>
            {payroll.length === 0 ? (
              <tr><td colSpan="7" className="px-4 py-6 text-center text-gray-500">No payroll records found</td></tr>
            ) : (
              payroll.map((r, i) => (
                <tr key={i} className="hover:odd:bg-gray-100 odd:bg-gray-300 hover:even:bg-white even:bg-gray-200">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{r.FirstName}</td>
                  <td className="px-4 py-3">{r.LastName}</td>
                  <td className="px-4 py-3">{r.Position}</td>
                  <td className="px-4 py-3">{r.Departement}</td>
                  <td className="px-4 py-3 text-right font-semibold text-lime-700">{r.NetSalary.toLocaleString()} RWF</td>
                  <td className="px-4 py-3 text-center">{r.month}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {payroll.length > 0 && (
        <div className="bg-white rounded-lg shadow-xl p-6 border border-green-400">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-700">Total Net Salary Payable:</span>
            <span className="text-2xl font-bold text-lime-700">{total.toLocaleString()} RWF</span>
          </div>
        </div>
      )}
    </div>
  );
}
