// app/_component/ui/dashboardTabs.tsx
"use client";
import React from 'react';
import Link from 'next/link';

interface DashboardTabsProps {
  activeTab: 'dashboard' | 'analytics' | 'reports';
}

export const DashboardTabs = ({ activeTab }: DashboardTabsProps) => {
  return (
    <div className="flex border-b-2 border-[#EDEDF2]">
      <Link
        href="/dashboard"
        className={`px-4 pb-4 font-medium flex items-center text-md focus:outline-none ${
          activeTab === 'dashboard'
            ? 'text-[#2E2E2E] font-semibold border-b-2 border-[#3976E8]'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Online Payments
      </Link>
      <Link
        href="/dashboard/analytics"
        className={`px-4 pb-4 font-medium text-md focus:outline-none ${
          activeTab === 'analytics'
            ? 'text-[#2E2E2E] border-b-2 border-[#3976E8] font-semibold'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Analytics
      </Link>
      <Link
        href="/dashboard/reports"
        className={`px-4 pb-4 font-medium text-md focus:outline-none ${
          activeTab === 'reports'
            ? 'text-[#3976E8] border-b-2 border-[#3976E8]'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Reports
      </Link>
    </div>
  );
};