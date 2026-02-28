import React, { useState, useEffect } from 'react';
import {
    Database,
    RefreshCw,
    AlertOctagon,
    CheckCircle2,
    Clock,
    AlertTriangle,
    Server,
    Cloud,
    Cpu,
    Boxes,
    Activity,
    ArrowRightLeft
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockIntegrationsData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                metrics: {
                    totalIntegrations: 8,
                    activeSyncs: 6,
                    failedConnections: 1,
                    dataVolume: "4.2M"
                },
                connectedSystems: [
                    { id: "SYS-1", name: "SAP S/4HANA", category: "ERP", status: "Connected", last_sync: "5 mins ago", sync_volume: "1.2M records/day", iconId: "server" },
                    { id: "SYS-2", name: "Siemens Teamcenter", category: "PLM", status: "Syncing", last_sync: "In Progress", sync_volume: "450K objects/day", iconId: "cpu" },
                    { id: "SYS-3", name: "Ignition Scada", category: "MES", status: "Connected", last_sync: "1 min ago", sync_volume: "2.1M streams/day", iconId: "activity" },
                    { id: "SYS-4", name: "Oracle WMS Cloud", category: "WMS", status: "Error", last_sync: "4 hrs ago", sync_volume: "85K updates/day", iconId: "cloud" },
                    { id: "SYS-5", name: "Salesforce CRM", category: "Sales", status: "Connected", last_sync: "1 hr ago", sync_volume: "15K records/day", iconId: "cloud" },
                    { id: "SYS-6", name: "ETQ Reliance", category: "QMS", status: "Connected", last_sync: "15 mins ago", sync_volume: "5K docs/day", iconId: "boxes" }
                ],
                recentSyncLogs: [
                    { id: "LOG-1", time: "10:45 AM", system: "Oracle WMS Cloud", action: "Inventory Post", status: "Failed", details: "Connection timeout waiting for WMS endpoint." },
                    { id: "LOG-2", time: "10:42 AM", system: "Ignition Scada", action: "Telemetry Sync", status: "Success", details: "Processed 12,450 real-time tag updates." },
                    { id: "LOG-3", time: "10:30 AM", system: "SAP S/4HANA", action: "PO Pull", status: "Success", details: "Synced 42 new Purchase Orders." },
                    { id: "LOG-4", time: "09:15 AM", system: "Siemens Teamcenter", action: "BOM Update", status: "Warning", details: "Part #EV-MTR-102 missing material grade." },
                    { id: "LOG-5", time: "08:00 AM", system: "Salesforce CRM", action: "Cases Sync", status: "Success", details: "Updated 15 customer cases." }
                ]
            });
        }, 600);
    });
};

// --- Child Component: Metric Card ---
const MetricCard = ({ title, value, subtitle, icon: Icon, colorClass, borderClass }) => (
    <div className={`bg-gray-900 border \${borderClass} rounded-xl p-5 flex flex-col relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300`}>
        <div className="flex justify-between items-start mb-2 z-10">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
            <div className={`p-2 rounded-lg \${colorClass} bg-opacity-10`}>
                <Icon className={`w-5 h-5 \${colorClass.replace('bg-', 'text-')}`} />
            </div>
        </div>
        <div className="z-10 mt-1">
            <span className="text-3xl font-extrabold text-white font-mono">{value}</span>
        </div>
        <div className="mt-2 z-10">
            <span className="text-xs font-semibold text-gray-400">{subtitle}</span>
        </div>
        <div className={`absolute -right-6 -bottom-6 w-32 h-32 rounded-full blur-3xl opacity-10 \${colorClass}`}></div>
    </div>
);

