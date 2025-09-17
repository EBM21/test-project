'use client'
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Home, Users, Calendar, FileText, Settings, HelpCircle } from 'lucide-react';
import Image from 'next/image';
import PeopleMainContent from './people';


const Page = () => {
  const [search, setSearch] = useState('');
  const pathname = usePathname(); // ✅ current route

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'People', href: '/people', icon: Users },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
    { name: 'Reports', href: '/reports', icon: FileText },
    { name: 'Administration', href: '/admin', icon: Settings },
    { name: 'Help', href: '/help', icon: HelpCircle },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 text-lg font-bold text-black">CAMIOCA</div>
        <nav className="flex-1 space-y-1 px-2 text-black">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href; // ✅ active check
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-md ${
                  isActive
                    ? 'bg-sky-100 text-sky-700 font-medium'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <Icon size={18} /> {item.name}
              </a>
            );
          })}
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

        <div>
            <PeopleMainContent/>
        </div>
      </main>
    </div>
  );
};

export default Page;
