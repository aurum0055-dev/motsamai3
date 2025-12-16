import React, { useState } from 'react';
import { Header } from './components/Header';
import { StatCard } from './components/StatCard';
import { QuickAccessCard } from './components/QuickAccessCard';
import { SubscriptionRow } from './components/SubscriptionRow';
import { AddonCard } from './components/AddonCard';
import { BottomNav } from './components/BottomNav';
import { Icon } from './components/Icon';
import { NavItem, StatItem, QuickAccessItem, SubscriptionItem, TrendingItem } from './types';

// Mock Data
const stats: StatItem[] = [
  { id: 1, icon: 'chair_alt', label: 'Seats', value: '12', subtext: 'Active Now' },
  { id: 2, icon: 'diamond', label: 'Plan', value: 'Premium', subtext: 'Renewal in 3d' },
  { id: 3, icon: 'payments', label: 'Spend', value: '$450', subtext: 'This Month' },
];

const quickAccess: QuickAccessItem[] = [
  { 
    id: 1, 
    title: 'Meeting Rooms', 
    icon: 'meeting_room',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDk4R2UtI7ZRPpMNBfsbY51HGVp1zh2vXqZJKv_Kg_DMqPWCOZIqpAb9pr9c9y5VPbJsS9tskp6GuMUVVZry92jOJhm43BF9DbQdFEvthXkuL7Ybo2FJCOHLNUMa3Tv7629QgPBuctK6b7LW8FcJZS93L3s0UFydn0CGRPXu9DvGqa1Pg0kVEmMcDqgOVNR1NBd8EfgOvG5mlNNT2FBPyRkXU2zIa_dN8BpBMfxIQVOwiyE2z3nQ_Fqv4kQc6P-r1WLH7JI3XbuMEw-' 
  },
  { 
    id: 2, 
    title: 'Guest Passes', 
    icon: 'badge',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTvbb8U2zKw5tHqzMWkfqaWJRwplnZUTyoB-dQRDpq6SPPrQg69kN7YU6vDk2tUPhDci0bQFj4NOhvT6OHK98l4LE5JjPbgDgwL5WOt35MnRU_kfJ8RGbmwa5RRKHv6rkw6F35Se-qVicuHoNckrjtg5G_dJfqdfG0WyVhOGoHGlyEVnM-ptFgn-gHG-TqQxPnXFz59p-bSXImPdlEosNYz4ugebRCbJKt9pVJ42Xd6lmdHRXb_DgwMrvB4LPIjGJ9N-C_eEaVA26o' 
  },
];

const subscriptions: SubscriptionItem[] = [
  { id: 1, name: 'High-Speed Internet', icon: 'wifi', details: '85% Used', usagePercent: 85, isActive: true },
  { id: 2, name: 'Coffee Bar Access', icon: 'coffee_maker', details: 'Unlimited Plan', isActive: true },
];

const trending: TrendingItem[] = [
  { 
    id: 1, 
    title: 'Event Hosting', 
    description: 'Host your next team event with premium catering.', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxzK2qhhjnth8sgaX68_tLJZh4aDvQlQQlzaik2EScvz5cGeFST-RO8JgLWOjzIQ0U0fRc7oM6c7ZWElObgR9el0qbAS-roprSlZlqGU_39eojVFaLLrJUPbrwQA7TosuRqUFFBS_p5wVqxXyKVeOrB5nwsLmKVJEWQZ1-YmuWoY8Swv3jymGqO60FhaHWBMlRbFyl0Ktf3rMoWeF1TtseoLIAjq2RsdDaG8CniLQ1lEIUeilxULEIA73Qk2pTG7oPpUfHWYu5NC0O',
    actionText: 'Book Space'
  },
  { 
    id: 2, 
    title: 'Private Pods', 
    description: 'Focus deeply with sound-proof private pods.', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC61E-qxn1JM2EusjFvf2jLbFJilFO0q3XouPIxRGbHvMLlEPurB1tNW4jUc660umy3NuMBRxbz1cykqgz1CPMfopWN1gjgj40T7CK63CQOQUU9-cBrXQk9IcGuzrU2ZVwvn2KfBOKewrVb8tU0_xsnNeF0zSUvDhbRTX11larHJ8KizUUAXQM-tvT9wSyr_72by1wncbGv4BCF1hbjbeK4JfUOPK9QQYq-NQGcQRGov-7MI5FzzSmaCWsBFDGeoXqoOpd-YQEHSm5b',
    actionText: 'Reserve Now'
  },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>(NavItem.Home);

  return (
    <>
      {/* Header */}
      <Header />

      <main className="pb-8">
        {/* Stats Carousel */}
        <section className="mt-6 w-full">
          <div className="flex gap-3 overflow-x-auto hide-scrollbar px-4 pb-2 snap-x">
            {stats.map((stat) => (
              <StatCard key={stat.id} item={stat} />
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section className="mt-6 px-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            Jump Back In
            <Icon name="history" className="text-slate-400 !text-sm" />
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {quickAccess.map((item) => (
              <QuickAccessCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Subscriptions */}
        <section className="mt-8 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Subscriptions</h2>
            <button className="text-primary text-sm font-bold px-3 py-1 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
              Manage
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {subscriptions.map((sub) => (
              <SubscriptionRow key={sub.id} item={sub} />
            ))}
          </div>
        </section>

        {/* Trending */}
        <section className="mt-8 mb-8 w-full">
          <div className="px-4 mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Trending Add-ons</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar px-4 pb-4 snap-x">
            {trending.map((item) => (
              <AddonCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <button 
        className="fixed bottom-24 right-4 z-50 flex items-center justify-center size-14 rounded-full bg-primary shadow-[0_8px_30px_rgb(83,210,45,0.4)] hover:scale-105 active:scale-95 transition-all text-background-dark"
        aria-label="Add new"
      >
        <Icon name="add" className="!text-[28px]" />
      </button>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </>
  );
};

export default App;