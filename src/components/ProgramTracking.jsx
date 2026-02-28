import React, { useState, useEffect } from 'react';
import {
    FolderKanban,
    CheckCircle2,
    AlertTriangle,
    XCircle,
    Clock,
    UserCircle,
    BarChart2,
    Calendar,
    Layers
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockPrograms = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                {
                    id: "prog-001",
                    project_name: "EV Motor Gen 3",
                    description: "Next-generation high-efficiency electric motor for compact sedans.",
                    health_status: "Green",
                    current_stage: "Production",
                    owner: "Sarah J.",
                    target_launch: "Oct 2026",
                    overall_progress: 85,
                    milestones: [
                        { name: "Design", progress: 100, status: "Completed" },
                        { name: "Prototyping", progress: 100, status: "Completed" },
                        { name: "Testing", progress: 100, status: "Completed" },
                        { name: "Mass Production", progress: 40, status: "In Progress" }
                    ]
                },
                {
                    id: "prog-002",
                    project_name: "Smart Meter Board",
                    description: "IoT enabled mainboard for residential smart meters.",
                    health_status: "Yellow",
                    current_stage: "Testing",
                    owner: "Michael C.",
                    target_launch: "Dec 2026",
                    overall_progress: 60,
                    milestones: [
                        { name: "Design", progress: 100, status: "Completed" },
                        { name: "Prototyping", progress: 100, status: "Completed" },
                        { name: "Testing", progress: 40, status: "Delayed" },
                        { name: "Mass Production", progress: 0, status: "Pending" }
                    ]
                },
                {
                    id: "prog-003",
                    project_name: "Battery Pack Shell",
                    description: "Lightweight aluminum casing for commercial EV fleets.",
                    health_status: "Red",
                    current_stage: "Prototyping",
                    owner: "David L.",
                    target_launch: "Feb 2027",
                    overall_progress: 35,
                    milestones: [
                        { name: "Design", progress: 100, status: "Completed" },
                        { name: "Prototyping", progress: 40, status: "Delayed" },
                        { name: "Testing", progress: 0, status: "Pending" },
                        { name: "Mass Production", progress: 0, status: "Pending" }
                    ]
                },
                {
                    id: "prog-004",
                    project_name: "Autonomous Sensor Array",
                    description: "LIDAR and camera housing unit for Level 4 autonomy.",
                    health_status: "Green",
                    current_stage: "NPI",
                    owner: "Elena R.",
                    target_launch: "Aug 2026",
                    overall_progress: 75,
                    milestones: [
                        { name: "Design", progress: 100, status: "Completed" },
                        { name: "Prototyping", progress: 100, status: "Completed" },
                        { name: "NPI Validation", progress: 100, status: "Completed" },
                        { name: "Mass Production", progress: 0, status: "Pending" }
                    ]
                },
                {
                    id: "prog-005",
                    project_name: "Robotic Controller V2",
                    description: "Updated control unit replacing legacy systems on Line 4.",
                    health_status: "Green",
                    current_stage: "R&D",
                    owner: "James T.",
                    target_launch: "May 2027",
                    overall_progress: 15,
                    milestones: [
                        { name: "Design", progress: 60, status: "In Progress" },
                        { name: "Prototyping", progress: 0, status: "Pending" },
                        { name: "Testing", progress: 0, status: "Pending" },
                        { name: "Deployment", progress: 0, status: "Pending" }
                    ]
                }
            ]);
        }, 600); // Simulate network delay
    });
};

