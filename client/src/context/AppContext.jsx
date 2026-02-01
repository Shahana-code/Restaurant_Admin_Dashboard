import React, { createContext, useContext, useState, useMemo } from 'react';
import axios from 'axios';

const AppContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AppProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    // Toast System
    const addToast = (message, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    // Shared Axios Instance (Simplified for now)
    const api = useMemo(() => {
        return axios.create({
            baseURL: API_BASE_URL
        });
    }, []);

    const value = {
        toasts,
        addToast,
        api
    };

    return (
        <AppContext.Provider value={value}>
            {children}
            {/* Toast Container */}
            <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-2">
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        className={`px-6 py-3 rounded-xl shadow-2xl border ${toast.type === 'error' ? 'bg-red-50 border-red-200 text-red-600' :
                                toast.type === 'success' ? 'bg-green-50 border-green-200 text-green-600' :
                                    'bg-white border-slate-200 text-slate-600'
                            } animate-in slide-in-from-right duration-300 font-medium`}
                    >
                        {toast.message}
                    </div>
                ))}
            </div>
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
