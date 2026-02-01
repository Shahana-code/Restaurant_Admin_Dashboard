import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, MoreHorizontal, Eye, Clock, CheckCircle2, XCircle, Package, Truck, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { useAppContext } from '../context/AppContext';

const STATUS_CONFIG = {
    'Pending': { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    'Preparing': { icon: Package, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    'Ready': { icon: CheckCircle2, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
    'Delivered': { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
    'Cancelled': { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
};

const StatusBadge = ({ status }) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG['Pending'];
    const Icon = config.icon;

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${config.bg} ${config.color} ${config.border}`}>
            <Icon size={12} />
            {status}
        </span>
    );
};

const OrdersDashboard = () => {
    const { addToast, api } = useAppContext();
    const [activeTab, setActiveTab] = useState('All');
    const [page, setPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const tabs = ['All', 'Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'];

    const queryParams = useMemo(() => ({
        status: activeTab,
        page,
        limit: 10
    }), [activeTab, page]);

    const { data: orderData, loading, refetch } = useFetch('/orders', { params: queryParams });
    const orders = orderData || [];

    const updateStatus = async (id, newStatus) => {
        try {
            await api.patch(`/orders/${id}/status`, { status: newStatus });
            addToast(`Order updated to ${newStatus}`, 'success');
            refetch();
        } catch (err) {
            addToast('Failed to update status', 'error');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 font-display">Orders Dashboard</h1>
                    <p className="text-slate-500 mt-1">Monitor and manage real-time incoming orders.</p>
                </div>
            </div>

            {/* Tabs & Table */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => { setActiveTab(tab); setPage(1); }}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === tab
                                        ? 'bg-slate-100 text-slate-900'
                                        : 'text-slate-500 hover:text-slate-800'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search by ID or Name..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[400px] relative">
                    {loading && (
                        <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-10 flex items-center justify-center">
                            <Loader2 className="animate-spin text-primary-600" size={32} />
                        </div>
                    )}

                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-xs font-bold uppercase tracking-widest">
                                <th className="px-8 py-4">Order ID</th>
                                <th className="px-4 py-4">Customer</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-4 py-4">Items</th>
                                <th className="px-4 py-4 text-right">Total</th>
                                <th className="px-8 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-black">
                            {orders.map(order => (
                                <tr key={order._id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <span className="font-bold text-slate-900">{order.orderNumber}</span>
                                        <p className="text-[10px] text-slate-400 mt-0.5">
                                            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </td>
                                    <td className="px-4 py-5">
                                        <p className="font-semibold text-slate-700">{order.customerName}</p>
                                        <p className="text-xs text-slate-400">Table {order.tableNumber}</p>
                                    </td>
                                    <td className="px-4 py-5">
                                        <StatusBadge status={order.status} />
                                    </td>
                                    <td className="px-4 py-5 font-medium text-slate-600">
                                        <div className="flex -space-x-2">
                                            {order.items.slice(0, 3).map((item, i) => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold overflow-hidden" title={item.menuItem?.name}>
                                                    {item.menuItem?.imageUrl ? <img src={item.menuItem.imageUrl} className="w-full h-full object-cover" /> : item.menuItem?.name?.[0]}
                                                </div>
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                                    +{order.items.length - 3}
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-5 text-right">
                                        <span className="font-bold text-slate-900">${order.totalAmount.toFixed(2)}</span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center justify-center gap-2">
                                            <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
                                                <Eye size={18} />
                                            </button>
                                            <div className="relative group/menu">
                                                <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                                                    <MoreHorizontal size={18} />
                                                </button>
                                                <div className="absolute right-0 top-full mt-1 w-40 bg-white shadow-2xl rounded-xl border border-slate-100 py-2 hidden group-hover/menu:block z-20">
                                                    {tabs.filter(t => t !== 'All' && t !== order.status).map(status => (
                                                        <button
                                                            key={status}
                                                            onClick={() => updateStatus(order._id, status)}
                                                            className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary-600 transition-colors font-medium"
                                                        >
                                                            Mark as {status}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {orders.length === 0 && !loading && (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-400 w-full">
                            <Package size={48} className="mb-4 opacity-20" />
                            <p className="text-xl font-medium">No orders found</p>
                        </div>
                    )}
                </div>

                {/* Pagination UI */}
                <div className="px-8 py-4 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm text-slate-500 font-medium">
                        Page <span className="text-slate-900">{page}</span>
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 disabled:opacity-30 transition-colors"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrdersDashboard;
