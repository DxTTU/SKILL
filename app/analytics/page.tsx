"use client";

import { useState, useEffect } from "react";
import { BarChart3, TrendingUp, Users, Clock, AlertCircle, CheckCircle } from "lucide-react";

interface AnalyticsData {
  totalNurses: number;
  activeNurses: number;
  totalShifts: number;
  completedShifts: number;
  averageHoursPerNurse: number;
  overtimeIncidents: number;
  departmentUtilization: { department: string; utilization: number }[];
  shiftCoverage: { date: string; coverage: number }[];
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  useEffect(() => {
    // Mock analytics data
    const mockData: AnalyticsData = {
      totalNurses: 24,
      activeNurses: 22,
      totalShifts: 168,
      completedShifts: 152,
      averageHoursPerNurse: 32.5,
      overtimeIncidents: 3,
      departmentUtilization: [
        { department: "Emergency", utilization: 95 },
        { department: "ICU", utilization: 88 },
        { department: "General", utilization: 76 },
        { department: "Surgery", utilization: 82 },
      ],
      shiftCoverage: [
        { date: "2024-02-15", coverage: 92 },
        { date: "2024-02-16", coverage: 88 },
        { date: "2024-02-17", coverage: 95 },
        { date: "2024-02-18", coverage: 90 },
        { date: "2024-02-19", coverage: 87 },
        { date: "2024-02-20", coverage: 93 },
        { date: "2024-02-21", coverage: 89 },
      ],
    };

    setAnalyticsData(mockData);
  }, [selectedPeriod]);

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">📊 Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Comprehensive insights into nurse workload and shift management</p>
          </div>
          <div className="flex gap-2">
            {["week", "month", "quarter"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  selectedPeriod === period
                    ? "bg-black text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Active Nurses</p>
                <p className="text-2xl font-bold text-black">{analyticsData.activeNurses}/{analyticsData.totalNurses}</p>
                <p className="text-xs text-green-600 mt-1">
                  {Math.round((analyticsData.activeNurses / analyticsData.totalNurses) * 100)}% active
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Shift Completion</p>
                <p className="text-2xl font-bold text-black">{analyticsData.completedShifts}/{analyticsData.totalShifts}</p>
                <p className="text-xs text-green-600 mt-1">
                  {Math.round((analyticsData.completedShifts / analyticsData.totalShifts) * 100)}% completed
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <Clock className="w-8 h-8 text-purple-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Avg Hours/Nurse</p>
                <p className="text-2xl font-bold text-black">{analyticsData.averageHoursPerNurse}h</p>
                <p className="text-xs text-gray-600 mt-1">Per {selectedPeriod}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <AlertCircle className="w-8 h-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm text-gray-600">Overtime Incidents</p>
                <p className="text-2xl font-bold text-black">{analyticsData.overtimeIncidents}</p>
                <p className="text-xs text-red-600 mt-1">This {selectedPeriod}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Department Utilization */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-black mb-6">🏥 Department Utilization</h2>
            <div className="space-y-4">
              {analyticsData.departmentUtilization.map((dept) => (
                <div key={dept.department} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{dept.department}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-black h-2 rounded-full transition-all duration-500"
                        style={{ width: `${dept.utilization}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-black w-12">{dept.utilization}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shift Coverage Trend */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-black mb-6">📈 Shift Coverage Trend</h2>
            <div className="space-y-3">
              {analyticsData.shiftCoverage.map((day, index) => (
                <div key={day.date} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          day.coverage >= 90 ? 'bg-green-500' :
                          day.coverage >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${day.coverage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-black w-10">{day.coverage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Analytics */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Nurse Workload Distribution */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-black mb-4">👥 Nurse Workload Distribution</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Underutilized (&lt; 30h)</span>
                <span className="text-sm font-bold text-green-600">4 nurses</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Optimal (30-40h)</span>
                <span className="text-sm font-bold text-blue-600">16 nurses</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Overutilized (&gt; 40h)</span>
                <span className="text-sm font-bold text-red-600">2 nurses</span>
              </div>
            </div>
          </div>

          {/* Shift Type Distribution */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-black mb-4">⏰ Shift Type Distribution</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Morning (8AM-4PM)</span>
                <span className="text-sm font-bold text-black">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Evening (4PM-12AM)</span>
                <span className="text-sm font-bold text-black">30%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Night (12AM-8AM)</span>
                <span className="text-sm font-bold text-black">25%</span>
              </div>
            </div>
          </div>

          {/* Alerts & Recommendations */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-black mb-4">🚨 Alerts & Recommendations</h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 font-medium">High Overtime Risk</p>
                <p className="text-xs text-red-600 mt-1">2 nurses approaching 50+ hours</p>
              </div>
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800 font-medium">Low Coverage Alert</p>
                <p className="text-xs text-yellow-600 mt-1">Emergency dept. below 90% coverage</p>
              </div>
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-medium">Optimization Opportunity</p>
                <p className="text-xs text-green-600 mt-1">4 nurses underutilized this week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-black mb-4">📤 Export Analytics</h3>
          <div className="flex gap-4">
            <button className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">
              Export PDF Report
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors duration-200">
              Export CSV Data
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors duration-200">
              Schedule Email Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}