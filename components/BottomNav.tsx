import React from 'react';
import { NavItem } from '../types';
import { Icon } from './Icon';

interface BottomNavProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: NavItem.Home, icon: 'dashboard', label: 'Home' },
    { id: NavItem.Users, icon: 'group', label: 'Users' },
    { id: NavItem.Billing, icon: 'receipt_long', label: 'Billing' },
    { id: NavItem.Settings, icon: 'settings', label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 glass dark:glass pt-3 pb-6 px-6">
      <ul className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button 
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center gap-1 group w-16"
              >
                <div 
                  className={`size-10 rounded-full flex items-center justify-center transition-colors ${
                    isActive 
                      ? 'bg-primary/20' 
                      : 'bg-transparent hover:bg-white/5'
                  }`}
                >
                  <Icon 
                    name={item.icon} 
                    filled={isActive}
                    className={isActive ? 'text-primary' : 'text-slate-400 group-hover:text-white'} 
                  />
                </div>
                <span 
                  className={`text-[10px] font-medium transition-colors ${
                    isActive 
                      ? 'text-primary font-bold' 
                      : 'text-slate-400 group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};