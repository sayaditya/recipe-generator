
import React from 'react';

export const Header: React.FC = () => (
  <header className="bg-white shadow-md border-b border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <div className="flex items-center">
          <svg className="h-10 w-10 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253a4.125 4.125 0 110-8.25 4.125 4.125 0 010 8.25zM12 17.747a4.125 4.125 0 100 8.25 4.125 4.125 0 000-8.25z" />
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.25 12a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM18.75 12a4.125 4.125 0 10-8.25 0 4.125 4.125 0 008.25 0z"/>
          </svg>
          <h1 className="ml-3 text-2xl font-bold text-gray-800 tracking-tight">Recipe Genie</h1>
        </div>
      </div>
    </div>
  </header>
);
