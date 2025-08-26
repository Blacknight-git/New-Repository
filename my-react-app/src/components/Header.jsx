import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-red">Bravo</h1>
          </div>

          <nav className="hidden md:flex space-x-4">
            <a href="#" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
              Home
            </a>
            <a href="#" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
              About
            </a>
            <a href="#" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
              Services
            </a>
            <a href="#" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">
              Contact
            </a>
          </nav>

        </div>
     
      </div>
    </header>
  );
}