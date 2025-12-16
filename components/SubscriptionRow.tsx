import React from 'react';
import { SubscriptionItem } from '../types';
import { Icon } from './Icon';

interface SubscriptionRowProps {
  item: SubscriptionItem;
}

export const SubscriptionRow: React.FC<SubscriptionRowProps> = ({ item }) => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-white/5 active:bg-slate-50 dark:active:bg-white/5 transition-colors cursor-pointer">
      <div className="shrink-0 size-12 rounded-lg bg-[#53d22d]/20 flex items-center justify-center text-primary">
        <Icon name={item.icon} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-slate-900 dark:text-white font-bold truncate">{item.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          {item.usagePercent !== undefined ? (
            <div className="w-full bg-slate-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden max-w-[100px]">
              <div 
                className="bg-primary h-full rounded-full" 
                style={{ width: `${item.usagePercent}%` }}
              ></div>
            </div>
          ) : null}
          <span className="text-xs text-slate-500 dark:text-slate-400">{item.details}</span>
        </div>
      </div>
      <div className="shrink-0">
        <span className={`flex size-3 rounded-full ring-4 ring-primary/20 ${item.isActive ? 'bg-primary' : 'bg-slate-400'}`}></span>
      </div>
    </div>
  );
};