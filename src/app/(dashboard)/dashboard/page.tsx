"use client";
import { ReusableCard } from '@/app/_component/ui/reusableCard';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/app/store';

import DayFilterDropdown from '@/app/_component/ui/dayFilter';
import { useEffect } from 'react';
import { fetchDashboardData } from '@/redux/dashboardSlice';
import { DashboardTabs } from '@/app/_component/dashboardTabs';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  const handleDateFilterChange = (days: string) => {
    // Implement your filter logic here
    console.log('Filtering by days:', days);
  };

  if (error) return (
    <div className="text-red-500 p-4">
      Error loading dashboard: {error}
      <button 
        onClick={() => dispatch(fetchDashboardData())}
        className="ml-4 px-3 py-1 bg-blue-500 text-white rounded"
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="h-full">
      <DashboardTabs activeTab="dashboard" />
      <div className="pt-6 max-w-[65.4em] mx-auto">
        <ReusableCard
          heading="ACCOUNT DETAILS"
          subheading="STERLING BANK"
          accountNumber="8000000000" 
          accountName='sodiq sheriff'
        />

        <div className="flex flex-col gap-4 border border-[#E4E4E7] rounded-lg p-4 mt-8">
          <DayFilterDropdown onDateFilterChange={handleDateFilterChange} />
          
          <div className="mt-4 p-4 bg-white rounded-lg">
            <div className="">
              <div className="flex flex-row gap-4 items-center text-[#424242]">
                <div className="text-sm font-bold">Revenue</div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-normal text-[#6DC27F]">+0.00%</span>
                  <span className="text-sm font-light">vs Last 7 days</span>
                </div>
              </div>
              <div className="mt-2 mb-8">
                <div className="flex items-center gap-3 text-[28px] text-[#424242] font-bold">
                  #0.00 <span className='text-sm font-normal'>in total value</span>
                </div>
              </div>
            </div>
            
            <Image 
              src="/chart.svg" 
              alt="Revenue Chart" 
              width={987} 
              height={369}
              priority 
            />
          </div>
        </div>
      </div>
    </div>
  );
}