import React from 'react';
import { ChevronRight } from 'lucide-react';
import {
  User,
  CreditCard,
  History,
  Car,
  Shield,
  Headphones,
  Scale,
  LogOut
} from 'lucide-react';
import { Screen } from '@/types';
import Header from '@/components/common/Header';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const AccountScreen: React.FC<Props> = ({ onNavigate }) => {
  const user = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    onNavigate(Screen.LOGIN);
  };

  const menuItems = [
    { icon: User, title: 'Personal Information' },
    { icon: CreditCard, title: 'Payment Methods', subtitle: 'Cards & PayPal' },
    { icon: History, title: 'Trip History' },
    { icon: Car, title: 'Our Vehicle Fleet' },
    { icon: Shield, title: 'Safety & Driver Info' },
    { icon: Headphones, title: 'Support & Call Center' },
    { icon: Scale, title: 'Legal & Terms' },
  ];

  return (
    <div className="relative min-h-screen bg-bg-light pb-24">
      {/* Header */}
      <Header title="Account" onBack={() => onNavigate(Screen.HOME)} />

      {/* Profile */}
      <section className="px-6 pt-4 pb-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="h-28 w-28 rounded-full bg-slate-200 flex items-center justify-center shadow-md">
              <span className="text-3xl font-bold text-slate-500">
                {(user.name || 'G').charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-midnight tracking-tight">
            {user.name || 'Guest User'}
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {user.email || 'No email'}
          </p>

          <div className="mt-3 px-4 py-1.5 rounded-full bg-white shadow-sm border border-gray-100">
            <span className="text-sm font-semibold text-amber-600">
              Gold Member
            </span>
          </div>
        </div>
      </section>

      {/* Menu */}
      <main className="px-6 flex flex-col gap-4">
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index}>
                <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center">
                      <Icon size={20} className="text-midnight" />
                    </div>

                    <div className="text-left">
                      <div className="text-sm font-semibold text-midnight">
                        {item.title}
                      </div>

                      {item.subtitle && (
                        <div className="text-xs text-slate-500">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                  </div>

                  <ChevronRight size={18} className="text-slate-300" />
                </button>

                {index !== menuItems.length - 1 && (
                  <div className="h-px bg-gray-100 mx-5"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-2 w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:bg-red-50 transition"
        >
          <LogOut size={18} className="text-red-500" />
          <span className="text-sm font-semibold text-red-500">
            Log Out
          </span>
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 pt-4">
          VERSION 4.2.0
        </p>
      </main>
    </div>
  );
};

export default AccountScreen;
