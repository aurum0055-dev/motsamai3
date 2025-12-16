import React from 'react';
import { QuickAccessItem } from '../types';
import { Icon } from './Icon';

interface QuickAccessCardProps {
  item: QuickAccessItem;
}

export const QuickAccessCard: React.FC<QuickAccessCardProps> = ({ item }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer active:scale-95 transition-transform duration-200">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
        style={{ backgroundImage: `url("${item.image}")` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-4 w-full">
        <div className="size-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2">
          <Icon name={item.icon} className="text-white !text-sm" />
        </div>
        <p className="text-white font-bold text-sm leading-tight">{item.title}</p>
      </div>
    </div>
  );
};