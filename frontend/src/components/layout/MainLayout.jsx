import React from 'react';
import { Outlet } from 'react-router-dom';
import SideNav from './SideNav';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Fixed Sidebar for desktop */}
      <div className="hidden lg:block">
        <SideNav />
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        <main className="p-4 lg:p-6 w-full">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;