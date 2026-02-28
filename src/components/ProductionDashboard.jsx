import React, { useState, useEffect } from 'react';
import { Settings, Activity, CheckCircle2, AlertTriangle, XCircle, TrendingUp, Factory } from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockProductionData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                {
                    id: "fac-chennai-01",
                    name: "Chennai Plant",
                    location: "Chennai, Tamil Nadu",
                    overall_yield: 97.2,
                    lines: [
                        {
                            id: "line-ch-01",
                            name: "Assembly Line 1",
                            wip: 145,
                            output_current: 450,
                            output_plan: 500,
                            yield_percentage: 98.5,
                            current_status: "Running",
                            top_defects: [
                                { defect_name: "Scratch", count: 12 },
                                { defect_name: "Alignment", count: 5 }
                            ]
                        },
                        {
                            id: "line-ch-02",
                            name: "Testing Line 2",
                            wip: 60,
                            output_current: 310,
                            output_plan: 400,
                            yield_percentage: 92.1,
                            current_status: "Maintenance",
                            top_defects: [
                                { defect_name: "Sensor Failure", count: 8 },
                                { defect_name: "Power Drop", count: 3 }
                            ]
                        },
                        {
                            id: "line-ch-03",
                            name: "Packaging Line 1",
                            wip: 200,
                            output_current: 400,
                            output_plan: 400,
                            yield_percentage: 99.5,
                            current_status: "Running",
                            top_defects: [
                                { defect_name: "Torn Box", count: 2 }
                            ]
                        }
                    ]
                },
                {
                    id: "fac-hyd-01",
                    name: "Hyderabad Plant",
                    location: "Hyderabad, Telangana",
                    overall_yield: 94.8,
                    lines: [
                        {
                            id: "line-hy-01",
                            name: "Motor Assembly",
                            wip: 85,
                            output_current: 210,
                            output_plan: 250,
                            yield_percentage: 96.8,
                            current_status: "Running",
                            top_defects: [
                                { defect_name: "Vibration", count: 7 },
                                { defect_name: "Short Circuit", count: 4 }
                            ]
                        },
                        {
                            id: "line-hy-02",
                            name: "Robotic Welding",
                            wip: 30,
                            output_current: 45,
                            output_plan: 150,
                            yield_percentage: 85.0,
                            current_status: "Down",
                            top_defects: [
                                { defect_name: "Weld Spatter", count: 22 },
                                { defect_name: "Incomplete Gen", count: 18 },
                                { defect_name: "Arm Calibration", count: 5 }
                            ]
                        }
                    ]
                }
            ]);
        }, 800); // Simulate network delay
    });
};

// --- Child Component: LineMetricsTable ---
const LineMetricsTable = ({ lines }) => {
    return (
        <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-700/50">
                <thead className="bg-gray-800/40">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Line Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">WIP</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Output / Plan</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Yield</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Top Defects</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50 bg-gray-900/20">
                    {lines.map((line) => {
                        // Intelligent Tailwind color coding based on status and yield
                        let statusColor = "text-gray-400 bg-gray-400/10 border-gray-400/20";
                        let StatusIcon = Settings;

                        if (line.current_status === "Running") {
                            statusColor = "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
                            StatusIcon = CheckCircle2;
                        } else if (line.current_status === "Maintenance") {
                            statusColor = "text-amber-400 bg-amber-400/10 border-amber-400/20";
                            StatusIcon = AlertTriangle;
                        } else if (line.current_status === "Down") {
                            statusColor = "text-rose-400 bg-rose-400/10 border-rose-400/20";
                            StatusIcon = XCircle;
                        }

                        const yieldColor = line.yield_percentage >= 95
                            ? "text-emerald-400"
                            : line.yield_percentage >= 90 ? "text-amber-400" : "text-rose-400";

                        const progressPercentage = Math.min((line.output_current / line.output_plan) * 100, 100);

                        return (
                            <tr key={line.id} className="hover:bg-gray-800/30 transition-colors">
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <Activity className="w-4 h-4 mr-2 text-indigo-400" />
                                        <span className="font-medium text-gray-200">{line.name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusColor}`}>
                                        <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
                                        {line.current_status}
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-right text-gray-300 font-mono">
                                    {line.wip}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-right">
                                    <div className="flex flex-col items-end">
                                        <span className="text-gray-200 font-mono">{line.output_current} <span className="text-gray-500">/ {line.output_plan}</span></span>
                                        <div className="w-24 h-1.5 bg-gray-700/50 rounded-full mt-1.5 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${progressPercentage >= 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                                                style={{ width: `${progressPercentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-right">
                                    <span className={`font-mono font-medium ${yieldColor}`}>
                                        {line.yield_percentage.toFixed(1)}%
                                    </span>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <div className="flex flex-wrap gap-1">
                                        {line.top_defects.map((defect, idx) => (
                                            <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-800 text-gray-400 border border-gray-700">
                                                {defect.defect_name} <span className="ml-1 text-gray-500 font-mono">({defect.count})</span>
                                            </span>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

// --- Child Component: FacilityCard ---
const FacilityCard = ({ facility }) => {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl flex flex-col">
            {/* Facility Header */}
            <div className="p-5 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-850 flex justify-between items-start">
                <div className="flex items-center">
                    <div className="p-3 bg-indigo-500/10 rounded-lg mr-4 border border-indigo-500/20">
                        <Factory className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-tight">{facility.name}</h2>
                        <p className="text-sm text-gray-400 flex items-center mt-0.5">
                            {facility.location}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-end">
                    <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">Overall Yield</span>
                    <div className="flex items-center">
                        <TrendingUp className={`w-4 h-4 mr-1.5 ${facility.overall_yield >= 95 ? 'text-emerald-400' : 'text-amber-400'}`} />
                        <span className={`text-2xl font-bold font-mono ${facility.overall_yield >= 95 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {facility.overall_yield.toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Lines Data */}
            <div className="flex-1 p-0">
                <LineMetricsTable lines={facility.lines} />
            </div>
        </div>
    );
};

// --- Main Component: ProductionDashboard ---
const ProductionDashboard = () => {
    const [facilities, setFacilities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data from API
        const loadDashboardData = async () => {
            try {
                const data = await fetchMockProductionData();
                setFacilities(data);
            } catch (error) {
                console.error("Failed to fetch mock data", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();

        // Simulate real-time polling (optional snippet, kept simple here)
        // const interval = setInterval(loadDashboardData, 15000);
        // return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-indigo-400 font-medium animate-pulse">Loading Live Production Data...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-gray-200 p-6 lg:p-8 font-sans selection:bg-indigo-500/30">
            {/* Dashboard Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="flex h-2.5 w-2.5 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                            <span className="text-emerald-500 font-semibold text-sm uppercase tracking-wider">Live System</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Production Visibility</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Real-time multisite monitoring for WIP, line statuses, and yield metrics across manufacturing facilities.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 text-center min-w-[120px]">
                            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Total Facilities</div>
                            <div className="text-xl font-bold text-white font-mono">{facilities.length}</div>
                        </div>
                        <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 text-center min-w-[120px]">
                            <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Active Lines</div>
                            <div className="text-xl font-bold text-indigo-400 font-mono">
                                {facilities.reduce((acc, fac) => acc + fac.lines.filter(l => l.current_status === 'Running').length, 0)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
                    {facilities.map((facility) => (
                        <FacilityCard key={facility.id} facility={facility} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductionDashboard;
