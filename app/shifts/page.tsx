"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Clock, Users } from "lucide-react";

interface Shift {
  id: string;
  date: string;
  shiftType: string;
  startTime: string;
  endTime: string;
  requiredNurses: number;
  assignedNurses: number;
  department: string;
  status: 'open' | 'filled' | 'overbooked';
}

export default function ShiftsPage() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [formData, setFormData] = useState({
    date: "",
    shiftType: "Morning",
    startTime: "08:00",
    endTime: "16:00",
    requiredNurses: 3,
    department: "General",
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockShifts: Shift[] = [
      {
        id: "1",
        date: "2024-02-22",
        shiftType: "Morning",
        startTime: "08:00",
        endTime: "16:00",
        requiredNurses: 4,
        assignedNurses: 3,
        department: "General",
        status: 'open',
      },
      {
        id: "2",
        date: "2024-02-22",
        shiftType: "Evening",
        startTime: "16:00",
        endTime: "00:00",
        requiredNurses: 3,
        assignedNurses: 3,
        department: "ICU",
        status: 'filled',
      },
      {
        id: "3",
        date: "2024-02-23",
        shiftType: "Night",
        startTime: "00:00",
        endTime: "08:00",
        requiredNurses: 2,
        assignedNurses: 2,
        department: "Emergency",
        status: 'filled',
      },
    ];
    setShifts(mockShifts);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingShift) {
      // Update existing shift
      setShifts(shifts.map(shift =>
        shift.id === editingShift.id
          ? { ...shift, ...formData, assignedNurses: 0, status: 'open' as const }
          : shift
      ));
    } else {
      // Add new shift
      const newShift: Shift = {
        id: Date.now().toString(),
        ...formData,
        assignedNurses: 0,
        status: 'open',
      };
      setShifts([...shifts, newShift]);
    }

    setIsModalOpen(false);
    setEditingShift(null);
    resetForm();
  };

  const handleEdit = (shift: Shift) => {
    setEditingShift(shift);
    setFormData({
      date: shift.date,
      shiftType: shift.shiftType,
      startTime: shift.startTime,
      endTime: shift.endTime,
      requiredNurses: shift.requiredNurses,
      department: shift.department,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this shift?")) {
      setShifts(shifts.filter(shift => shift.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      date: "",
      shiftType: "Morning",
      startTime: "08:00",
      endTime: "16:00",
      requiredNurses: 3,
      department: "General",
    });
  };

  const openAddModal = () => {
    setEditingShift(null);
    resetForm();
    setIsModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'filled': return 'text-green-600 bg-green-50';
      case 'overbooked': return 'text-red-600 bg-red-50';
      default: return 'text-orange-600 bg-orange-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'filled': return 'Filled';
      case 'overbooked': return 'Overbooked';
      default: return 'Open';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">📅 Shift Management</h1>
            <p className="text-gray-600 mt-2">Create and manage nursing shifts</p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Shift
          </button>
        </div>

        {/* Shifts Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shift Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Staffing
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {shifts.map((shift) => (
                  <tr key={shift.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {new Date(shift.date).toLocaleDateString()}
                          </div>
                          <div className="text-sm text-gray-500">
                            {shift.startTime} - {shift.endTime}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{shift.shiftType}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{shift.department}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">
                          {shift.assignedNurses}/{shift.requiredNurses}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(shift.status)}`}>
                        {getStatusText(shift.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(shift)}
                          className="text-gray-600 hover:text-black hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(shift.id)}
                          className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition-colors duration-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {shifts.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No shifts scheduled</h3>
              <p className="text-gray-500 mb-6">Get started by creating your first shift</p>
              <button
                onClick={openAddModal}
                className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors duration-200"
              >
                <Plus className="w-5 h-5" />
                Add Shift
              </button>
            </div>
          )}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-md">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-black mb-6">
                  {editingShift ? 'Edit Shift' : 'Create New Shift'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Shift Type
                      </label>
                      <select
                        value={formData.shiftType}
                        onChange={(e) => setFormData({ ...formData, shiftType: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      >
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                        <option value="Night">Night</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Department
                      </label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      >
                        <option value="General">General</option>
                        <option value="ICU">ICU</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Surgery">Surgery</option>
                        <option value="Pediatrics">Pediatrics</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Time
                      </label>
                      <input
                        type="time"
                        value={formData.startTime}
                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Time
                      </label>
                      <input
                        type="time"
                        value={formData.endTime}
                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Required Nurses
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={formData.requiredNurses}
                      onChange={(e) => setFormData({ ...formData, requiredNurses: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                    >
                      {editingShift ? 'Update Shift' : 'Create Shift'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}