import React, { useState, useEffect } from 'react';
import {
    ShieldAlert,
    FileCheck,
    AlertTriangle,
    Activity,
    Search,
    Filter,
    MoreHorizontal,
    ArrowUpRight,
    TrendingDown,
    Thermometer,
    ShieldHalf,
    FileSearch,
    CheckCircle2, ShieldCheck
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockQualityData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                spcMetrics: {
                    overallYield: 98.2,
                    yieldTrend: "+0.4%",
                    defectsThisWeek: 142,
                    defectsTrend: "-12%",
                    openAudits: 2,
                    pendingCAPAs: 8
                },
                certifications: [
                    { id: "cert-1", name: "ISO 9001:2015", type: "Quality Management", status: "Active", expiry_date: "2027-11-15", issuer: "TÜV SÜD" },
                    { id: "cert-2", name: "IATF 16949:2016", type: "Automotive Quality", status: "Active", expiry_date: "2026-08-22", issuer: "BSI Group" },
                    { id: "cert-3", name: "ISO 14001:2015", type: "Environmental", status: "Expiring Soon", expiry_date: "2026-04-10", issuer: "SGS" },
                    { id: "cert-4", name: "ISO 45001:2018", type: "Occupational Health", status: "Active", expiry_date: "2028-01-30", issuer: "Intertek" }
                ],
                activeNCRs: [
                    { id: "NCR-2026-088", title: "Rotor Dimension Deviation", type: "Process", severity: "High", status: "Investigating", reportedAt: "2 hours ago", line: "Line 2 - Machining" },
                    { id: "NCR-2026-087", title: "Supplier IC Batch Defect", type: "Material", severity: "Critical", status: "Open", reportedAt: "5 hours ago", line: "Inbound IQC" },
                    { id: "NCR-2026-086", title: "Minor Paint Scratch", type: "Cosmetic", severity: "Low", status: "Open", reportedAt: "1 day ago", line: "Line 4 - Finishing" },
                    { id: "NCR-2026-085", title: "Torque Wrench Out of Spec", type: "Equipment", severity: "Medium", status: "Investigating", reportedAt: "2 days ago", line: "Line 1 - Assembly" },
                    { id: "NCR-2026-084", title: "Packaging Missing Inserts", type: "Process", severity: "Medium", status: "Resolved", reportedAt: "3 days ago", line: "Line 5 - Packing" }
                ],
                capaWorkflows: [
                    { id: "CAPA-442", name: "Revise Paint Curing Time", phase: "Effectiveness Review", progress: 85 },
                    { id: "CAPA-443", name: "Supplier IC Containment", phase: "Root Cause Analysis", progress: 30 },
                    { id: "CAPA-444", name: "Update Torque Tool Calibration", phase: "Action Plan", progress: 50 },
                    { id: "CAPA-445", name: "Operator Refresher Training", phase: "Implementation", progress: 70 }
                ]
            });
        }, 600); // Simulate network latency
    });
};

