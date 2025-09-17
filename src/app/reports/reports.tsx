'use client';

import { useState } from 'react';

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="p-6 bg-gray-50 min-h-screen text-black">
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {['Find project', 'All projects', 'Accounts'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg border ${
              activeTab === tab
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h2 className="font-semibold mb-3">Project list</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            'All',
            'Banking',
            'Financial',
            'Government',
            'Healthcare',
            'Hi-Tech',
            'Insurance',
            'ISV',
            'Logistics',
            'Media',
            'Pharma',
            'Public',
            'Retail',
            'Technology',
            'Telecom',
            'Utilities',
            'Internal',
            'Others',
          ].map((chip) => (
            <span
              key={chip}
              className="px-3 py-1 bg-gray-100 rounded-full text-sm cursor-pointer hover:bg-blue-100"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* Status checkboxes */}
        <div className="flex gap-6 mb-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" defaultChecked className="accent-blue-600" />
            In progress
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" />
            Upcoming
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" />
            Suspended
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" />
            Completed
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="accent-blue-600" />
            Anticipated
          </label>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow">
        <div className="flex justify-between items-center p-4 border-b">
          <p className="text-sm text-gray-600">
            <strong>Found:</strong> 5611
          </p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
            Export to Excel
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              {[
                'Practice',
                'Project name',
                'Short name',
                'Status',
                'Start date',
                'End date',
                'Account',
                'Region',
                'Industry',
                'Source type',
                'Billing entry',
              ].map((head) => (
                <th key={head} className="px-4 py-2 text-left font-medium">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr
                key={i}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-2">ENG</td>
                <td className="px-4 py-2">ABC app</td>
                <td className="px-4 py-2">ABCAPP</td>
                <td className="px-4 py-2 text-blue-600">In progress</td>
                <td className="px-4 py-2">11.01.2008</td>
                <td className="px-4 py-2">11.01.2009</td>
                <td className="px-4 py-2">ABC</td>
                <td className="px-4 py-2">Latin America</td>
                <td className="px-4 py-2">Utilities</td>
                <td className="px-4 py-2">Customer</td>
                <td className="px-4 py-2">Corporation</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4 border-t text-sm">
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded border bg-white">Previous</button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button
                key={p}
                className={`px-3 py-1 rounded ${
                  p === 3
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border text-gray-700'
                }`}
              >
                {p}
              </button>
            ))}
            <span className="px-3 py-1">…</span>
            <button className="px-3 py-1 rounded border bg-white">31</button>
            <button className="px-3 py-1 rounded border bg-white">Next</button>
          </div>
          <button className="text-blue-600 underline">Show all</button>
        </div>
      </div>
    </div>
  );
}
