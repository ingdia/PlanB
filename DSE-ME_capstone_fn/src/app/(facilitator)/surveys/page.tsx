// import Sidebar from "@/components/Sidebar";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";

// export default function Surveys() {
//   return (
//     <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#EEF3FD' }}>
//       <Sidebar />
//       <div className="flex-1 flex flex-col">
//         <Navbar />
//         <main className="flex-1 p-4 overflow-auto" style={{ backgroundColor: '#EEF3FD' }}>
//           <h1 className="text-2xl font-bold mb-4">Surveys</h1>
//           <p>Survey content will be here</p>
//         </main>
//         <Footer />
//       </div>
//     </div>
//   );
// }




'use client';

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Plus } from "lucide-react";

const surveyData = [
  {
    id: '001',
    name: 'Starting the cohort',
    period: 'Start',
    participants: 35,
    status: 'done',
  },
  {
    id: '002',
    name: 'Middle of the cohort',
    period: 'Middle',
    participants: 20,
    status: 'pending',
  },
  {
    id: '003',
    name: 'End of the cohort',
    period: 'End',
    participants: null,
    status: '',
  },
];

export default function Surveys() {
  const [filter, setFilter] = useState<'All' | 'Start' | 'Middle' | 'End'>('All');

  const filteredSurveys =
    filter === 'All' ? surveyData : surveyData.filter((s) => s.period === filter);

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#EEF3FD' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 overflow-auto" style={{ backgroundColor: '#EEF3FD' }}>
          <h1 className="text-2xl font-bold mb-4">Surveys</h1>

          {/* Header + Add Survey */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold" style={{ color: '#796666' }}>Survey Management</h2>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              <Plus className="w-4 h-4" />
              Add Survey
            </button>
          </div>

          {/* Status Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)' }}>
              <h3 className="text-sm text-gray-500">Active Survey</h3>
              <p className="text-xl font-semibold text-gray-800">1</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)' }}>
              <h3 className="text-sm text-gray-500">Completed</h3>
              <p className="text-xl font-semibold text-gray-800">1</p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)' }}>
              <h3 className="text-sm text-gray-500">Pending</h3>
              <p className="text-xl font-semibold text-gray-800">7</p>
            </div>
          </div>

          {/* Period Filters */}
          <div className="flex gap-4 mb-6">
            {['All', 'Start', 'Middle', 'End'].map((period) => (
              <button
                key={period}
                onClick={() => setFilter(period as any)}
                className={`px-4 py-2 rounded-full ${
                  filter === period
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Survey Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)' }}>
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="p-4">ID</th>
                  <th>Name of Survey</th>
                  <th>Period</th>
                  <th>Nbr of Participants</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSurveys.map((survey) => (
                  <tr key={survey.id} className="border-b border-gray-100">
                    <td className="p-4">{survey.id}</td>
                    <td>{survey.name}</td>
                    <td>{survey.period}</td>
                    <td>{survey.participants ?? '--'}</td>
                    <td>{survey.status || '--'}</td>
                    <td className="space-x-2">
                      {survey.status && (
                        <button className="px-2 py-1 text-xs bg-gray-200 rounded">
                          {survey.status}
                        </button>
                      )}
                      <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

