import React, { useState, useEffect } from 'react';
import {
    BarChart,
    TrendingUp,
    Activity,
    Target,
    AlertTriangle,
    Lightbulb,
    FileText,
    Download,
    Calendar,
    Filter,
    MoreVertical,
    Zap
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockAnalyticsData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                executiveKPIs: [
                    { id: "kpi-1", title: "On-Time Delivery", value: "94%", trend: "+1.2%", status: "good" },
                    { id: "kpi-2", title: "Capacity Utilization", value: "88%", trend: "+3.5%", status: "good" },
                    { id: "kpi-3", title: "Overall Quality Yield", value: "97.2%", trend: "-0.4%", status: "warning" },
                    { id: "kpi-4", title: "Supply Chain Risk Index", value: "Medium", trend: "Increasing", status: "danger" }
                ],
                capacityData: [
                    { facility: "Chennai Plant - Gen3 Motor Line", utilization: 92, target: 85, color: "bg-indigo-500" },
                    { facility: "Hyderabad Plant - Battery Assembly", utilization: 78, target: 80, color: "bg-amber-500" },
                    { facility: "Pune Plant - EV Chassis Welding", utilization: 85, target: 85, color: "bg-emerald-500" },
                    { facility: "Bangalore R&D - Prototype Lab", utilization: 65, target: 70, color: "bg-sky-500" },
                    { facility: "Global Outbound Logistics", utilization: 96, target: 90, color: "bg-rose-500" }
                ],
                predictiveInsights: [
                    { id: "ai-1", type: "risk", message: "Delivery Risk: PO-1042 likely delayed by 3-5 days due to ongoing port congestion in Shanghai.", confidence: 88, source: "Logistics ML Model" },
                    { id: "ai-2", type: "warning", message: "Supply Disruption: Aluminum shortage predicted mid-next month. Recommend increasing safety stock by 15%.", confidence: 92, source: "Commodity Pricing AI" },
                    { id: "ai-3", type: "opportunity", message: "Yield Optimization: Adjusting reflow oven temp profile #3 by +2°C may reduce micro-solder defects by 4%.", confidence: 76, source: "Quality Vision System" },
                    { id: "ai-4", type: "risk", message: "Maintenance Alert: Spindle vibration on CNC-04 exceeds predictive failure threshold. Schedule downtime.", confidence: 95, source: "IoT Sensor Network" }
                ],
                savedReports: [
                    { id: "rep-1", name: "Q3 Quality Metrics Overview", type: "PDF", author: "System Auto-Gen", date: "Today, 08:00 AM", size: "4.2 MB" },
                    { id: "rep-2", name: "Weekly Shift Performance (Line 1-4)", type: "CSV", author: "Sarah K.", date: "Yesterday", size: "156 KB" },
                    { id: "rep-3", name: "Supplier Defect Pareto Chart", type: "PDF", author: "Mike R.", date: "Oct 10, 2026", size: "1.8 MB" },
                    { id: "rep-4", name: "NPI Phase Gate Approval - EV Motor", type: "DOCX", author: "Dr. Chen", date: "Oct 05, 2026", size: "3.5 MB" }
                ]
            });
        }, 600);
    });
};

// --- Child Component: KPI Card ---
const KPICard = ({ kpi, icon: Icon }) => {
    let colorClass = "bg-emerald-500 text-emerald-400 border-emerald-900/50";
    let IconComponent = TrendingUp;

    if (kpi.status === "warning") {
        colorClass = "bg-amber-500 text-amber-400 border-amber-900/50";
        IconComponent = Activity;
    } else if (kpi.status === "danger") {
        colorClass = "bg-rose-500 text-rose-400 border-rose-900/50";
        IconComponent = AlertTriangle;
    }

    return (
        <div className={`bg-gray-900 border \${colorClass.split(' ')[2]} rounded-xl p-5 flex flex-col relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300`}>
            <div className="flex justify-between items-start mb-2 z-10">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{kpi.title}</h3>
                <div className={`p-2 rounded-lg \${colorClass.split(' ')[0]} bg-opacity-10`}>
                    <Icon className={`w-5 h-5 \${colorClass.split(' ')[1]}`} />
                </div>
            </div>
            <div className="z-10 mt-1 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-white font-mono">{kpi.value}</span>
                <span className={`text-sm font-semibold flex items-center gap-1 \${colorClass.split(' ')[1]}`}>
                    <IconComponent className="w-3.5 h-3.5" />
                    {kpi.trend}
                </span>
            </div>
            <div className={`absolute -right-6 -bottom-6 w-32 h-32 rounded-full blur-3xl opacity-10 \${colorClass.split(' ')[0]}`}></div>
        </div>
    );
};

