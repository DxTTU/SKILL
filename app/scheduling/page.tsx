"use client";

import { useState, useEffect } from "react";
import { Play, RotateCcw, Calendar, Users, AlertTriangle } from "lucide-react";

interface Nurse {
  id: string;
  name: string;
  skillLevel: string;
  maxHoursPerWeek: number;
  currentHours: number;
  department: string;
  isActive: boolean;
}

interface Shift {
  id: string;
  date: string;
  shiftType: string;
  startTime: string;
  endTime: string;
  requiredNurses: number;
  assignedNurses: number;
  department: string;
  assignedNurseIds: string[];
}

interface ScheduleResult {
  shiftId: string;
  nurseId: string;
  nurseName: string;
  shiftType: string;
  date: string;
}

export default function SchedulingPage() {
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [schedule, setSchedule] = useState<ScheduleResult[]>([]);
  const [isScheduling, setIsScheduling] = useState(false);
  const [schedulingComplete, setSchedulingComplete] = useState(false);
  const [constraints, setConstraints] = useState({
    maxHoursPerWeek: 40,
    maxConsecutiveShifts: 3,
    minRestHours: 12,
  });

  // Mock data
  useEffect(() => {
    const mockNurses: Nurse[] = [
      { id: "1", name: "Sarah Johnson", skillLevel: "ICU", maxHoursPerWeek: 36, currentHours: 24, department: "Intensive Care", isActive: true },
      { id: "2", name: "Michael Chen", skillLevel: "Emergency", maxHoursPerWeek: 40, currentHours: 32, department: "Emergency", isActive: true },
      { id: "3", name: "Emma Davis", skillLevel: "General", maxHoursPerWeek: 40, currentHours: 28, department: "General", isActive: true },
      { id: "4", name: "James Wilson", skillLevel: "Surgery", maxHoursPerWeek: 38, currentHours: 30, department: "Surgery", isActive: true },
    ];

    const mockShifts: Shift[] = [
      { id: "1", date: "2024-02-22", shiftType: "Morning", startTime: "08:00", endTime: "16:00", requiredNurses: 3, assignedNurses: 0, department: "General", assignedNurseIds: [] },
      { id: "2", date: "2024-02-22", shiftType: "Evening", startTime: "16:00", endTime: "00:00", requiredNurses: 2, assignedNurses: 0, department: "ICU", assignedNurseIds: [] },
      { id: "3", date: "2024-02-23", shiftType: "Morning", startTime: "08:00", endTime: "16:00", requiredNurses: 3, assignedNurses: 0, department: "Emergency", assignedNurseIds: [] },
      { id: "4", date: "2024-02-23", shiftType: "Night", startTime: "00:00", endTime: "08:00", requiredNurses: 2, assignedNurses: 0, department: "General", assignedNurseIds: [] },
    ];

    setNurses(mockNurses);
    setShifts(mockShifts);
  }, []);

  const runSmartScheduling = async () => {
    setIsScheduling(true);
    setSchedulingComplete(false);

    // Simulate scheduling algorithm
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newSchedule: ScheduleResult[] = [];
    const updatedShifts = [...shifts];
    const updatedNurses = [...nurses];

    // Simple scheduling algorithm
    shifts.forEach(shift => {
      const availableNurses = nurses.filter(nurse =>
        nurse.isActive &&
        nurse.skillLevel === shift.department.split(' ')[0] || nurse.skillLevel === 'General' &&
        nurse.currentHours + 8 <= nurse.maxHoursPerWeek
      );

      const assignedCount = Math.min(shift.requiredNurses, availableNurses.length);
      const assignedNurses = availableNurses.slice(0, assignedCount);

      assignedNurses.forEach(nurse => {
        newSchedule.push({
          shiftId: shift.id,
          nurseId: nurse.id,
          nurseName: nurse.name,
          shiftType: shift.shiftType,
          date: shift.date,
        });

        // Update nurse hours
        const nurseIndex = updatedNurses.findIndex(n => n.id === nurse.id);
        if (nurseIndex !== -1) {
          updatedNurses[nurseIndex].currentHours += 8;
        }
      });

      // Update shift assignments
      const shiftIndex = updatedShifts.findIndex(s => s.id === shift.id);
      if (shiftIndex !== -1) {
        updatedShifts[shiftIndex].assignedNurses = assignedCount;
        updatedShifts[shiftIndex].assignedNurseIds = assignedNurses.map(n => n.id);
      }
    });

    setSchedule(newSchedule);
    setShifts(updatedShifts);
    setNurses(updatedNurses);
    setIsScheduling(false);
    setSchedulingComplete(true);
  };

  const resetSchedule = () => {
    setSchedule([]);
    setSchedulingComplete(false);
    // Reset nurse hours and shift assignments
    setNurses(nurses.map(nurse => ({ ...nurse, currentHours: Math.max(0, nurse.currentHours - 32) })));
    setShifts(shifts.map(shift => ({ ...shift, assignedNurses: 0, assignedNurseIds: [] })));
  };

  const getCoverageStatus = (shift: Shift) => {
    if (shift.assignedNurses === 0) return { status: 'empty', color: 'text-red-600 bg-red-50' };
    if (shift.assignedNurses < shift.requiredNurses) return { status: 'partial', color: 'text-orange-600 bg-orange-50' };
    if (shift.assignedNurses === shift.requiredNurses) return { status: 'full', color: 'text-green-600 bg-green-50' };
    return { status: 'overbooked', color: 'text-red-600 bg-red-50' };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">🧠 Smart Scheduling</h1>
            <p className="text-gray-600 mt-2">AI-powered nurse shift scheduling and optimization</p>
          </div>
          <div className="flex gap-3">
            {schedulingComplete && (
              <button
                onClick={resetSchedule}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
            )}
            <button
              onClick={runSmartScheduling}
              disabled={isScheduling}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-5 h-5" />
              {isScheduling ? 'Scheduling...' : 'Run Smart Schedule'}
            </button>
          </div>
        </div>

        {/* Constraints Panel */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-black mb-4">📋 Scheduling Constraints</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Hours Per Week
              </label>
              <input
                type="number"
                value={constraints.maxHoursPerWeek}
                onChange={(e) => setConstraints({ ...constraints, maxHoursPerWeek: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Consecutive Shifts
              </label>
              <input
                type="number"
                value={constraints.maxConsecutiveShifts}
                onChange={(e) => setConstraints({ ...constraints, maxConsecutiveShifts: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Rest Hours Between Shifts
              </label>
              <input
                type="number"
                value={constraints.minRestHours}
                onChange={(e) => setConstraints({ ...constraints, minRestHours: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Current Status */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Active Nurses</p>
                <p className="text-2xl font-bold text-black">{nurses.filter(n => n.isActive).length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <Calendar className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Open Shifts</p>
                <p className="text-2xl font-bold text-black">{shifts.filter(s => s.assignedNurses < s.requiredNurses).length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-orange-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Overworked Nurses</p>
                <p className="text-2xl font-bold text-black">{nurses.filter(n => n.currentHours > n.maxHoursPerWeek).length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Results */}
        {schedulingComplete && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-bold text-black mb-6">📅 Generated Schedule</h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shift</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nurse</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {schedule.map((assignment, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {new Date(assignment.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">{assignment.shiftType}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{assignment.nurseName}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {shifts.find(s => s.id === assignment.shiftId)?.department}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Shifts Overview */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-black mb-6">📊 Shift Coverage Overview</h2>

          <div className="space-y-4">
            {shifts.map((shift) => {
              const coverage = getCoverageStatus(shift);
              return (
                <div key={shift.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium text-gray-900">
                        {new Date(shift.date).toLocaleDateString()} - {shift.shiftType}
                      </p>
                      <p className="text-sm text-gray-600">{shift.startTime} - {shift.endTime}</p>
                    </div>
                    <div className="text-sm text-gray-600">
                      {shift.department}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-sm text-gray-600">
                      {shift.assignedNurses}/{shift.requiredNurses} nurses
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${coverage.color}`}>
                      {coverage.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}