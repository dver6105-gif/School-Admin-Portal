// src/app/page.tsx
'use client';
import { useSchool } from '@/context/SchoolContext';
import { Users, Bell, FileText, CheckCircle, XCircle, GraduationCap, AlertCircle } from 'lucide-react';

export default function SchoolAdminPortal() {
  const { students, markAttendance, triggerFeeReminder, triggerParentUpdate } = useSchool();

  // Metric Computations
  const totalStudents = students.length;
  const markedPresent = students.filter(s => s.attendanceToday === 'PRESENT').length;
  const outstandingFeesCount = students.filter(s => s.feeStatus !== 'PAID').length;

  return (
    <main className="min-h-screen p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Identity Block */}
      <header className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 flex items-center gap-2">
            <GraduationCap className="text-blue-600" size={28} /> Horizon Academy Admin Portal
          </h1>
          <p className="text-sm text-slate-500">System operator dashboard for attendance audits, billing tracking, and parental contact matrices.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => alert('Exporting full institutional performance CSV matrix...')} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm flex items-center gap-1.5 transition-colors">
            <FileText size={16} /> Reports Engine
          </button>
        </div>
      </header>

      {/* Aggregate High-Level Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Users size={24} /></div>
          <div>
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Total Enrollment</p>
            <p className="text-2xl font-extrabold text-slate-800">{totalStudents} Active Students</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><CheckCircle size={24} /></div>
          <div>
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Attendance (Today)</p>
            <p className="text-2xl font-extrabold text-slate-800">{markedPresent} Marked Present</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><AlertCircle size={24} /></div>
          <div>
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Pending Invoices</p>
            <p className="text-2xl font-extrabold text-slate-800">{outstandingFeesCount} Accounts Open</p>
          </div>
        </div>
      </div>

      {/* Primary Data Matrix / Workspace Management Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="font-bold text-slate-700">Roster Administration & Communication Hub</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-6">Student Roster Details</th>
                <th className="py-3 px-6">Daily Attendance Status</th>
                <th className="py-3 px-6">Fee Invoicing Balance</th>
                <th className="py-3 px-6 text-right">Instant Alert Dispatchers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-bold text-slate-800">{student.name}</p>
                    <p className="text-xs text-slate-400 font-mono">{student.rollNumber} • {student.className}</p>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => markAttendance(student.id, 'PRESENT')}
                        className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 font-medium text-xs ${
                          student.attendanceToday === 'PRESENT'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-sm'
                            : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        <CheckCircle size={14} /> Present
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'ABSENT')}
                        className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 font-medium text-xs ${
                          student.attendanceToday === 'ABSENT'
                            ? 'bg-rose-50 border-rose-300 text-rose-700 shadow-sm'
                            : 'bg-white border-slate-200 text-slate-400 hover:border-rose-300'
                        }`}
                      >
                        <XCircle size={14} /> Absent
                      </button>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-2 py-0.5 text-xs font-bold rounded-full border ${
                      student.feeStatus === 'PAID' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                      student.feeStatus === 'PARTIAL' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                      'bg-rose-50 border-rose-200 text-rose-700'
                    }`}>
                      {student.feeStatus === 'PAID' ? 'Cleared' : `₹${student.feeDue} Due`}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {student.feeStatus !== 'PAID' && (
                      <button onClick={() => triggerFeeReminder(student.id)} className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg shadow-sm transition-colors inline-flex items-center gap-1">
                        <Bell size={12} /> Send Reminder
                      </button>
                    )}
                    <button onClick={() => triggerParentUpdate(student.id, 'General Academic Update Report')} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors inline-flex items-center gap-1">
                      Notify Parent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}