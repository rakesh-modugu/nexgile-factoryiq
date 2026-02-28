import React, { useState, useEffect } from 'react';
import {
    FileText,
    MessageSquare,
    BookOpen,
    FileCode,
    File as FileIcon,
    CheckCircle2,
    Clock,
    Edit3,
    Eye,
    Download,
    Hash,
    Users,
    ExternalLink,
    FolderTree,
    Search,
    Filter
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockCollaborationData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                metrics: {
                    pendingApprovals: 8,
                    approvalsTrend: "3 urgent",
                    activeDiscussions: 12,
                    discussionsTrend: "Across 4 teams",
                    newKbArticles: 5,
                    kbTrend: "Added this week"
                },
                documents: [
                    { id: "DOC-001", name: "EV_Motor_CAD_v2.step", type: "cad", version: "v2.1", author: "Dr. Chen", status: "Approved", last_updated: "2 hrs ago", size: "45 MB" },
                    { id: "DOC-002", name: "Assembly_SOP_Line1.pdf", type: "pdf", version: "v4.0", author: "Sarah K.", status: "In Review", last_updated: "5 hrs ago", size: "2.4 MB" },
                    { id: "DOC-003", name: "Chassis_Specs_Draft.dwg", type: "cad", version: "v0.9", author: "Mike R.", status: "Draft", last_updated: "1 day ago", size: "18 MB" },
                    { id: "DOC-004", name: "Q3_Safety_Guidelines.pdf", type: "pdf", version: "v1.0", author: "Safety Team", status: "Approved", last_updated: "2 days ago", size: "1.1 MB" },
                    { id: "DOC-005", name: "Wiring_Harness_Layout.step", type: "cad", version: "v1.5", author: "Dr. Chen", status: "In Review", last_updated: "3 days ago", size: "32 MB" }
                ],
                recentThreads: [
                    { id: "THR-1", topic: "#npi-ev-motor", unread_messages: 14, participants_count: 8, last_active: "10 mins ago" },
                    { id: "THR-2", topic: "#quality-alerts", unread_messages: 3, participants_count: 12, last_active: "1 hr ago" },
                    { id: "THR-3", topic: "#line2-maintenance", unread_messages: 0, participants_count: 5, last_active: "4 hrs ago" },
                    { id: "THR-4", topic: "#supply-chain-delays", unread_messages: 7, participants_count: 15, last_active: "Yesterday" }
                ],
                knowledgeBase: [
                    { id: "KB-101", title: "Resolving Axis Calibration Errors", category: "Troubleshooting", views: 245 },
                    { id: "KB-102", title: "New Employee Onboarding: Safety", category: "Training", views: 1890 },
                    { id: "KB-103", title: "Handling Lithium Battery Fires", category: "Emergency", views: 432 },
                    { id: "KB-104", title: "Updating CNC Tool Paths", category: "Processes", views: 156 }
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

// --- Child Component: Document Row ---
const DocumentRow = ({ doc }) => {
    let statusStyle = "bg-gray-800 text-gray-400 border-gray-700/50";
    let StatusIcon = Edit3;

    if (doc.status === "Approved") {
        statusStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        StatusIcon = CheckCircle2;
    } else if (doc.status === "In Review") {
        statusStyle = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        StatusIcon = Clock;
    }

    const isCad = doc.type === 'cad';

    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between p-4 border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors group">
            <div className="flex items-start gap-4 flex-1 min-w-0 pr-4">
                <div className={`p-2.5 rounded-lg flex-shrink-0 \${isCad ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                    {isCad ? <FileCode className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2 mb-1 cursor-pointer">
                        <span className="text-sm font-bold text-gray-200 group-hover:text-indigo-300 transition-colors truncate">{doc.name}</span>
                        <span className="text-xs font-mono font-medium text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">{doc.version}</span>
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                        <span>{doc.author}</span>
                        <span>•</span>
                        <span>{doc.last_updated}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                        <span className="md:hidden">
                            <span className="ml-2">— {doc.status}</span>
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 mt-3 md:mt-0 flex-shrink-0">
                <div className={`hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border \${statusStyle}`}>
                    <StatusIcon className="w-3 h-3 mr-1.5" />
                    {doc.status}
                </div>

                <div className="flex gap-2">
                    {isCad ? (
                        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-lg text-xs font-medium border border-indigo-500/20 transition-colors">
                            <Eye className="w-3.5 h-3.5" /> View 3D
                        </button>
                    ) : (
                        <button className="p-1.5 text-gray-400 hover:text-white bg-gray-900 hover:bg-gray-800 rounded transition-colors border border-gray-800">
                            <Eye className="w-4 h-4" />
                        </button>
                    )}
                    <button className="p-1.5 text-gray-400 hover:text-white bg-gray-900 hover:bg-gray-800 rounded transition-colors border border-gray-800">
                        <Download className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Main Component: Collaboration ---
const Collaboration = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockCollaborationData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch collaboration data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Loading Workspace...</p>
            </div>
        );
    }

    const { metrics, documents, recentThreads, knowledgeBase } = data;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-fuchsia-500/10 rounded-md border border-fuchsia-500/20">
                                <FolderTree className="w-4 h-4 text-fuchsia-400" />
                            </div>
                            <span className="text-fuchsia-400 font-semibold text-sm uppercase tracking-wider">Workspace</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Collaboration & Docs</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Central digital repository for SOPs, 3D CAD models, team discussions, and operational knowledge.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-lg text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Upload Document
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: 3 Summary Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MetricCard
                        title="Pending Approvals"
                        value={metrics.pendingApprovals}
                        subtitle={<span className="text-amber-400">{metrics.approvalsTrend}</span>}
                        icon={FileText}
                        colorClass="bg-amber-500 text-amber-400"
                        borderClass="border-amber-900/50"
                    />
                    <MetricCard
                        title="Active Discussions"
                        value={metrics.activeDiscussions}
                        subtitle={<span className="text-indigo-400">{metrics.discussionsTrend}</span>}
                        icon={MessageSquare}
                        colorClass="bg-indigo-500 text-indigo-400"
                        borderClass="border-indigo-900/50"
                    />
                    <MetricCard
                        title="New KB Articles"
                        value={metrics.newKbArticles}
                        subtitle={<span className="text-emerald-400">{metrics.kbTrend}</span>}
                        icon={BookOpen}
                        colorClass="bg-emerald-500 text-emerald-400"
                        borderClass="border-emerald-900/50"
                    />
                </div>

                {/* Middle Section: Grid (Documents and Comms/KB) */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Left Column (Wide): Document Control */}
                    <div className="xl:col-span-2 bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col h-full">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Document Control & Versioning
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

                        <div className="flex-1 overflow-y-auto">
                            {documents.map((doc) => (
                                <DocumentRow key={doc.id} doc={doc} />
                            ))}
                        </div>
                        <div className="p-4 border-t border-gray-800 text-center">
                            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">Browse Document Repository →</button>
                        </div>
                    </div>

                    {/* Right Column (Narrow): Comms & KB */}
                    <div className="space-y-6 flex flex-col h-full">

                        {/* Recent Communications */}
                        <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col flex-1">
                            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                                <h2 className="text-base font-bold text-white flex items-center gap-2">
                                    Recent Communications
                                </h2>
                                <MessageSquare className="w-4 h-4 text-gray-500" />
                            </div>
                            <div className="p-2 flex-1 overflow-y-auto">
                                {recentThreads.map((thread) => (
                                    <div key={thread.id} className="p-3 hover:bg-gray-800/50 rounded-lg transition-colors cursor-pointer group">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-sm font-bold text-gray-200 group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                                                <Hash className="w-3.5 h-3.5 text-gray-500" />
                                                {thread.topic}
                                            </h4>
                                            {thread.unread_messages > 0 && (
                                                <span className="bg-indigo-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                                    {thread.unread_messages} new
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex justify-between items-center text-xs text-gray-500">
                                            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {thread.participants_count}</span>
                                            <span>{thread.last_active}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* KB Quick Links */}
                        <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col flex-1">
                            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                                <h2 className="text-base font-bold text-white flex items-center gap-2">
                                    Knowledge Base
                                </h2>
                                <BookOpen className="w-4 h-4 text-gray-500" />
                            </div>
                            <div className="p-2 flex-1 overflow-y-auto">
                                {knowledgeBase.map((kb) => (
                                    <div key={kb.id} className="p-3 hover:bg-gray-800/50 rounded-lg transition-colors cursor-pointer group flex items-start gap-3">
                                        <div className="mt-0.5 p-1.5 bg-gray-900 rounded border border-gray-800 text-gray-400 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-colors">
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{kb.title}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[10px] uppercase font-bold text-gray-500">{kb.category}</span>
                                                <span className="text-[10px] text-gray-500">• {kb.views} views</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Collaboration;