// --- Child Component: ProjectCard ---
const ProjectCard = ({ project }) => {
    // Determine health badge colors and icons
    let healthColors = "bg-emerald-400/10 text-emerald-400 border-emerald-400/20";
    let HealthIcon = CheckCircle2;

    if (project.health_status === "Yellow") {
        healthColors = "bg-amber-400/10 text-amber-400 border-amber-400/20";
        HealthIcon = AlertTriangle;
    } else if (project.health_status === "Red") {
        healthColors = "bg-rose-400/10 text-rose-400 border-rose-400/20";
        HealthIcon = XCircle;
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all shadow-xl group flex flex-col h-full relative overflow-hidden">
            {/* Decorative top border based on health */}
            <div className={`absolute top-0 left-0 w-full h-1 \${
        project.health_status === 'Green' ? 'bg-emerald-500' : 
        project.health_status === 'Yellow' ? 'bg-amber-500' : 'bg-rose-500'
      }`}></div>

            <div className="flex justify-between items-start mb-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                            {project.project_name}
                        </h3>
                    </div>
                    <p className="text-sm text-gray-400 line-clamp-2 min-h-[40px]">{project.description}</p>
                </div>

                {/* Health Badge */}
                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border \${healthColors} shrink-0 ml-3`}>
                    <HealthIcon className="w-3.5 h-3.5 mr-1" />
                    {project.health_status}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-800/80">
                    <div className="flex items-center text-xs text-gray-500 font-medium mb-1">
                        <Layers className="w-3.5 h-3.5 mr-1.5" /> Stage
                    </div>
                    <div className="text-sm font-semibold text-gray-200">{project.current_stage}</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-800/80">
                    <div className="flex items-center text-xs text-gray-500 font-medium mb-1">
                        <UserCircle className="w-3.5 h-3.5 mr-1.5" /> Owner
                    </div>
                    <div className="text-sm font-semibold text-gray-200">{project.owner}</div>
                </div>
            </div>

            {/* Milestones Area */}
            <div className="mt-auto">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Milestone Progress</span>
                    <span className="text-xs font-mono font-bold text-indigo-400">{project.overall_progress}% Total</span>
                </div>

                <div className="space-y-3">
                    {project.milestones.map((milestone, idx) => {
                        let statusColor = "bg-gray-700/50 text-gray-500";
                        let barColor = "bg-gray-600";

                        if (milestone.status === "Completed") {
                            statusColor = "text-emerald-400";
                            barColor = "bg-emerald-500";
                        } else if (milestone.status === "In Progress") {
                            statusColor = "text-indigo-400";
                            barColor = "bg-indigo-500 relative overflow-hidden";
                        } else if (milestone.status === "Delayed") {
                            statusColor = "text-rose-400";
                            barColor = "bg-rose-500";
                        }

                        return (
                            <div key={idx} className="relative">
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-gray-300 font-medium">{milestone.name}</span>
                                    <span className={`font-medium \${statusColor}`}>{milestone.status}</span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 \${barColor}`}
                                        style={{ width: `\${milestone.progress}%` }}
                                    >
                                        {milestone.status === "In Progress" && (
                                            <div className="absolute top-0 right-0 bottom-0 left-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Footer Info */}
            <div className="mt-5 pt-4 border-t border-gray-800 flex items-center text-xs text-gray-500">
                <Calendar className="w-3.5 h-3.5 mr-1" /> Target Launch: <span className="text-gray-300 ml-1 font-medium">{project.target_launch}</span>
            </div>
        </div>
    );
};

// --- Main Component: ProgramTracking ---
const ProgramTracking = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPrograms = async () => {
            try {
                const data = await fetchMockPrograms();
                setPrograms(data);
            } catch (error) {
                console.error("Failed to fetch programs", error);
            } finally {
                setLoading(false);
            }
        };

        loadPrograms();
    }, []);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-indigo-400 font-medium animate-pulse">Loading Portfolio Data...</p>
            </div>
        );
    }

    // Calculate stats
    const totalPrograms = programs.length;
    const greenCount = programs.filter(p => p.health_status === 'Green').length;
    const yellowCount = programs.filter(p => p.health_status === 'Yellow').length;
    const redCount = programs.filter(p => p.health_status === 'Red').length;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                                <FolderKanban className="w-4 h-4 text-indigo-400" />
                            </div>
                            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">Portfolio View</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Program Tracking</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Monitor the health, stage, and milestone progress of active NPIs and manufacturing projects across the organization.
                        </p>
                    </div>
                </div>
            </div>

            {/* Summary Metrics */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center shadow-lg">
                        <div className="p-3 bg-indigo-500/10 rounded-lg mr-4">
                            <BarChart2 className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Projects</p>
                            <p className="text-2xl font-bold text-white font-mono">{totalPrograms}</p>
                        </div>
                    </div>

                    <div className="bg-gray-900 border border-emerald-900/50 rounded-xl p-5 flex items-center shadow-lg relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-16 h-full bg-emerald-500/5 translate-x-4 -skew-x-12"></div>
                        <div className="p-3 bg-emerald-500/10 rounded-lg mr-4">
                            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">On Track</p>
                            <p className="text-2xl font-bold text-emerald-400 font-mono">{greenCount}</p>
                        </div>
                    </div>

                    <div className="bg-gray-900 border border-amber-900/50 rounded-xl p-5 flex items-center shadow-lg relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-16 h-full bg-amber-500/5 translate-x-4 -skew-x-12"></div>
                        <div className="p-3 bg-amber-500/10 rounded-lg mr-4">
                            <AlertTriangle className="w-6 h-6 text-amber-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">At Risk</p>
                            <p className="text-2xl font-bold text-amber-400 font-mono">{yellowCount}</p>
                        </div>
                    </div>

                    <div className="bg-gray-900 border border-rose-900/50 rounded-xl p-5 flex items-center shadow-lg relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-16 h-full bg-rose-500/5 translate-x-4 -skew-x-12"></div>
                        <div className="p-3 bg-rose-500/10 rounded-lg mr-4">
                            <XCircle className="w-6 h-6 text-rose-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Critical / Blocked</p>
                            <p className="text-2xl font-bold text-rose-400 font-mono">{redCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="max-w-7xl mx-auto">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                    Active Portfolio
                    <span className="ml-3 px-2.5 py-0.5 rounded-full bg-gray-800 text-xs text-gray-400 border border-gray-700 font-medium">Sorted by Priority</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProgramTracking;
