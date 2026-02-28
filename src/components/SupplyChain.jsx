import React, { useState, useEffect } from 'react';
import {
    Truck,
    Package,
    AlertCircle,
    TrendingUp,
    Clock,
    MapPin,
    CheckCircle2,
    AlertTriangle,
    ArrowRight,
    ShoppingCart,
    Anchor,
    Box
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockSupplyData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                logisticsStats: {
                    onTimeDelivery: 94.5,
                    trendDelivery: "+1.2%",
                    activeShipments: 128,
                    delayedShipments: 12,
                    customsHolds: 3,
                    lowStockAlerts: 7
                },
                purchaseOrders: [
                    { id: "PO-1042", supplier: "Global Semiconductor Corp", item: "MCU-3200 Chips", quantity: "10,000", status: "Delayed", eta: "2026-10-15 (Overdue)", location: "Shanghai Port - Customs" },
                    { id: "PO-1043", supplier: "Nihon Robotics", item: "Arm Actuators V2", quantity: "250", status: "In Transit", eta: "2026-10-18", location: "Pacific Ocean - Cargo Vessel Phoenix" },
                    { id: "PO-1044", supplier: "EuroAlloy", item: "Aluminum Chassis", quantity: "5,000", status: "Delivered", eta: "2026-10-14", location: "Chennai Warehouse 2" },
                    { id: "PO-1045", supplier: "Global Semiconductor Corp", item: "Power Regulators", quantity: "8,500", status: "In Transit", eta: "2026-10-20", location: "Air Freight - Flight JL88" },
                    { id: "PO-1046", supplier: "Apex Plastics", item: "Molded Enclosures", quantity: "12,000", status: "Processing", eta: "2026-10-25", location: "Supplier Facility (Taiwan)" }
                ],
                inventoryAlerts: [
                    { part_number: "PN-A892", name: "High-Temp Solder Paste", current_stock: 4, minimum_threshold: 15, unit: "kg", location: "Floor 2 Storage", severity: "Critical" },
                    { part_number: "PN-B011", name: "M4 Titanium Screws", current_stock: 1200, minimum_threshold: 5000, unit: "pcs", location: "Aisle 4, Bin B", severity: "Warning" },
                    { part_number: "PN-C445", name: "Lithium Ion Cells", current_stock: 150, minimum_threshold: 300, unit: "pallets", location: "Battery Vault", severity: "Warning" },
                    { part_number: "PN-D109", name: "Thermal Paste", current_stock: 2, minimum_threshold: 10, unit: "tubes", location: "Assembly Station 4", severity: "Critical" }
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

// --- Child Component: PO Table Row ---
const PORow = ({ po }) => {
    let statusStyle = "bg-gray-800 text-gray-400 border-gray-700/50";
    let StatusIcon = Package;

    if (po.status === "Delivered") {
        statusStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        StatusIcon = CheckCircle2;
    } else if (po.status === "In Transit") {
        statusStyle = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        StatusIcon = Truck;
    } else if (po.status === "Delayed") {
        statusStyle = "bg-rose-500/10 text-rose-400 border-rose-500/20";
        StatusIcon = AlertCircle;
    } else if (po.status === "Processing") {
        statusStyle = "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
        StatusIcon = Clock;
    }

    return (
        <tr className="border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors">
            <td className="py-4 px-4 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-200">{po.id}</span>
                </div>
            </td>
            <td className="py-4 px-4">
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{po.item}</span>
                    <span className="text-xs text-gray-500">{po.supplier}</span>
                </div>
            </td>
            <td className="py-4 px-4 whitespace-nowrap">
                <span className="text-sm text-gray-300 font-mono">{po.quantity}</span>
            </td>
            <td className="py-4 px-4 whitespace-nowrap">
                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border \${statusStyle}`}>
                    <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
                    {po.status}
                </div>
            </td>
            <td className="py-4 px-4 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className={`text-sm font-medium \${po.status === 'Delayed' ? 'text-rose-400' : 'text-gray-300'}`}>
                        {po.eta}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {po.location}
                    </span>
                </div>
            </td>
            <td className="py-4 px-4 whitespace-nowrap text-right">
                <button className="p-1.5 text-gray-500 hover:text-indigo-400 bg-gray-900 hover:bg-gray-800 rounded transition-colors border border-gray-800">
                    <ArrowRight className="w-4 h-4" />
                </button>
            </td>
        </tr>
    );
};

// --- Child Component: Inventory Alert Card ---
const InventoryAlertCard = ({ alert }) => {
    const isCritical = alert.severity === "Critical";

    return (
        <div className={`p-4 rounded-xl border \${isCritical ? 'border-rose-500/30 bg-rose-500/5' : 'border-amber-500/30 bg-amber-500/5'} flex flex-col mb-3`}>
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-1.5 rounded-lg \${isCritical ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {isCritical ? <AlertCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-200">{alert.name}</h4>
                        <p className="text-xs text-gray-500 font-mono mt-0.5">{alert.part_number}</p>
                    </div>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border \${isCritical ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                    {alert.severity}
                </span>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 bg-black/20 p-2.5 rounded-lg border border-gray-800/50">
                <div>
                    <div className="text-[10px] text-gray-500 uppercase font-semibold mb-0.5">Current Stock</div>
                    <div className={`text-sm font-bold font-mono \${isCritical ? 'text-rose-400' : 'text-amber-400'}`}>
                        {alert.current_stock} <span className="text-xs font-sans font-normal text-gray-500">{alert.unit}</span>
                    </div>
                </div>
                <div>
                    <div className="text-[10px] text-gray-500 uppercase font-semibold mb-0.5">Min Threshold</div>
                    <div className="text-sm font-medium font-mono text-gray-300">
                        {alert.minimum_threshold} <span className="text-xs font-sans font-normal text-gray-500">{alert.unit}</span>
                    </div>
                </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-500 flex items-center"><MapPin className="w-3 h-3 mr-1" /> {alert.location}</span>
                <button className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">Reorder Now</button>
            </div>
        </div>
    );
};

// --- Main Component: SupplyChain ---
const SupplyChain = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockSupplyData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch supply chain data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Tracking Global Shipments...</p>
            </div>
        );
    }

    const { logisticsStats, purchaseOrders, inventoryAlerts } = data;

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                                <Anchor className="w-4 h-4 text-indigo-400" />
                            </div>
                            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">Logistics & Inventory</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Supply Chain Visibility</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            Real-time tracking for global inbound materials, active purchase orders, and critical inventory stock thresholds.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-gray-900 border border-gray-700 hover:border-gray-500 rounded-lg text-sm font-medium text-white transition-colors flex items-center gap-2">
                            <ShoppingCart className="w-4 h-4" /> New PO
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">

                {/* Top Row: 4 Summary Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard
                        title="On-Time Delivery"
                        value={`${logisticsStats.onTimeDelivery}%`}
                        subtitle={<span className="text-emerald-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {logisticsStats.trendDelivery} vs Last Month</span>}
                        icon={TrendingUp}
                        colorClass="bg-emerald-500 text-emerald-400"
                        borderClass="border-emerald-900/50"
                    />
                    <MetricCard
                        title="Active Shipments"
                        value={logisticsStats.activeShipments}
                        subtitle={<span className="text-gray-400">{logisticsStats.customsHolds} held at customs</span>}
                        icon={Truck}
                        colorClass="bg-indigo-500 text-indigo-400"
                        borderClass="border-indigo-900/50"
                    />
                    <MetricCard
                        title="Delayed Shipments"
                        value={logisticsStats.delayedShipments}
                        subtitle={<span className="text-rose-400 font-bold flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Requires Attention</span>}
                        icon={AlertCircle}
                        colorClass="bg-rose-500 text-rose-400"
                        borderClass="border-rose-900/50"
                    />
                    <MetricCard
                        title="Low Stock Alerts"
                        value={logisticsStats.lowStockAlerts}
                        subtitle={<span className="text-amber-400 flex items-center gap-1">Below minimum threshold</span>}
                        icon={Package}
                        colorClass="bg-amber-500 text-amber-400"
                        borderClass="border-amber-900/50"
                    />
                </div>

                {/* Middle Section: Grid (Shipments and Inventory) */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Left Column: Active Purchase Orders */}
                    <div className="xl:col-span-2 bg-[#111115] border border-gray-800 rounded-xl shadow-xl flex flex-col">
                        <div className="p-5 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                Active Purchase Orders & Shipments
                                <span className="bg-indigo-500/20 text-indigo-400 text-xs py-0.5 px-2 rounded-full border border-indigo-500/20">Live</span>
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-900/50">
                                    <tr>
                                        <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">PO Number</th>
                                        <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Item & Supplier</th>
                                        <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Qty</th>
                                        <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">Status</th>
                                        <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-800">ETA & Location</th>
                                        <th className="py-3 px-4 border-b border-gray-800"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {purchaseOrders.map(po => (
                                        <PORow key={po.id} po={po} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-4 border-t border-gray-800 text-center">
                            <button className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View Tracking Dashboard →</button>
                        </div>
                    </div>

                    {/* Right Column: Inventory Thresholds */}
                    <div className="space-y-6">
                        <div className="bg-[#111115] border border-gray-800 rounded-xl shadow-xl p-5 flex flex-col h-full">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                    Inventory Alerts
                                </h2>
                                <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                                    <Box className="w-4 h-4 text-amber-400" />
                                </div>
                            </div>

                            <p className="text-sm text-gray-400 mb-4">Items falling below minimum manufacturing requirements.</p>

                            <div className="flex-1 overflow-y-auto pr-1 space-y-3">
                                {inventoryAlerts.map((alert, idx) => (
                                    <InventoryAlertCard key={idx} alert={alert} />
                                ))}
                            </div>

                            <button className="w-full mt-4 py-2.5 bg-gray-900 border border-gray-700 hover:bg-gray-800 hover:border-gray-600 rounded-lg text-sm font-medium text-gray-300 transition-colors shadow-sm">
                                Open Inventory Manager
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default SupplyChain;
