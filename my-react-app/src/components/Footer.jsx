import { useState } from 'react';


export default function Footer() {
  return (
    <footer className="bg-(--my-color) text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center md:flex-row md:justify-between">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold text-white">Bravo</h2>
          </div>
        
        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Bravo. All rights reserved.</p>
        </div>
      </div>
      </div>
    </footer>
  );
}