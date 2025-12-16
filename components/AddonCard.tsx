import React from 'react';
import { TrendingItem } from '../types';

interface AddonCardProps {
  item: TrendingItem;
}

export const AddonCard: React.FC<AddonCardProps> = ({ item }) => {
  return (
    <div className="snap-center shrink-0 w-[240px] rounded-xl overflow-hidden bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/5 flex flex-col">
      <div 
        className="h-32 w-full bg-cover bg-center" 
        style={{ backgroundImage: `url("${item.image}")` }}
      ></div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{item.description}</p>
        <button className="mt-4 w-full py-2 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white text-sm font-bold hover:bg-slate-200 dark:hover:bg-white/20 transition-colors">
          {item.actionText}
        </button>
      </div>
    </div>
  );
};