// --- Child Component: System Card ---
const SystemCard = ({ system }) => {
    let StatusIcon = CheckCircle2;
    let statusColor = "text-emerald-400";
    let bgPulse = "";

    if (system.status === "Error") {
        StatusIcon = AlertTriangle;
        statusColor = "text-rose-400";
        bgPulse = "bg-rose-500/10";
    } else if (system.status === "Syncing") {
        StatusIcon = RefreshCw;
        statusColor = "text-indigo-400";
        bgPulse = "animate-pulse bg-indigo-500/10";
    }

    const renderIcon = (iconId) => {
        switch (iconId) {
            case 'server': return <Server className="w-6 h-6 text-gray-300" />;
            case 'cloud': return <Cloud className="w-6 h-6 text-gray-300" />;
            case 'cpu': return <Cpu className="w-6 h-6 text-gray-300" />;
            case 'boxes': return <Boxes className="w-6 h-6 text-gray-300" />;
            case 'activity': return <Activity className="w-6 h-6 text-gray-300" />;
            default: return <Database className="w-6 h-6 text-gray-300" />;
        }
    };

    return (
        <div className={`p-5 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800/60 transition-colors relative overflow-hidden group`}>
            {system.status === "Error" && (
                <div className="absolute top-0 left-0 w-full h-1 bg-rose-500"></div>
            )}

            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gray-800 border border-gray-700/50 rounded-lg group-hover:bg-gray-700 transition-colors">
                        {renderIcon(system.iconId)}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-200">{system.name}</h3>
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">{system.category}</span>
                    </div>
                </div>
                <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded \${bgPulse} \${statusColor}`}>
                    <StatusIcon className={`w-3.5 h-3.5 \${system.status === 'Syncing' ? 'animate-spin' : ''}`} />
                    {system.status}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-5 border-t border-gray-800/60 pt-4">
                <div>
                    <p className="text-xs text-gray-500 mb-1">Last Sync</p>
                    <p className="text-sm font-medium text-gray-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-500" /> {system.last_sync}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 mb-1">Daily Volume</p>
                    <p className="text-sm font-medium text-gray-300">{system.sync_volume}</p>
                </div>
            </div>

            <div className="flex gap-2">
                <button className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    <ArrowRightLeft className="w-4 h-4" /> Sync Now
                </button>
                <button className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-400 hover:text-white rounded-lg transition-colors">
                    <Database className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

// --- Child Component: Log Row ---
const LogRow = ({ log }) => {
    let statusClass = "text-gray-400";
    if (log.status === "Failed") statusClass = "text-rose-400 font-medium";
    if (log.status === "Warning") statusClass = "text-amber-400";
    if (log.status === "Success") statusClass = "text-emerald-400";

    return (
        <div className="p-4 border-b border-gray-800 flex flex-col gap-1.5 hover:bg-gray-800/40 transition-colors">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-gray-500 bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800">{log.time}</span>
                    <span className="text-sm font-bold text-gray-200">{log.system}</span>
                </div>
                <span className={`text-xs uppercase tracking-wider \${statusClass}`}>{log.status}</span>
            </div>
            <div className="flex items-start gap-2">
                <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider">{log.action}:</span>
                <p className={`text-sm \${log.status === 'Failed' ? 'text-rose-300' : 'text-gray-400'}`}>{log.details}</p>
            </div>
        </div>
    );
};

// --- Main Component: Integrations ---
const Integrations = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockIntegrationsData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch integrations data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-full flex flex-col items-center justify-center pt-32 p-6">
                <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-indigo-400 font-medium animate-pulse">Establishing Secure Connections...</p>
            </div>
        );
    }

    const { metrics, connectedSystems, recentSyncLogs } = data;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-blue-500/10 rounded-md border border-blue-500/20">
                                <Database className="w-4 h-4 text-blue-400" />
                            </div>
                            <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Infrastructure</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Integrations & Data Sources</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Monitor enterprise data pipelines, sync status with legacy systems, and API health.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                            <ArrowRightLeft className="w-4 h-4" /> Sync All Systems
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: 3 Summary Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MetricCard
                        title="Total Integrations"
                        value={metrics.totalIntegrations}
                        subtitle={<span className="text-gray-400">Supported endpoints</span>}
                        icon={Database}
                        colorClass="bg-blue-500 text-blue-400"
                        borderClass="border-blue-900/50"
                    />
                    <MetricCard
                        title="Active Syncs"
                        value={metrics.activeSyncs}
                        subtitle={<span className="text-indigo-400">{metrics.dataVolume} records processed today</span>}
                        icon={RefreshCw}
                        colorClass="bg-indigo-500 text-indigo-400"
                        borderClass="border-indigo-900/50"
                    />
                    <MetricCard
                        title="Failed Connections"
                        value={metrics.failedConnections}
                        subtitle={<span className="text-rose-400">Requires immediate attention</span>}
                        icon={AlertOctagon}
                        colorClass="bg-rose-500 text-rose-400"
                        borderClass="border-rose-900/50"
                    />
                </div>

                {/* Middle Section: Grid (Cards & Logs) */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Left Column (Wide): System Connection Cards */}
                    <div className="xl:col-span-2 space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Active Integrations Network
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {connectedSystems.map(system => (
                                <SystemCard key={system.id} system={system} />
                            ))}
                        </div>
                    </div>

                    {/* Right Column (Narrow): Integration Logs */}
                    <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col h-full max-h-[800px]">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-base font-bold text-white flex items-center gap-2">
                                <Activity className="w-4 h-4 text-gray-500" />
                                Integration Logs & Alerts
                            </h2>
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {recentSyncLogs.map(log => (
                                <LogRow key={log.id} log={log} />
                            ))}
                        </div>
                        <div className="p-3 border-t border-gray-800 text-center bg-gray-900/30">
                            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View All Logs →</button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Integrations;
