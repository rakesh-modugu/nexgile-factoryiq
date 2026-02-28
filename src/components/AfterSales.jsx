import React, { useState, useEffect } from 'react';
import {
    Wrench,
    RotateCcw,
    ShieldCheck,
    PackageMinus,
    CheckCircle2,
    AlertTriangle,
    Clock,
    ArrowRight,
    Filter,
    Search,
    Activity,
    User,
    Settings
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockAfterSalesData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                metrics: {
                    openRmas: 24,
                    rmaTrend: "+3 this week",
                    activeRepairs: 18,
                    repairTrend: "4 awaiting parts",
                    pendingClaims: 7,
                    claimsApprovalRate: "92%",
                    sparePartsAlerts: 4
                },
                rmaRequests: [
                    { rma_number: "RMA-9021", customer: "Tech Solutions Inc", reason: "Defective Display", status: "Pending Inspection", date: "2 hrs ago" },
                    { rma_number: "RMA-9022", customer: "Global Logistics", reason: "Battery Failure", status: "Approved", date: "5 hrs ago" },
                    { rma_number: "RMA-9023", customer: "Metro Networks", reason: "Wrong Item Shipped", status: "Rejected", date: "1 day ago" },
                    { rma_number: "RMA-9024", customer: "Alpha Industries", reason: "Power Supply Issue", status: "Pending Inspection", date: "2 days ago" },
                    { rma_number: "RMA-9025", customer: "Omega Systems", reason: "Overheating", status: "Approved", date: "3 days ago" }
                ],
                activeRepairs: [
                    { case_id: "REP-401", product: "Industrial Router V3", stage: "Diagnostics", progress: 25, eta: "Oct 18", technician: "Alex M." },
                    { case_id: "REP-402", product: "Smart Sensor Hub", stage: "Repair in Progress", progress: 60, eta: "Oct 15", technician: "Sarah K." },
                    { case_id: "REP-403", product: "Motor Controller PCB", stage: "QA Testing", progress: 90, eta: "Oct 13", technician: "David B." },
                    { case_id: "REP-404", product: "Display Panel TFT", stage: "Awaiting Parts", progress: 40, eta: "Oct 22", technician: "Alex M." }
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

// --- Child Component: Repair Progress Card ---
const RepairProgressCard = ({ repair }) => {
    let statusColor = "bg-indigo-500";
    if (repair.stage === "QA Testing") statusColor = "bg-emerald-500";
    else if (repair.stage === "Awaiting Parts") statusColor = "bg-amber-500";
    else if (repair.stage === "Diagnostics") statusColor = "bg-blue-500";

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:bg-gray-800/50 transition-colors">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h4 className="text-sm font-bold text-gray-200">{repair.case_id}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{repair.product}</p>
                </div>
                <div className="text-right">
                    <span className="text-xs font-medium text-gray-400 block mb-0.5">ETA: {repair.eta}</span>
                    <span className="text-[10px] text-gray-500 flex items-center justify-end gap-1">
                        <User className="w-3 h-3" /> {repair.technician}
                    </span>
                </div>
            </div>

            <div className="mb-1.5 flex justify-between items-center text-xs">
                <span className={`font-semibold \${statusColor.replace('bg-', 'text-')}`}>{repair.stage}</span>
                <span className="text-gray-400">{repair.progress}%</span>
            </div>

            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                    className={`h-full \${statusColor} rounded-full transition-all duration-500`}
                    style={{ width: `${repair.progress}%` }}
                ></div>
            </div>
        </div>
    );
};

// --- Child Component: RMA Request Row ---
const RMARequestRow = ({ rma }) => {
    let statusStyle = "bg-gray-800 text-gray-400 border-gray-700/50";
    let StatusIcon = Clock;

    if (rma.status === "Approved") {
        statusStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        StatusIcon = CheckCircle2;
    } else if (rma.status === "Pending Inspection") {
        statusStyle = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        StatusIcon = Clock;
    } else if (rma.status === "Rejected") {
        statusStyle = "bg-rose-500/10 text-rose-400 border-rose-500/20";
        StatusIcon = AlertTriangle;
    }

    return (
        <div className="flex items-center justify-between p-4 border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors group">
            <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-gray-200">{rma.rma_number}</span>
                    <div className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border \${statusStyle}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {rma.status}
                    </div>
                </div>
                <div className="text-xs text-gray-400 truncate">
                    <span className="text-gray-300 font-medium">{rma.customer}</span> • {rma.reason}
                </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
                <span className="text-xs text-gray-500">{rma.date}</span>
                <button className="p-1.5 text-gray-500 hover:text-indigo-400 bg-gray-900 hover:bg-gray-800 rounded transition-colors border border-gray-800 opacity-0 group-hover:opacity-100">
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

// --- Main Component: AfterSales ---
const AfterSales = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockAfterSalesData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch after-sales data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Loading Support Hub...</p>
            </div>
        );
    }

    const { metrics, rmaRequests, activeRepairs } = data;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-sky-500/10 rounded-md border border-sky-500/20">
                                <Activity className="w-4 h-4 text-sky-400" />
                            </div>
                            <span className="text-sky-400 font-semibold text-sm uppercase tracking-wider">Service & Support</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">After-Sales Hub</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Manage RMA requests, track active product repairs, and monitor global warranty claims.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                            <RotateCcw className="w-4 h-4" /> New RMA
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: 4 Summary Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                        title="Open RMAs"
                        value={metrics.openRmas}
                        subtitle={<span className="text-sky-400">{metrics.rmaTrend}</span>}
                        icon={RotateCcw}
                        colorClass="bg-sky-500 text-sky-400"
                        borderClass="border-sky-900/50"
                    />
                    <MetricCard
                        title="Active Repairs"
                        value={metrics.activeRepairs}
                        subtitle={<span className="text-amber-400">{metrics.repairTrend}</span>}
                        icon={Wrench}
                        colorClass="bg-indigo-500 text-indigo-400"
                        borderClass="border-indigo-900/50"
                    />
                    <MetricCard
                        title="Pending Warranty"
                        value={metrics.pendingClaims}
                        subtitle={<span className="text-emerald-400">{metrics.claimsApprovalRate} Approval Rate</span>}
                        icon={ShieldCheck}
                        colorClass="bg-emerald-500 text-emerald-400"
                        borderClass="border-emerald-900/50"
                    />
                    <MetricCard
                        title="Parts Alerts"
                        value={metrics.sparePartsAlerts}
                        subtitle={<span className="text-rose-400 font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Reorder Needed</span>}
                        icon={PackageMinus}
                        colorClass="bg-rose-500 text-rose-400"
                        borderClass="border-rose-900/50"
                    />
                </div>

                {/* Middle Section: Grid (Repairs and RMAs) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Left Column: Active Repair Cases */}
                    <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col h-full">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Active Repair Cases
                                <span className="bg-indigo-500/20 text-indigo-400 text-xs py-0.5 px-2 rounded-full border border-indigo-500/20">{activeRepairs.length} Cases</span>
                            </h2>
                            <div className="flex gap-2">
                                <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                    <Filter className="w-4 h-4" />
                                </button>
                                <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                    <Search className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="p-5 flex-1 overflow-y-auto space-y-4">
                            {activeRepairs.map((repair) => (
                                <RepairProgressCard key={repair.case_id} repair={repair} />
                            ))}
                        </div>
                        <div className="p-4 border-t border-gray-800 text-center">
                            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View All Repairs →</button>
                        </div>
                    </div>

                    {/* Right Column: Incoming RMA Requests */}
                    <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col h-full">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Incoming RMA Requests
                                <span className="bg-sky-500/20 text-sky-400 text-xs py-0.5 px-2 rounded-full border border-sky-500/20">Needs Action</span>
                            </h2>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            {rmaRequests.map((rma) => (
                                <RMARequestRow key={rma.rma_number} rma={rma} />
                            ))}
                        </div>
                        <div className="p-4 border-t border-gray-800 text-center">
                            <button className="text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors">Manage All RMAs →</button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default AfterSales;
