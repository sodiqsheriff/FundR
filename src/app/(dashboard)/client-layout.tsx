"use client";
import { useState, useEffect } from 'react';
import { SideNav } from '../_component/sidenav';
import { TopBar } from '../_component/topbar';
import { Skeleton } from '../_component/ui/skeleton';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <SideNav isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <TopBar 
          sidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        {/* Main Content */}
        <main className={`flex-1 overflow-auto bg-white lg:bg-[#F6F8F9] lg:ml-[16.4em] ${
          sidebarOpen ? 'ml-[16.4em]' : 'ml-0'
        } pt-[6.7em] transition-all duration-300`}>
          <div className="max-w-[1800px] mx-auto p-6">
            {isLoading ? (
              <div className="space-y-6">
                {/* Header Skeleton */}
                <div className="space-y-4">
                  <Skeleton className="h-8 w-1/3 rounded-lg" />
                  <Skeleton className="h-4 w-1/2 rounded-lg" />
                </div>
                
                {/* Content Grid Skeleton */}
                <div className="grid gap-6 md:grid-cols-2">
                  <Skeleton className="h-64 rounded-lg" />
                  <Skeleton className="h-64 rounded-lg" />
                </div>
                
                {/* List Items Skeleton */}
                <div className="space-y-2">
                  <Skeleton className="h-12 rounded-lg" />
                  <Skeleton className="h-12 rounded-lg" />
                  <Skeleton className="h-12 rounded-lg" />
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        </main>
      </div>
    </div>
  );
}