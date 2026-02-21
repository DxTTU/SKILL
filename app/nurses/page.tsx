"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, User } from "lucide-react";

interface Nurse {
  id: string;
  name: string;
  email: string;
  skillLevel: string;
  maxHoursPerWeek: number;
  phoneNumber?: string;
  department?: string;
  isActive: boolean;
}

export default function NursesPage() {
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNurse, setEditingNurse] = useState<Nurse | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skillLevel: "General",
    maxHoursPerWeek: 40,
    phoneNumber: "",
    department: "",
    isActive: true,
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockNurses: Nurse[] = [
      {
        id: "1",
        name: "Sarah Johnson",
        email: "sarah.johnson@hospital.com",
        skillLevel: "ICU",
        maxHoursPerWeek: 36,
        phoneNumber: "+1-555-0123",
        department: "Intensive Care",
        isActive: true,
      },
      {
        id: "2",
        name: "Michael Chen",
        email: "michael.chen@hospital.com",
        skillLevel: "Emergency",
        maxHoursPerWeek: 40,
        phoneNumber: "+1-555-0124",
        department: "Emergency",
        isActive: true,
      },
    ];
    setNurses(mockNurses);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingNurse) {
      // Update existing nurse
      setNurses(nurses.map(nurse =>
        nurse.id === editingNurse.id
          ? { ...nurse, ...formData }
          : nurse
      ));
    } else {
      // Add new nurse
      const newNurse: Nurse = {
        id: Date.now().toString(),
        ...formData,
      };
      setNurses([...nurses, newNurse]);
    }

    setIsModalOpen(false);
    setEditingNurse(null);
    resetForm();
  };

  const handleEdit = (nurse: Nurse) => {
    setEditingNurse(nurse);
    setFormData({
      name: nurse.name,
      email: nurse.email,
      skillLevel: nurse.skillLevel,
      maxHoursPerWeek: nurse.maxHoursPerWeek,
      phoneNumber: nurse.phoneNumber || "",
      department: nurse.department || "",
      isActive: nurse.isActive,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this nurse?")) {
      setNurses(nurses.filter(nurse => nurse.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      skillLevel: "General",
      maxHoursPerWeek: 40,
      phoneNumber: "",
      department: "",
      isActive: true,
    });
  };

  const openAddModal = () => {
    setEditingNurse(null);
    resetForm();
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">👩‍⚕️ Nurse Management</h1>
            <p className="text-gray-600 mt-2">Manage nurse information and assignments</p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            Add Nurse
          </button>
        </div>

        {/* Nurses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nurses.map((nurse) => (
            <div key={nurse.id} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black">{nurse.name}</h3>
                    <p className="text-sm text-gray-600">{nurse.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(nurse)}
                    className="p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(nurse.id)}
                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Skill Level:</span>
                  <span className="font-medium">{nurse.skillLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Max Hours/Week:</span>
                  <span className="font-medium">{nurse.maxHoursPerWeek}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Department:</span>
                  <span className="font-medium">{nurse.department || "Not assigned"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${nurse.isActive ? 'text-green-600' : 'text-red-600'}`}>
                    {nurse.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {nurses.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No nurses found</h3>
            <p className="text-gray-500 mb-6">Get started by adding your first nurse</p>
            <button
              onClick={openAddModal}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center gap-2 transition-colors duration-200"
            >
              <Plus className="w-5 h-5" />
              Add Nurse
            </button>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-md">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-black mb-6">
                  {editingNurse ? 'Edit Nurse' : 'Add New Nurse'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Enter full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Skill Level
                      </label>
                      <select
                        value={formData.skillLevel}
                        onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      >
                        <option value="General">General</option>
                        <option value="ICU">ICU</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Surgery">Surgery</option>
                        <option value="Pediatrics">Pediatrics</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Max Hours/Week
                      </label>
                      <input
                        type="number"
                        min="20"
                        max="60"
                        value={formData.maxHoursPerWeek}
                        onChange={(e) => setFormData({ ...formData, maxHoursPerWeek: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Enter department"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
                    />
                    <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
                      Active nurse
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                    >
                      {editingNurse ? 'Update Nurse' : 'Add Nurse'}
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