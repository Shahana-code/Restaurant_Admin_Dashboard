import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { TrendingUp, DollarSign, ShoppingBag, Users, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
        <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:scale-125 transition-transform duration-500 ${color}`} />
        <div className="flex items-center justify-between relative z-10">
            <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
                <h3 className="text-3xl font-black text-slate-900">{value}</h3>
                {trend && (
                    <p className="mt-2 text-xs font-bold text-green-500 flex items-center gap-1">
                        <TrendingUp size={14} />
                        {trend}
                    </p>
                )}
            </div>
            <div className={`p-4 rounded-xl ${color} bg-opacity-10 text-opacity-100`}>
                <Icon size={24} className={color.replace('bg-', 'text-')} />
            </div>
        </div>
    </div>
);

const DashboardHome = () => {
    const { data: statsData, loading, error } = useFetch('/analytics/stats');
    const { data: topSellersData } = useFetch('/analytics/top-sellers');

    const stats = statsData || { revenue: 0, activeOrders: 0, dailyCustomers: 0 };
    const topSellers = topSellersData || [];

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-4xl font-black text-slate-900 font-display tracking-tight text-black">Executive Overview</h1>
                <p className="text-slate-500 mt-2 text-lg">Your restaurant's performance at a glance.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$4,250.00" icon={DollarSign} color="bg-emerald-500" trend="+12.5% vs last month" />
                <StatCard title="Active Orders" value="12" icon={ShoppingBag} color="bg-blue-500" trend="4 currently preparing" />
                <StatCard title="New Customers" value="48" icon={Users} color="bg-purple-500" trend="+5.2% vs yesterday" />
                <StatCard title="Avg. Prep Time" value="18 min" icon={Clock} color="bg-amber-500" />
            </div>

            {/* Top Sellers Section */}
            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-900 font-display">🔥 Top Selling Items</h2>
                    <button className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors">View Analytics Report</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Top Sellers List */}
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-black">
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Performance Ranking</p>
                        </div>
                        <div className="p-2 space-y-1 min-h-[300px] relative">
                            {loading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-10 backdrop-blur-sm">
                                    <Loader2 className="animate-spin text-primary-600" />
                                </div>
                            )}
                            {topSellers?.map((item, index) => (
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    key={item._id}
                                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center font-black text-slate-400 text-lg group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                                        #{index + 1}
                                    </div>
                                    <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm">
                                        <img src={item.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-slate-900">{item.name}</h4>
                                        <p className="text-xs text-slate-500">{item.category} • {item.totalQuantity} sold</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-slate-900">${item.totalRevenue.toFixed(2)}</p>
                                        <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${(item.totalQuantity / topSellers[0].totalQuantity) * 100}%` }}></div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Activity Chart Placeholder */}
                    <div className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-end min-h-[400px]">
                        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <path d="M0,50 Q25,80 50,40 T100,60 L100,100 L0,100 Z" fill="url(#grad)" />
                                <defs>
                                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#f97316', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#f97316', stopOpacity: 0 }} />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div className="relative z-10">
                            <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-[10px] font-black uppercase rounded-full tracking-widest">Growth Analytics</span>
                            <h3 className="text-3xl font-black text-white mt-4 leading-tight font-display">Monthly Revenue is trending <span className="text-primary-500">upwards</span>.</h3>
                            <p className="text-slate-400 mt-4 text-sm leading-relaxed">Based on your top 5 selling items, you could increase revenue by 15% if you promote your Appetizers more.</p>
                            <button className="mt-8 bg-white text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-500 hover:text-white transition-all transform hover:-translate-y-1">
                                Try Business Insights AI
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DashboardHome;