// --- Child Component: Summary Card ---
const SummaryCard = ({ title, value, subtitle, icon: Icon, colorClass, borderClass }) => (
    <div className={`bg-gray-900 border \${borderClass} rounded-xl p-5 flex flex-col relative overflow-hidden shadow-lg`}>
        <div className="flex justify-between items-start mb-2 z-10">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
            <div className={`p-2 rounded-lg \${colorClass} bg-opacity-10`}>
                <Icon className={`w-5 h-5 \${colorClass.replace('bg-', 'text-')}`} />
            </div>
        </div>
        <div className="z-10">
            <span className="text-3xl font-extrabold text-white font-mono">{value}</span>
        </div>
        <div className="mt-1 z-10">
            <span className="text-xs font-medium text-gray-400">{subtitle}</span>
        </div>
        {/* Subtle Background Glow */}
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-10 \${colorClass}`}></div>
    </div>
);

// --- Child Component: NCR Table Row ---
const NCRRow = ({ ncr }) => {
    // Severity Styling
    let sevStyle = "bg-gray-800 text-gray-400";
    if (ncr.severity === "Critical") sevStyle = "bg-rose-500/10 text-rose-400 border border-rose-500/20";
    else if (ncr.severity === "High") sevStyle = "bg-orange-500/10 text-orange-400 border border-orange-500/20";
    else if (ncr.severity === "Medium") sevStyle = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
    else if (ncr.severity === "Low") sevStyle = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";

    // Status Styling
    let statusStyle = "text-gray-400";
    let StatusIcon = ShieldHalf;
    if (ncr.status === "Open") { statusStyle = "text-rose-400"; StatusIcon = AlertTriangle; }
    else if (ncr.status === "Investigating") { statusStyle = "text-indigo-400"; StatusIcon = FileSearch; }
    else if (ncr.status === "Resolved") { statusStyle = "text-emerald-400"; StatusIcon = CheckCircle2; }

    return (
        <tr className="border-b border-gray-800/60 hover:bg-gray-800/30 transition-colors group">
            <td className="py-3 px-4 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">{ncr.id}</span>
                    <span className="text-xs text-gray-500">{ncr.reportedAt}</span>
                </div>
            </td>
            <td className="py-3 px-4">
                <span className="text-sm text-gray-300 block truncate max-w-[200px]">{ncr.title}</span>
            </td>
            <td className="py-3 px-4 whitespace-nowrap">
                <span className="text-xs text-gray-400">{ncr.type}</span>
            </td>
            <td className="py-3 px-4 whitespace-nowrap">
                <span className="text-xs text-gray-400">{ncr.line}</span>
            </td>
            <td className="py-3 px-4 whitespace-nowrap">
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide \${sevStyle}`}>
                    {ncr.severity}
                </span>
            </td>
            <td className="py-3 px-4 whitespace-nowrap">
                <div className={`flex items-center text-sm font-medium \${statusStyle}`}>
                    <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
                    {ncr.status}
                </div>
            </td>
            <td className="py-3 px-4 whitespace-nowrap text-right">
                <button className="text-gray-500 hover:text-indigo-400 transition-colors p-1">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </td>
        </tr>
    );
};

