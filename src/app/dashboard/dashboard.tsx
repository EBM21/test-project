'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Home, Users, Calendar, FileText, Settings, HelpCircle } from 'lucide-react';
import Image from 'next/image';

// Sample data for charts
const lineData = [
  { year: '2016', Paris: 200, Bangkok: 100, SF: 50 },
  { year: '2017', Paris: 300, Bangkok: 150, SF: 100 },
  { year: '2018', Paris: 400, Bangkok: 250, SF: 150 },
  { year: '2019', Paris: 500, Bangkok: 300, SF: 200 },
];

const pieData = [
  { name: 'KFC', value: 400 },
  { name: 'FIAT', value: 300 },
  { name: 'KLM', value: 200 },
  { name: 'Aeroflot', value: 278 },
  { name: 'Lukoil', value: 189 },
  { name: 'Amex', value: 239 },
  { name: 'Daimler', value: 349 },
];

const COLORS = [
  '#0088FE',
  '#00C49F',
  '#FFBB28',
  '#FF8042',
  '#a855f7',
  '#f43f5e',
  '#10b981',
];

export default function DashboardPage() {
  const [search, setSearch] = useState('');

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 text-lg font-bold text-black">CAMIOCA</div>
        <nav className="flex-1 space-y-1 px-2 text-black">
          <a
            href="dashboard"
            className="flex items-center gap-2 px-3 py-2 rounded-md bg-sky-100 text-sky-700"
          >
            <Home size={18} /> Dashboard
          </a>
          <a
            href="/people"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
          >
            <Users size={18} /> People
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
          >
            <Calendar size={18} /> Calendar
          </a>
          <a
            href="/reports"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
          >
            <FileText size={18} /> Reports
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
          >
            <Settings size={18} /> Administration
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
          >
            <HelpCircle size={18} /> Help
          </a>
        </nav>
        <div className="p-4 text-xs text-gray-400">Version: 1.0.0.11</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* 🔝 Top Navbar */}
        <div className="w-full bg-white shadow px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-1/2 px-4 py-2 text-black border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          {/* User Profile */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">
              Albert Ch.
            </span>
            <Image
              src="/images-1.webp"
              alt="User"
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Line Chart */}
            <div className="bg-white rounded-xl shadow p-4">
              <h2 className="text-sm mb-4 text-black font-bold">Company Facts</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Paris" stroke="#8884d8" />
                  <Line type="monotone" dataKey="Bangkok" stroke="#82ca9d" />
                  <Line type="monotone" dataKey="SF" stroke="#ffc658" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white rounded-xl shadow p-4">
              <h2 className="text-sm mb-4 text-black font-bold">Statistics</h2>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Empty Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow p-6 flex items-center justify-center text-gray-400 text-sm">
              There are no risks assigned.
            </div>
            <div className="bg-white rounded-xl shadow p-6 flex items-center justify-center text-gray-400 text-sm">
              There are no action items assigned.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
