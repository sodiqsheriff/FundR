"use client";

import Image from 'next/image';
import { useState } from 'react';

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 focus:outline-none"
      >
        {/* Avatar */}
        <div className="w-[3.12em] h-[3.12em] cursor-pointer rounded-full bg-[#0CBC8B] flex items-center justify-center text-white font-medium">
          JD
        </div>
        
        {/* Dropdown Icon */}
        <Image src="/icon/arrowdown.svg" alt="dropdown icon" width={8} height={4.7} className='cursor-pointer' />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
          <a
            href="#"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Your Profile
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Settings
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Sign out
          </a>
        </div>
      )}
    </div>
  );
}