// --- Child Component: AI Insight Card ---
const InsightCard = ({ insight }) => {
    let icon = <Lightbulb className="w-4 h-4 text-sky-400" />;
    let badgeClass = "bg-sky-500/10 text-sky-400 border border-sky-500/20";
    let titleClass = "text-sky-300";

    if (insight.type === "risk") {
        icon = <AlertTriangle className="w-4 h-4 text-rose-400" />;
        badgeClass = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
        titleClass = "text-rose-300";
    } else if (insight.type === "warning") {
        icon = <AlertTriangle className="w-4 h-4 text-amber-400" />;
        badgeClass = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
        titleClass = "text-amber-300";
    } else if (insight.type === "opportunity") {
        icon = <Zap className="w-4 h-4 text-emerald-400" />;
        badgeClass = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
        titleClass = "text-emerald-300";
    }

    return (
        <div className="p-4 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800/60 transition-colors">
            <div className="flex items-start gap-3">
                <div className={`mt-0.5 p-1.5 rounded-lg flex-shrink-0 \${badgeClass.replace('border', '').replace('text-', 'bg-').replace('/10', '/20')}`}>
                    {icon}
                </div>
                <div>
                    <h4 className={`text-sm font-semibold mb-1 \${titleClass}`}>{insight.message}</h4>
                    <div className="flex items-center gap-3 mt-2 text-[10px] uppercase font-bold tracking-wider text-gray-500">
                        <span>Model Confidence: {insight.confidence}%</span>
                        <span>•</span>
                        <span>Source: {insight.source}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main Component: AnalyticsReporting ---
const AnalyticsReporting = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockAnalyticsData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch analytics data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Aggregating Global Analytics...</p>
            </div>
        );
    }

    const { executiveKPIs, capacityData, predictiveInsights, savedReports } = data;

    // Define icons for KPIs manually based on index since JSON doesn't store components easily
    const kpiIcons = [Target, BarChart, Activity, AlertTriangle];

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-emerald-500/10 rounded-md border border-emerald-500/20">
                                <BarChart className="w-4 h-4 text-emerald-400" />
                            </div>
                            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Executive Dashboard</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Analytics & Insights</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            High-level KPI tracking, AI predictive alerts, and self-service reporting capabilities.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-gray-900 border border-gray-700 hover:border-gray-500 rounded-lg text-sm font-medium text-white transition-colors flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> Date Range
                        </button>
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                            <Download className="w-4 h-4" /> Export View
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: Executive KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {executiveKPIs.map((kpi, index) => (
                        <KPICard key={kpi.id} kpi={kpi} icon={kpiIcons[index]} />
                    ))}
                </div>

                {/* Middle Section: Grid (Simulated Charts & AI Insights) */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Left Column (Wide): Simulated Bar Chart */}
                    <div className="xl:col-span-2 bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col p-5">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Program Health & Capacity Utilization
                            </h2>
                            <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex-1 flex flex-col justify-center space-y-6">
                            {capacityData.map((item, idx) => (
                                <div key={idx} className="relative">
                                    <div className="flex justify-between items-end mb-1.5">
                                        <span className="text-sm font-semibold text-gray-300">{item.facility}</span>
                                        <span className="text-xs font-mono font-medium text-gray-400">{item.utilization}% <span className="text-gray-600">(Target: {item.target}%)</span></span>
                                    </div>
                                    <div className="w-full h-3 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                                        <div
                                            className={`h-full \${item.color} rounded-full transition-all duration-1000 ease-out`}
                                            style={{ width: `${item.utilization}%` }}
                                        ></div>
                                    </div>
                                    {/* Simulated Target Marker */}
                                    <div
                                        className="absolute bottom-0 w-0.5 h-4 bg-gray-400 top-7 z-10"
                                        style={{ left: `${item.target}%` }}
                                        title={`Target: ${item.target}%`}
                                    ></div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex items-center justify-center gap-6 pt-4 border-t border-gray-800">
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                <div className="w-3 h-3 rounded bg-gray-400"></div> Target Marker
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                <div className="w-3 h-3 rounded bg-indigo-500"></div> Actual Utilization
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Narrow): Predictive Insights */}
                    <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col h-full">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-base font-bold text-white flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                                Predictive Insights (AI)
                            </h2>
                        </div>
                        <div className="p-4 flex-1 overflow-y-auto space-y-3">
                            {predictiveInsights.map(insight => (
                                <InsightCard key={insight.id} insight={insight} />
                            ))}
                        </div>
                    </div>

                </div>

                {/* Bottom Row: Self-Service Reporting */}
                <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col">
                    <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            Self-Service Reporting
                        </h2>
                        <div className="flex gap-2">
                            <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-900/50">
                                <tr>
                                    <th className="py-3 px-5 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Report Name</th>
                                    <th className="py-3 px-5 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Format</th>
                                    <th className="py-3 px-5 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Author</th>
                                    <th className="py-3 px-5 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Date Generated</th>
                                    <th className="py-3 px-5 border-b border-gray-800 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {savedReports.map(report => (
                                    <tr key={report.id} className="border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors">
                                        <td className="py-4 px-5 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-gray-800 rounded-lg text-gray-400">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm font-semibold text-gray-200">{report.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-5 whitespace-nowrap">
                                            <span className="text-xs font-mono text-gray-500 bg-gray-800 px-2 py-1 rounded">{report.type}</span>
                                        </td>
                                        <td className="py-4 px-5 whitespace-nowrap text-sm text-gray-400">
                                            {report.author}
                                        </td>
                                        <td className="py-4 px-5 whitespace-nowrap">
                                            <div className="flex flex-col">
                                                <span className="text-sm text-gray-300">{report.date}</span>
                                                <span className="text-xs text-gray-500">{report.size}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-5 whitespace-nowrap text-right">
                                            <button className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-lg text-xs font-medium border border-indigo-500/20 transition-colors">
                                                <Download className="w-3.5 h-3.5" /> Download
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AnalyticsReporting;
