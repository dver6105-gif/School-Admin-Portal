// src/context/SchoolContext.tsx
'use client';
import React, { createContext, useContext, useState } from 'react';

export interface StudentMock {
  id: string;
  rollNumber: string;
  name: string;
  className: string;
  parentEmail: string;
  feeStatus: 'PAID' | 'PARTIAL' | 'UNPAID';
  feeDue: number;
  attendanceToday: 'PRESENT' | 'ABSENT' | 'NOT_MARKED';
}

interface SchoolContextType {
  students: StudentMock[];
  markAttendance: (id: string, status: 'PRESENT' | 'ABSENT') => void;
  triggerFeeReminder: (id: string) => void;
  triggerParentUpdate: (id: string, messageType: string) => void;
}

const INITIAL_STUDENTS: StudentMock[] = [
  { id: '1', rollNumber: 'S101', name: 'Aarav Sharma', className: 'Grade 10-A', parentEmail: 'parent.aarav@email.com', feeStatus: 'UNPAID', feeDue: 15000, attendanceToday: 'NOT_MARKED' },
  { id: '2', rollNumber: 'S102', name: 'Diya Patel', className: 'Grade 10-A', parentEmail: 'parent.diya@email.com', feeStatus: 'PAID', feeDue: 0, attendanceToday: 'NOT_MARKED' },
  { id: '3', rollNumber: 'S103', name: 'Kabir Singh', className: 'Grade 10-B', parentEmail: 'parent.kabir@email.com', feeStatus: 'PARTIAL', feeDue: 5500, attendanceToday: 'NOT_MARKED' },
  { id: '4', rollNumber: 'S104', name: 'Ananya Iyer', className: 'Grade 9-A', parentEmail: 'parent.ananya@email.com', feeStatus: 'UNPAID', feeDue: 12000, attendanceToday: 'NOT_MARKED' },
];

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [students, setStudents] = useState<StudentMock[]>(INITIAL_STUDENTS);

  const markAttendance = (id: string, status: 'PRESENT' | 'ABSENT') => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, attendanceToday: status } : s));
  };

  const triggerFeeReminder = (id: string) => {
    const student = students.find(s => s.id === id);
    if (student) {
      alert(`🔔 Auto-Notification Sent to ${student.parentEmail}\nSubject: Outstanding Balance Alert\nAmount Owed: ₹${student.feeDue}`);
    }
  };

  const triggerParentUpdate = (id: string, messageType: string) => {
    const student = students.find(s => s.id === id);
    if (student) {
      alert(`✉️ SMS Dispatcher Context: Parent of ${student.name} updated regarding: [${messageType}]`);
    }
  };

  return (
    <SchoolContext.Provider value={{ students, markAttendance, triggerFeeReminder, triggerParentUpdate }}>
      {children}
    </SchoolContext.Provider>
  );
}

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) throw new Error('useSchool must be used within a SchoolProvider');
  return context;
};