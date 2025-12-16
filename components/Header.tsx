import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full glass dark:glass border-b border-transparent dark:border-white/5 transition-all duration-300">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-transparent group-hover:border-primary transition-colors" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAuniyydTW1CmKXr3ksn6LJk1Xq1xOJRnCeDQ3Qz-zPVlJBqg_5qGNZ_lGrkvRGxxyhrtCQBFTL3YJuJZ5Oz0QXnbjWEVRZLkT7g6Lme1-H8JxoHRuZFotqj86x9B4baaAMZq1EiMpB_uCrmj81n4H-sXZHTR7L2JDXIQy2LT2SF-HwAv5YAHnzJVDjNpWsXLzy4CIbGYcmn5vaRBZceBhJDenz7A3PY-HvoMdGOyoCSu4GUnaCfims0D1rtMTTFqJYluHiytEVeHnm")' }}
            ></div>
            <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-background-light dark:border-background-dark"></div>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Good Morning,</p>
            <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Alex Sterling</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center size-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <Icon name="search" className="text-slate-900 dark:text-white !text-[24px]" />
          </button>
          <button className="relative flex items-center justify-center size-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <Icon name="notifications" className="text-slate-900 dark:text-white !text-[24px]" />
            <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};