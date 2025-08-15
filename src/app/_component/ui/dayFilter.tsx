"use client";
import { useState } from 'react';

interface DayFilterDropdownProps {
  onDateFilterChange?: (days: string) => void;
}

const DayFilterDropdown = ({ onDateFilterChange }: DayFilterDropdownProps) => {
  const [selectedDay, setSelectedDay] = useState('Last 7 Days');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const days = [
    'Today',
    'Yesterday',
    'Last 7 Days',
    'Last 30 Days',
    'This Month',
    'Last Month',
    'Custom Range'
  ];

  const quickFilters = ['Today', '7 Days', '30 Days'];

  const handleDaySelect = (day: string) => {
    let selectedValue = day;
    if (day === '7 Days') selectedValue = 'Last 7 Days';
    if (day === '30 Days') selectedValue = 'Last 30 Days';
    
    setSelectedDay(selectedValue);
    setIsDropdownOpen(false);
    
    if (onDateFilterChange) {
      const daysMap: Record<string, string> = {
        'Today': '1',
        'Yesterday': '1',
        'Last 7 Days': '7',
        'Last 30 Days': '30',
        'This Month': '30',
        'Last Month': '30',
        'Custom Range': 'custom'
      };
      onDateFilterChange(daysMap[selectedValue] || '7');
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
      {/* Left side - "Showing data for" with dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-[#424242] whitespace-nowrap">Showing data for</span>
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-between w-full px-4 py-2 text-sm font-medium text-[#424242] bg-white border border-[#E4E4E7] rounded-lg hover:bg-gray-50 focus:outline-none whitespace-nowrap min-w-[140px]"
          >
            {selectedDay}
            <svg
              className={`w-4 h-4 ml-2 transition-transform ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-[#E4E4E7] rounded-lg shadow-lg">
              <div className="py-1">
                {days.map((day) => (
                  <button
                    key={day}
                    onClick={() => handleDaySelect(day)}
                    className={`block w-full px-4 py-2 text-sm text-left whitespace-nowrap ${
                      selectedDay === day
                        ? 'bg-[#F0F9FF] text-[#0C63E7]'
                        : 'text-[#000000] hover:bg-[#F0F9FF]'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Quick filters */}
      <div className="flex gap-2">
        {quickFilters.map((filter) => {
          const isActive = 
            (filter === '7 Days' && selectedDay === 'Last 7 Days') ||
            (filter === '30 Days' && selectedDay === 'Last 30 Days') ||
            (filter === 'Today' && selectedDay === 'Today');
          
          return (
            <button
              key={filter}
              onClick={() => handleDaySelect(filter)}
              className={`px-3 py-1 text-sm rounded-lg border whitespace-nowrap ${
                isActive
                  ? 'bg-[#F0F9FF] border-[#0C63E7] text-[#0C63E7] font-medium'
                  : 'border-[#E4E4E7] text-[#71717A] hover:bg-gray-50'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DayFilterDropdown;