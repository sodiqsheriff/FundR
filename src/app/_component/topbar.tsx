// TopBar.tsx
import Image from 'next/image'
import React from 'react'
import { ProfileDropdown } from './ui/profiledropdown'

interface TopBarProps {
  sidebarOpen: boolean;
  onMenuClick: () => void;
  pageName?: string; 
}

export const TopBar = ({ sidebarOpen, onMenuClick, pageName }: TopBarProps) => {
  return (
    <div className="fixed w-full z-50 bg-white lg:bg-[#F6F8F9] p-4 md:px-8 md:py-6 border-b border-[#E6EAEE] flex justify-between items-center max-h-[5em]">
      <button 
        onClick={onMenuClick} 
        className="lg:hidden mr-4"
        aria-label="Toggle menu"
      >
        <Image 
          width={24} 
          height={24} 
          src={sidebarOpen ? "/icon/close.svg" : "/icon/menu.svg"} 
          alt="menu icon"
        />
      </button>

      <div className="flex items-center flex-1 lg:flex-none">
        {/* Logo - always visible */}
        <div className="mr-4">
          <Image 
            width={100} 
            height={24} 
            src="/logo.svg" 
            alt="Company Logo"
            className="min-w-[100px]"
          />
        </div>

        {pageName && (
          <div className="hidden lg:flex items-center">
            <span className="text-gray-400 mx-2">/</span>
            <h1 className="text-xl font-semibold text-[#2E2E2E]">
              {pageName}
            </h1>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <button className="relative cursor-pointer"  aria-label="Notifications">
          <Image 
            width={24} 
            height={24} 
            src="/icon/bell.svg" 
            alt="Notifications"
          />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <ProfileDropdown />
      </div>
    </div>
  )
}