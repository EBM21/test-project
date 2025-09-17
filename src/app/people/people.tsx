"use client";

import { useState } from "react";

type Person = {
  id: number;
  fullName: string;
  branch: string;
  division: string;
  userType: string;
  contractType: string;
  startDate: string;
};

const samplePeople: Person[] = [
  {
    id: 1,
    fullName: "Emad bin Mohiuddin",
    branch: "London",
    division: "Management",
    userType: "Delivery billable",
    contractType: "Employee",
    startDate: "12.01.2013",
  },
  {
    id: 2,
    fullName: "Andrew Salgado",
    branch: "London",
    division: "Management",
    userType: "Delivery billable",
    contractType: "Employee",
    startDate: "21.04.2014",
  },
  {
    id: 3,
    fullName: "John Smith",
    branch: "Liverpool",
    division: "Operation",
    userType: "Delivery billable",
    contractType: "Subcontractor",
    startDate: "02.11.2015",
  },
  {
    id: 4,
    fullName: "Matt Travis",
    branch: "Liverpool",
    division: "Management",
    userType: "Delivery billable",
    contractType: "Employee",
    startDate: "02.11.2016",
  },
];

export default function PeopleMainContent() {
  const [activeTab, setActiveTab] = useState<"find" | "all">("all");

  return (
    <main className="p-6 w-full bg-gray-50 text-black">
      {/* Search + Tabs */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
        <input
          type="text"
          placeholder="Quick search"
          className="px-3 py-2 border border-gray-300 rounded-md w-64 text-sm"
        />
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab("find")}
            className={`px-4 py-2 rounded-md text-sm ${
              activeTab === "find"
                ? "bg-blue-600 text-white"
                : "bg-white border border-gray-300 text-gray-700"
            }`}
          >
            Find person
          </button>
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-md text-sm ${
              activeTab === "all"
                ? "bg-blue-600 text-white"
                : "bg-white border border-gray-300 text-gray-700"
            }`}
          >
            All people
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="font-semibold mb-3 text-gray-800">List of active people</h2>
        <div className="flex flex-wrap gap-6 text-sm text-gray-700">
          <div>Delivery billable: <span className="font-semibold">233</span></div>
          <div>Delivery unbillable: <span className="font-semibold">11</span></div>
          <div>Administration: <span className="font-semibold">8</span></div>
          <div>Finance: <span className="font-semibold">11</span></div>
          <div>HR: <span className="font-semibold">8</span></div>
          <div>IT: <span className="font-semibold">5</span></div>
        </div>
        <div className="mt-3 flex justify-between text-sm">
          <span>Delivery: 581 | Non-delivery: 132 | Total: 713</span>
          <button className="px-3 py-1 text-blue-600 border border-blue-600 rounded-md text-xs">
            Export to Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Filters */}
        <aside className="col-span-3 bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Filter</h3>
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-medium">Regions</h4>
              <label className="flex items-center space-x-2 mt-1">
                <input type="checkbox" /> <span>UK (171)</span>
              </label>
            </div>
            <div>
              <h4 className="font-medium">Branches</h4>
              <label className="flex items-center space-x-2 mt-1">
                <input type="checkbox" /> <span>London (111)</span>
              </label>
              <label className="flex items-center space-x-2 mt-1">
                <input type="checkbox" /> <span>Liverpool (29)</span>
              </label>
            </div>
            <div>
              <h4 className="font-medium">Divisions</h4>
              <label className="flex items-center space-x-2 mt-1">
                <input type="checkbox" /> <span>Management (24)</span>
              </label>
              <label className="flex items-center space-x-2 mt-1">
                <input type="checkbox" /> <span>Finance (14)</span>
              </label>
            </div>
          </div>
          <button className="mt-4 w-full py-2 bg-gray-100 rounded-md text-sm">
            Clear
          </button>
        </aside>

        {/* Table */}
        <section className="col-span-9 bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Found: {samplePeople.length}</h3>
          <table className="w-full text-sm border border-gray-200 rounded-md overflow-hidden">
            <thead className="bg-gray-100 text-left text-gray-700">
              <tr>
                <th className="p-2 border-b">Full name</th>
                <th className="p-2 border-b">Branch</th>
                <th className="p-2 border-b">Division</th>
                <th className="p-2 border-b">User type</th>
                <th className="p-2 border-b">Contract type</th>
                <th className="p-2 border-b">Start date</th>
              </tr>
            </thead>
            <tbody>
              {samplePeople.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="p-2 border-b">{p.fullName}</td>
                  <td className="p-2 border-b">{p.branch}</td>
                  <td className="p-2 border-b">{p.division}</td>
                  <td className="p-2 border-b">{p.userType}</td>
                  <td className="p-2 border-b">{p.contractType}</td>
                  <td className="p-2 border-b">{p.startDate}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
            <span>Page 2 of 31</span>
            <div className="space-x-2">
              <button className="px-2 py-1 border rounded-md">&lt; Previous</button>
              <button className="px-2 py-1 border rounded-md">Next &gt;</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