// --- Child Component: Certification Card ---
const CertCard = ({ cert }) => {
    const isExpiring = cert.status === "Expiring Soon";
    return (
        <div className={`p-4 rounded-lg border \${isExpiring ? 'border-amber-500/30 bg-amber-500/5' : 'border-gray-800 bg-gray-900'} flex items-center justify-between`}>
            <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg \${isExpiring ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-800 text-gray-400'}`}>
                    <FileCheck className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-200">{cert.name}</h4>
                    <p className="text-xs text-gray-500">{cert.type} • {cert.issuer}</p>
                </div>
            </div>
            <div className="text-right">
                <div className={`text-xs font-semibold \${isExpiring ? 'text-amber-400' : 'text-emerald-400'} mb-1`}>
                    {cert.status}
                </div>
                <div className="text-xs text-gray-400 font-mono">Exp: {cert.expiry_date}</div>
            </div>
        </div>
    );
};


// --- Main Component: QualityManagement ---
const QualityManagement = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockQualityData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch quality data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Loading Quality Metrics...</p>
            </div>
        );
    }

    const { spcMetrics, activeNCRs, certifications, capaWorkflows } = data;
    const openNcrCount = activeNCRs.filter(ncr => ncr.status === "Open" || ncr.status === "Investigating").length;
    const criticalNcrCount = activeNCRs.filter(ncr => ncr.severity === "Critical").length;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-rose-500/10 rounded-md border border-rose-500/20">
                                <ShieldAlert className="w-4 h-4 text-rose-400" />
                            </div>
                            <span className="text-rose-400 font-semibold text-sm uppercase tracking-wider">Quality Assurance</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Quality Management</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Track Non-Conformances (NCR), Corrective Actions (CAPA), SPC Metrics, and global manufacturing certifications.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-gray-900 border border-gray-700 hover:border-gray-500 rounded-lg text-sm font-medium text-white transition-colors flex items-center gap-2">
                            <FileCheck className="w-4 h-4" /> Reports
                        </button>
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20">
                            Raise NCR
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: 4 Summary Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <SummaryCard
                        title="Overall Yield"
                        value={`${spcMetrics.overallYield}%`}
                        subtitle={<span className="text-emerald-400 flex items-center gap-1"><ArrowUpRight className="w-3 h-3" /> {spcMetrics.yieldTrend} vs last week</span>}
                        icon={Activity}
                        colorClass="bg-emerald-500 text-emerald-400"
                        borderClass="border-emerald-900/50"
                    />
                    <SummaryCard
                        title="Open / Active NCRs"
                        value={openNcrCount}
                        subtitle={criticalNcrCount > 0 ? <span className="text-rose-400 font-bold">{criticalNcrCount} Critical Issues</span> : "No critical issues"}
                        icon={AlertTriangle}
                        colorClass="bg-rose-500 text-rose-400"
                        borderClass="border-rose-900/50"
                    />
                    <SummaryCard
                        title="Pending CAPAs"
                        value={spcMetrics.pendingCAPAs}
                        subtitle="3 require management review"
                        icon={ShieldAlert}
                        colorClass="bg-amber-500 text-amber-400"
                        borderClass="border-amber-900/50"
                    />
                    <SummaryCard
                        title="Total Defects (7d)"
                        value={spcMetrics.defectsThisWeek}
                        subtitle={<span className="text-emerald-400 flex items-center gap-1"><TrendingDown className="w-3 h-3" /> {spcMetrics.defectsTrend} vs last week</span>}
                        icon={Thermometer}
                        colorClass="bg-indigo-500 text-indigo-400"
                        borderClass="border-indigo-900/50"
                    />
                </div>

                {/* Middle Section: Grid (NCRs and Certifications) */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Left Column: Recent NCRs (Takes up 2/3 width on large screens) */}
                    <div className="xl:col-span-2 bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Recent Non-Conformances (NCR)
                                <span className="bg-rose-500/20 text-rose-400 text-xs py-0.5 px-2 rounded-full border border-rose-500/20">{openNcrCount} Open</span>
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

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-900/50">
                                    <tr>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">ID / Date</th>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">Issue Description</th>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">Type</th>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">Location</th>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">Severity</th>
                                        <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-800">Status</th>
                                        <th className="py-3 px-4 border-b border-gray-800"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activeNCRs.map(ncr => (
                                        <NCRRow key={ncr.id} ncr={ncr} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-4 border-t border-gray-800 text-center">
                            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View All NCRs →</button>
                        </div>
                    </div>

                    {/* Right Column: Stacked Cards (Certifications and CAPAs) */}
                    <div className="space-y-6">

                        {/* Compliance & Certifications Card */}
                        <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl p-5">
                            <h2 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                                <span>Compliance & Certs</span>
                                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                </div>
                            </h2>
                            <div className="space-y-3">
                                {certifications.map(cert => (
                                    <CertCard key={cert.id} cert={cert} />
                                ))}
                            </div>
                            <button className="w-full mt-4 py-2 border border-gray-700 hover:bg-gray-800 rounded-lg text-sm font-medium text-gray-300 transition-colors">
                                Manage Certificates
                            </button>
                        </div>

                        {/* Minor widget: Active CAPAs Overview */}
                        <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl p-5">
                            <h2 className="text-lg font-bold text-white mb-4">Active CAPA Workflows</h2>
                            <div className="space-y-4">
                                {capaWorkflows.slice(0, 3).map(capa => (
                                    <div key={capa.id}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="font-semibold text-gray-300 truncate max-w-[150px]">{capa.id}: {capa.name}</span>
                                            <span className="text-indigo-400 font-mono">{capa.progress}%</span>
                                        </div>
                                        <div className="flex justify-between text-[10px] text-gray-500 mb-1.5 uppercase tracking-wide">
                                            <span>{capa.phase}</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${capa.progress}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-2 text-center">
                                    <button className="text-xs font-semibold text-gray-400 hover:text-white transition-colors">View All {spcMetrics.pendingCAPAs} CAPAs</button>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default QualityManagement;
