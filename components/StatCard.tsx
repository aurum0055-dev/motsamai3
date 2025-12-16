import React from 'react';
import { StatItem } from '../types';
import { Icon } from './Icon';

interface StatCardProps {
  item: StatItem;
}

export const StatCard: React.FC<StatCardProps> = ({ item }) => {
  return (
    <div className="snap-center shrink-0 min-w-[140px] flex flex-col justify-between p-4 rounded-lg bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/10 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Icon name={item.icon} className="text-primary !text-[20px]" />
        <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{item.label}</p>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{item.value}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{item.subtext}</p>
      </div>
    </div>
  );
};