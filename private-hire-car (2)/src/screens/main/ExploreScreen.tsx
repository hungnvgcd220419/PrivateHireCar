import React, { useState } from 'react';
import { Screen } from '@/types';
import { Car, Users, MapPin, Star, Clock, TrendingUp } from 'lucide-react';
import { Header } from '@/components';


interface Props {
  onNavigate: (screen: Screen) => void;
}

// Popular London destinations
const POPULAR_DESTINATIONS = [
  { name: 'Heathrow Airport', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=2000', trips: '2.4k trips/month', avgFare: '£45' },
  { name: 'The Shard', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000', trips: '1.8k trips/month', avgFare: '£18' },
  { name: 'Buckingham Palace', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=2000', trips: '1.5k trips/month', avgFare: '£15' },
  { name: 'Tower Bridge', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000', trips: '1.2k trips/month', avgFare: '£12' },
];

// Featured routes
const FEATURED_ROUTES = [
  { from: 'Central London', to: 'Heathrow T5', fare: '£45', duration: '40 min', rating: 4.9 },
  { from: 'King\'s Cross', to: 'Canary Wharf', fare: '£22', duration: '25 min', rating: 4.8 },
  { from: 'Westminster', to: 'Wembley', fare: '£28', duration: '35 min', rating: 4.7 },
];

const ExploreScreen: React.FC<Props> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'offers' | 'destinations'>('offers');
  
  return (
<div className="relative h-screen bg-gray-50 flex flex-col pb-24">
  {/* Header */}
    <Header title="Explore & Offers" onBack={() => onNavigate(Screen.HOME)} />

  {/* Tabs */}
          <div className="pt-2 flex justify-center">
              <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-full flex gap-1 shadow-lg border border-white/20">
                  <button
                      onClick={() => setActiveTab('offers')}
                      className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'offers'
                              ? 'bg-midnight text-white shadow-md'
                              : 'text-slate-500 hover:text-midnight'
                          }`}
                  >
                      All Offers
                  </button>

                  <button
                      onClick={() => setActiveTab('destinations')}
                      className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${activeTab === 'destinations'
                              ? 'bg-midnight text-white shadow-md'
                              : 'text-slate-500 hover:text-midnight'
                          }`}
                  >
                      Destinations
                  </button>
              </div>
          </div>

       <main className="flex-1 overflow-y-auto hide-scrollbar">
            {activeTab === 'offers' ? (
            <div className="flex flex-col gap-6 p-6">
                {/* Card 1 */}
                <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-300 hover:scale-[1.01]">
                    <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo-700 backdrop-blur-md shadow-sm gap-1.5">
                            <Car size={14} /> Digital Exclusive
                        </span>
                    </div>
                    <div className="h-48 w-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=2000')" }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    </div>
                    <div className="flex flex-col p-5 bg-gray-50">
                        <h3 className="text-lg font-bold leading-tight text-black mb-2">Airport Transfer Special</h3>
                        <p className="text-gray-600 text-base leading-relaxed mb-4">Get 15% off your next airport transfer when booking via the app. Valid for Heathrow & Gatwick.</p>
                        <div className="flex items-center justify-between mt-auto">
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Expires in 3 days</div>
                            <button className="flex h-11 items-center justify-center rounded-xl bg-indigo-700 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-700/30 transition-all hover:bg-indigo-800 active:scale-95">
                                Claim Code
                            </button>
                        </div>
                    </div>
                </article>

                {/* Card 2 */}
                <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-300 hover:scale-[1.01]">
                    <div className="grid grid-cols-12 gap-0">
                        <div className="col-span-12 sm:col-span-4 h-40 sm:h-auto bg-cover bg-center relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=2000')" }}>
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                        </div>
                        <div className="col-span-12 sm:col-span-8 p-5 flex flex-col justify-center bg-white">
                            <div className="flex items-center gap-2 mb-1">
                                <Users size={20} className="text-indigo-700" />
                                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">Referral Program</span>
                            </div>
                            <h3 className="text-lg font-bold text-black mb-1">Ride Together</h3>
                            <p className="text-gray-600 text-base leading-relaxed mb-4">Give £10, Get £10. Refer a friend to PrivateHire and earn credits.</p>
                            <button className="self-start flex h-10 items-center justify-center rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-5 text-sm font-semibold transition-colors">
                                Invite Friends
                            </button>
                        </div>
                    </div>
                </article>

                {/* Card 3 */}
                <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-300 hover:scale-[1.01]">
                    <div className="h-40 w-full bg-cover bg-center relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=2000')" }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-5 w-3/4">
                            <h3 className="text-lg font-bold text-white mb-1">London Nights</h3>
                            <p className="text-gray-200 text-base font-medium opacity-90">Flat rates to the West End every Friday & Saturday.</p>
                        </div>
                    </div>
                    <div className="p-5 flex items-center justify-between border-t border-gray-100 bg-white">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-500 font-medium">Fixed Fare</span>
                            <span className="text-lg font-bold text-black">£25.00</span>
                        </div>
                        <button className="flex h-11 items-center justify-center rounded-xl bg-indigo-700 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-700/30 transition-all hover:bg-indigo-800 active:scale-95">
                            View Rates
                        </button>
                    </div>
                </article>
            </div>
            ) : (
            <div className="flex flex-col gap-6 p-6">
                {/* Popular Destinations */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-black">Popular Destinations</h2>
                        <TrendingUp size={20} className="text-indigo-700" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {POPULAR_DESTINATIONS.map((dest, idx) => (
                            <article key={idx} onClick={() => onNavigate(Screen.BOOKING_LOCAL)} className="group cursor-pointer relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-md transition-all">
                                <div className="h-32 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('${dest.image}')` }}>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                </div>
                                <div className="p-3">
                                    <h3 className="text-sm font-bold text-black mb-1 flex items-center gap-1">
                                        <MapPin size={14} className="text-indigo-700" />
                                        {dest.name}
                                    </h3>
                                    <div className="flex items-center justify-between text-xs text-gray-600">
                                        <span>{dest.trips}</span>
                                        <span className="font-bold text-black">{dest.avgFare}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Featured Routes */}
                <section className="mt-4">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-black">Featured Routes</h2>
                        <Star size={20} className="text-gold fill-gold" />
                    </div>
                    {FEATURED_ROUTES.map((route, idx) => (
                        <article key={idx} onClick={() => onNavigate(Screen.BOOKING_LOCAL)} className="cursor-pointer mb-3 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <span className="text-sm font-semibold text-black">{route.from}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-gold"></div>
                                        <span className="text-sm font-semibold text-black">{route.to}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold text-black">{route.fare}</div>
                                    <div className="text-xs text-gray-600 flex items-center gap-1">
                                        <Clock size={12} />
                                        {route.duration}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-1 text-gray-600">
                                    <Star size={12} className="text-gold fill-gold" />
                                    <span className="font-semibold">{route.rating}</span>
                                </div>
                                <button className="text-indigo-700 font-semibold hover:underline">Book now →</button>
                            </div>
                        </article>
                    ))}
                </section>
            </div>
            )}
       </main>
    </div>
  );
};

export default ExploreScreen;