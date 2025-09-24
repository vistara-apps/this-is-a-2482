import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Menu, X, Settings, User, ShoppingCart } from 'lucide-react';

const AppShell = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartCount] = useState(3); // Mock cart count

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-surface border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and mobile menu */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-surface-light"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex-shrink-0 ml-2 lg:ml-0">
                <h1 className="text-2xl font-bold text-dark-text-primary">
                  Part<span className="text-accent">Forge</span>
                </h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              <a href="#" className="text-dark-text-primary hover:text-accent transition-colors">
                Browse Parts
              </a>
              <a href="#" className="text-dark-text-secondary hover:text-accent transition-colors">
                Manufacturing
              </a>
              <a href="#" className="text-dark-text-secondary hover:text-accent transition-colors">
                Orders
              </a>
              <a href="#" className="text-dark-text-secondary hover:text-accent transition-colors">
                Support
              </a>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Cart */}
              <button className="relative p-2 text-dark-text-secondary hover:text-accent transition-colors">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              
              {/* Wallet Connect */}
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-16 bottom-0 w-64 bg-dark-surface border-r border-gray-700 p-6">
            <nav className="space-y-4">
              <a href="#" className="block text-dark-text-primary hover:text-accent transition-colors py-2">
                Browse Parts
              </a>
              <a href="#" className="block text-dark-text-secondary hover:text-accent transition-colors py-2">
                Manufacturing
              </a>
              <a href="#" className="block text-dark-text-secondary hover:text-accent transition-colors py-2">
                Orders
              </a>
              <a href="#" className="block text-dark-text-secondary hover:text-accent transition-colors py-2">
                Support
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;