// SideNav.tsx
"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CiGlobe } from 'react-icons/ci';
import { FiList, FiRepeat, FiSettings, FiUsers, FiLogOut } from 'react-icons/fi';
import { RiDashboardLine } from 'react-icons/ri';

interface NavItem {
  id: number;
  name: string;
  icon: React.ReactNode;
  url: string;
}

const navItems: NavItem[] = [
  { 
    id: 1, 
    name: "Get Started", 
    icon: <CiGlobe size={20} />,
    url: "/get-started" 
  },
  { 
    id: 2, 
    name: "Dashboard", 
    icon: <RiDashboardLine size={20} />,
    url: "/dashboard" 
  },
  { 
    id: 3, 
    name: "Accounts", 
    icon: <FiUsers size={20} />,
    url: "/accounts" 
  },
  { 
    id: 4, 
    name: "Transfers", 
    icon: <FiRepeat size={20} />,
    url: "/transfers" 
  },
  { 
    id: 5, 
    name: "Transactions", 
    icon: <FiList size={20} />,
    url: "/transaction" 
  },
  { 
    id: 6, 
    name: "Settings", 
    icon: <FiSettings size={20} />,
    url: "/settings" 
  },
];

export const SideNav = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const pathname = usePathname();

  return (
    <div className={`
      flex flex-col max-w-[16.4em] w-full fixed h-full py-4 mt-[5em] md:pt-8 lg:pb-20 
      justify-between bg-white border-r border-gray-200
      transform transition-all duration-300 z-40
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
      lg:translate-x-0
    `}>
      {/* Close button for mobile */}
      <button 
        className="lg:hidden absolute right-4 top-4 p-2"
        onClick={onClose}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      
      <div className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.url}
            className={`flex items-center w-full ps-8 py-3 transition-all group
              ${pathname === item.url 
                ? 'bg-[#3976E8] text-white' 
                : 'text-[#04004D] hover:bg-[#3976E8]/10 hover:text-[#3976E8]'
              }`}
            onClick={onClose} // Close sidebar on mobile when item is clicked
          >
            <span className={`mr-3 ${
              pathname === item.url ? 'text-white' : 'text-[#04004D] group-hover:text-[#3976E8]'
            }`}>
              {item.icon}
            </span>
            <span className="text-md font-medium">
              {item.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Logout Button */}
      <button
        className="flex items-center w-full ps-8 py-3 mt-auto text-[#04004D] hover:bg-[#3976E8]/10 hover:text-[#3976E8] group transition-all"
        onClick={() => {
          // Add your logout logic here
          console.log('Logging out...');
        }}
      >
        <span className="mr-3 group-hover:text-[#3976E8] text-[#04004D]">
          <FiLogOut size={20} />
        </span>
        <span className="text-md font-medium">
          Logout
        </span>
      </button>
    </div>
  );
};