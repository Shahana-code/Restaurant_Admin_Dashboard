import { Routes, Route, NavLink, Link } from 'react-router-dom'
import { LayoutGrid, ClipboardList, Settings, LogOut, Search, Bell } from 'lucide-react'
import MenuManagement from './pages/MenuManagement'
import OrdersDashboard from './pages/OrdersDashboard'
import DashboardHome from './pages/DashboardHome'

const SidebarLink = ({ to, icon: Icon, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`
        }
    >
        <Icon size={20} />
        <span className="font-medium">{children}</span>
    </NavLink>
)

function App() {
    return (
        <div className="flex min-h-screen w-full bg-slate-50 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight">Eatoes Admin</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <SidebarLink to="/" icon={LayoutGrid}>Dashboard</SidebarLink>
                    <SidebarLink to="/menu" icon={Settings}>Menu Management</SidebarLink>
                    <SidebarLink to="/orders" icon={ClipboardList}>Orders</SidebarLink>
                </nav>

                <div className="p-4 mt-auto border-t border-slate-100">
                    <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
                    <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-full w-96">
                        <Search size={18} className="text-slate-400" />
                        <input
                            type="text"
                            placeholder="Quick search..."
                            className="bg-transparent border-none outline-none text-sm w-full text-slate-600"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                            <Bell size={22} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right">
                                <p className="text-sm font-semibold text-slate-900 leading-none">John Doe</p>
                                <p className="text-xs text-slate-500 mt-1">Restaurant Owner</p>
                            </div>
                            <div className="w-10 h-10 bg-gradient-to-tr from-primary-400 to-primary-600 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white font-semibold">JD</div>
                        </div>
                    </div>
                </header>

                {/* Scrollable Viewport */}
                <div className="flex-1 overflow-y-auto p-8">
                    <Routes>
                        <Route path="/" element={<DashboardHome />} />
                        <Route path="/menu" element={<MenuManagement />} />
                        <Route path="/orders" element={<OrdersDashboard />} />
                    </Routes>
                </div>
            </main>
        </div>
    )
}

export default App
