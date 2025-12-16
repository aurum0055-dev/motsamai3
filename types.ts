export interface StatItem {
    id: number;
    icon: string;
    label: string;
    value: string;
    subtext: string;
  }
  
  export interface QuickAccessItem {
    id: number;
    title: string;
    image: string;
    icon: string;
  }
  
  export interface SubscriptionItem {
    id: number;
    name: string;
    icon: string;
    details: string; // e.g., "85% Used" or "Unlimited Plan"
    usagePercent?: number; // Optional, for progress bar
    isActive: boolean;
  }
  
  export interface TrendingItem {
    id: number;
    title: string;
    description: string;
    image: string;
    actionText: string;
  }
  
  export enum NavItem {
    Home = 'home',
    Users = 'users',
    Billing = 'billing',
    Settings = 'settings',
  }