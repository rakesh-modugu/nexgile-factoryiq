import React, { useState } from 'react';
import {
    LayoutDashboard,
    Activity,
    ShieldCheck,
    Truck,
    Wrench,
    Search,
    Bell,
    Menu,
    Settings,
    FolderTree,
    LogOut,
    BarChart2,
    Database,
    Plug,
    User,
    Book
} from 'lucide-react';
import ProductionDashboard from './ProductionDashboard';
import ProgramTracking from './ProgramTracking';
import QualityManagement from './QualityManagement';
import SupplyChain from './SupplyChain';
import AfterSales from './AfterSales';
import Collaboration from './Collaboration';
import AnalyticsReporting from './AnalyticsReporting';
import Integrations from './Integrations';
import DataDictionary from './DataDictionary';


// --- Placeholder Component ---
const PlaceholderPage = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
            <div className="w-20 h-20 mb-6 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <Wrench className="w-10 h-10 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
            <p className="text-gray-400 max-w-md">
                This module is currently under active development. Check back soon for updates to the {title} tools.
            </p>
        </div>
    );
};

// --- Main Layout Component ---
const MainLayout = ({ user, onLogout }) => {
    const [activeTab, setActiveTab] = useState('production');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Dummy Notifications Data
    const dummyNotifications = [
        { id: 1, text: "New NCR raised in Line 2", time: "5m ago", unread: true },
        { id: 2, text: "Inventory low for MCU-3200", time: "1h ago", unread: true },
        { id: 3, text: "PO-1042 is delayed", time: "3h ago", unread: false },
    ];

    // Navigation Items according to PRD
    const allNavItems = [
        { id: 'production', label: 'Production Visibility', icon: Activity, roles: ['Internal Admin', 'Plant Manager'] },
        { id: 'program', label: 'Program Tracking', icon: LayoutDashboard, roles: ['Internal Admin', 'Plant Manager', 'Customer Viewer'] },
        { id: 'quality', label: 'Quality Management', icon: ShieldCheck, roles: ['Internal Admin', 'Plant Manager'] },
        { id: 'supply', label: 'Supply Chain', icon: Truck, roles: ['Internal Admin', 'Plant Manager'] },
        { id: 'after-sales', label: 'After-Sales', icon: Wrench, roles: ['Internal Admin', 'Plant Manager', 'Customer Viewer'] },
        { id: 'collaboration', label: 'Collaboration & Docs', icon: FolderTree, roles: ['Internal Admin', 'Plant Manager', 'Customer Viewer'] },
        { id: 'analytics', label: 'Analytics & Reporting', icon: BarChart2, roles: ['Internal Admin', 'Plant Manager'] },
        { id: 'integrations', label: 'Integrations & Data', icon: Plug, roles: ['Internal Admin'] },
        { id: 'dictionary', label: 'Data Dictionary', icon: Book, roles: ['Internal Admin', 'Plant Manager', 'Customer Viewer'] },
    ];

    const navItems = allNavItems.filter(item =>
        !user || item.roles.includes(user.role)
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'production':
                return <ProductionDashboard />;
            case 'program':
                return <ProgramTracking />;
            case 'quality':
                return <QualityManagement />;
            case 'supply':
                return <SupplyChain />;
            case 'after-sales':
                return <AfterSales />;
            case 'collaboration':
                return <Collaboration />;
            case 'analytics':
                return <AnalyticsReporting />;
            case 'integrations':
                return <Integrations />;
            case 'dictionary':
                return <DataDictionary />;
            default:
                return (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 h-[calc(100vh-64px)]">
                        <div className="w-16 h-16 mb-4 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                            <Activity className="w-8 h-8 text-indigo-500 opacity-50" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Module Selection</h2>
                        <p className="text-sm">Select a module from the sidebar, or contact an administrator for access.</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex h-screen w-full bg-[#0a0a0a] overflow-hidden text-gray-200 font-sans selection:bg-indigo-500/30">

            {/* Sidebar Navigation */}
            <aside className={`\${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed inset-y-0 left-0 z-50 w-64 bg-[#111115] border-r border-gray-800 transition-transform duration-300 ease-in-out md:static md:flex md:flex-col`}>
                {/* Brand Area */}
                <div className="flex items-center justify-center h-16 border-b border-gray-800 px-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-lg text-white tracking-tight">Nexgile-FactoryIQ</span>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto py-6 px-3">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                        Core Modules
                    </div>
                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group \${
                    isActive 
                      ? 'bg-indigo-500/10 text-indigo-400 cursor-default' 
                      : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
                  }`}
                                >
                                    <Icon className={`w-5 h-5 \${isActive ? 'text-indigo-400' : 'text-gray-500 group-hover:text-gray-300'}`} />
                                    <span className="font-medium text-sm">{item.label}</span>
                                    {isActive && (
                                        <div className="ml-auto w-1.5 h-4 bg-indigo-500 rounded-full"></div>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* User / Logout Area */}
                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-400 rounded-lg hover:bg-gray-800/50 hover:text-gray-200 transition-colors"
                    >
                        <LogOut className="w-5 h-5 text-gray-500" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden bg-black/40">

                {/* Top Header */}
                <header className="h-16 px-4 md:px-6 lg:px-8 flex items-center justify-between border-b border-gray-800/60 bg-[#0a0a0a]/80 backdrop-blur-md z-40">

                    <div className="flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 -ml-2 mr-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h1 className="text-xl font-semibold text-white hidden md:block">
                            {navItems.find(item => item.id === activeTab)?.label}
                        </h1>
                    </div>

                    {/* Right side header tools */}
                    <div className="flex items-center gap-4 relative">
                        <div className="relative hidden md:block">
                            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-1.5 bg-gray-900 border border-gray-700 rounded-full text-sm focus:outline-none focus:border-indigo-500 focus:bg-gray-800 transition-colors w-48 lg:w-64"
                            />
                        </div>

                        {/* Notifications Toggle */}
                        <div className="relative">
                            <button
                                onClick={() => { setIsNotifOpen(!isNotifOpen); setIsProfileOpen(false); }}
                                className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800 transition-colors relative"
                            >
                                <Bell className="w-5 h-5" />
                                {dummyNotifications.some(n => n.unread) && (
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#0a0a0a]"></span>
                                )}
                            </button>

                            {/* Notifications Dropdown */}
                            {isNotifOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden transform opacity-100 scale-100 transition-all origin-top-right">
                                    <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-900/50">
                                        <h3 className="font-semibold text-white">Notifications</h3>
                                        <button className="text-xs text-indigo-400 hover:text-indigo-300">Mark all read</button>
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {dummyNotifications.map(notif => (
                                            <div key={notif.id} className={`p-4 border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors cursor-pointer flex gap-3 \${notif.unread ? 'bg-gray-800/80' : ''}`}>
                                                <div className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 \${notif.unread ? 'bg-indigo-500' : 'bg-transparent'}`}></div>
                                                <div>
                                                    <p className={`text-sm \${notif.unread ? 'text-gray-200 font-medium' : 'text-gray-400'}`}>{notif.text}</p>
                                                    <span className="text-xs text-gray-500 mt-1 block">{notif.time}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 text-center border-t border-gray-700 bg-gray-900/50">
                                        <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300">View all notifications</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="w-px h-6 bg-gray-700 mx-1"></div>

                        {/* User Profile Toggle */}
                        <div className="relative">
                            <button
                                onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }}
                                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                            >
                                <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                                    <User className="w-4 h-4 text-indigo-400" />
                                </div>
                                <div className="text-left hidden lg:block">
                                    <p className="text-sm font-medium text-white leading-none">{user?.email || 'Admin User'}</p>
                                    <p className="text-xs text-gray-500 mt-1 leading-none">{user?.role || 'System Admin'}</p>
                                </div>
                            </button>

                            {/* Profile Dropdown */}
                            {isProfileOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden transform opacity-100 scale-100 transition-all origin-top-right">
                                    <div className="p-4 border-b border-gray-700 bg-gray-900/50 lg:hidden">
                                        <p className="text-sm font-medium text-white">{user?.email || 'Admin User'}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{user?.role || 'System Admin'}</p>
                                    </div>
                                    <div className="py-2">
                                        <button className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center gap-3 transition-colors">
                                            <User className="w-4 h-4 text-gray-400" />
                                            My Profile
                                        </button>
                                        <button className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center gap-3 transition-colors">
                                            <Settings className="w-4 h-4 text-gray-400" />
                                            Settings
                                        </button>
                                    </div>
                                    <div className="py-2 border-t border-gray-700">
                                        <button
                                            onClick={onLogout}
                                            className="w-full text-left px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-gray-700 flex items-center gap-3 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4 text-rose-400" />
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Scrollable Main Content Area */}
                <main className="flex-1 overflow-y-auto w-full relative">
                    <div className="absolute inset-0 max-w-[1600px] w-full mx-auto">
                        {renderContent()}
                    </div>
                </main>
            </div>

            {/* Mobile overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}
        </div>
    );
};

export default MainLayout;
