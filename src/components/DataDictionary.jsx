import React, { useState, useEffect } from 'react';
import {
    Database,
    Search,
    FolderTree,
    FileText,
    Boxes,
    Activity,
    ShieldCheck,
    Truck,
    Book,
    Filter
} from 'lucide-react';

// --- DUMMY JSON DATA ---
const fetchMockDictionaryData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                dataCategories: [
                    {
                        categoryName: "Program & Production",
                        icon: "folder",
                        entities: [
                            { name: "Program", description: "A top-level manufacturing initiative (e.g., 'EV Motor Gen 3'). Contains multiple projects and tracks overall health, budget, and timeline.", count: "14", type: "Master" },
                            { name: "Project", description: "A specific phase or deliverable within a Program (e.g., 'Prototyping Phase').", count: "42", type: "Master" },
                            { name: "Work Order", description: "The core execution document on the factory floor. Directs a specific plant and line to produce a defined quantity of a product.", count: "12,450", type: "Transactional" },
                            { name: "Production Run", description: "Execution instance of a Work Order on a specific shift.", count: "34,102", type: "Transactional" }
                        ]
                    },
                    {
                        categoryName: "Engineering & Technical",
                        icon: "activity",
                        entities: [
                            { name: "BOM (Bill of Materials)", description: "The hierarchical 'recipe' of components, sub-assemblies, and raw materials required to build a final product.", count: "1,204", type: "Master" },
                            { name: "Document / Artifact", description: "A version-controlled file (e.g., CAD model (.step), SOP, QA guideline) linked to products, processes, or quality records.", count: "45,890", type: "Reference" },
                            { name: "Part/Material", description: "Individual items that make up a BOM. Can be manufactured internally or purchased.", count: "105,200", type: "Master" }
                        ]
                    },
                    {
                        categoryName: "Quality & Compliance",
                        icon: "shield",
                        entities: [
                            { name: "NCR (Non-Conformance Report)", description: "A formal record of a part, process, or material that fails to meet quality standards.", count: "3,120", type: "Transactional" },
                            { name: "CAPA", description: "Corrective and Preventive Action workflow. Initiated to resolve the root cause of systemic NCRs.", count: "415", type: "Transactional" },
                            { name: "Audit Trail", description: "Immutable chronological record of system activities and data changes for compliance (e.g., FDA 21 CFR Part 11).", count: "2.4M", type: "System" }
                        ]
                    },
                    {
                        categoryName: "Supply Chain & Post-Sales",
                        icon: "truck",
                        entities: [
                            { name: "PO (Purchase Order)", description: "Commercial document issued to a supplier indicating types, quantities, and agreed prices for materials.", count: "18,900", type: "Transactional" },
                            { name: "Supplier", description: "External vendor providing raw materials or services.", count: "890", type: "Master" },
                            { name: "RMA (Return Merchandise Auth)", description: "Approval for a customer to return a product for repair, replacement, or refund.", count: "1,240", type: "Transactional" },
                            { name: "Warranty Claim", description: "Formal request by a customer to have a defect repaired/replaced under warranty terms.", count: "850", type: "Transactional" }
                        ]
                    }
                ]
            });
        }, 400);
    });
};


// --- Child Component: Entity Card ---
const EntityCard = ({ entity }) => {
    let typeColor = "text-gray-400 bg-gray-800";
    if (entity.type === "Master") typeColor = "text-blue-400 bg-blue-500/10 border border-blue-500/20";
    if (entity.type === "Transactional") typeColor = "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20";
    if (entity.type === "Reference") typeColor = "text-amber-400 bg-amber-500/10 border border-amber-500/20";

    return (
        <div className="bg-[#111115] border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition-colors group flex flex-col h-full">
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                    <h3 className="font-bold text-gray-200 text-base group-hover:text-white">{entity.name}</h3>
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded \${typeColor}`}>
                    {entity.type}
                </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1">
                {entity.description}
            </p>

            <div className="flex items-center justify-between border-t border-gray-800 pt-3 mt-auto">
                <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Records</span>
                <span className="text-sm font-mono font-medium text-gray-300 bg-gray-900 px-2 py-1 rounded">
                    {entity.count}
                </span>
            </div>
        </div>
    );
};


// --- Main Component: DataDictionary ---
const DataDictionary = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchMockDictionaryData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch dictionary data", error);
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
                <p className="text-indigo-400 font-medium animate-pulse">Loading Vocabulary...</p>
            </div>
        );
    }

    // Filter logic
    const filteredCategories = data.dataCategories.map(category => {
        return {
            ...category,
            entities: category.entities.filter(entity =>
                entity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                entity.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
        };
    }).filter(category => category.entities.length > 0);

    const renderCategoryIcon = (iconName) => {
        switch (iconName) {
            case 'folder': return <FolderTree className="w-5 h-5 text-indigo-400" />;
            case 'activity': return <Activity className="w-5 h-5 text-indigo-400" />;
            case 'shield': return <ShieldCheck className="w-5 h-5 text-indigo-400" />;
            case 'truck': return <Truck className="w-5 h-5 text-indigo-400" />;
            default: return <Boxes className="w-5 h-5 text-indigo-400" />;
        }
    };

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-1.5 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                                <Book className="w-4 h-4 text-indigo-400" />
                            </div>
                            <span className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">Master Data Management</span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Data Dictionary</h1>
                        <p className="text-gray-400 mt-2 text-sm lg:text-base max-w-2xl">
                            The central vocabulary and core data entities utilized throughout the Nexgile-FactoryIQ ecosystem.
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto space-y-8">

                {/* Search Bar */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="relative flex-1">
                        <Search className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search vocabulary terms (e.g., 'Work Order', 'BOM')..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow"
                        />
                    </div>
                    <button className="px-4 py-3 bg-gray-900 border border-gray-700 hover:bg-gray-800 rounded-xl text-sm font-medium text-gray-300 transition-colors flex items-center justify-center gap-2">
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                    <button className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 border border-transparent rounded-xl text-sm font-medium text-white transition-colors shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 whitespace-nowrap">
                        <Database className="w-4 h-4" /> Add Entity
                    </button>
                </div>

                {/* No Results State */}
                {filteredCategories.length === 0 && (
                    <div className="py-20 text-center border border-dashed border-gray-800 rounded-xl bg-gray-900/50">
                        <Book className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-300">No definitions found</h3>
                        <p className="text-gray-500 mt-1">Try adjusting your search criteria.</p>
                    </div>
                )}

                {/* Data Categories Grid */}
                {filteredCategories.map((category, idx) => (
                    <div key={idx} className="space-y-4">
                        <div className="flex items-center gap-3 border-b border-gray-800 pb-2">
                            <div className="p-2 bg-gray-900 rounded-lg border border-gray-800">
                                {renderCategoryIcon(category.icon)}
                            </div>
                            <h2 className="text-xl font-bold text-white tracking-tight">{category.categoryName}</h2>
                            <span className="ml-2 text-xs font-bold text-gray-500 bg-gray-900 px-2 py-1 rounded-full">{category.entities.length} items</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {category.entities.map((entity, eIdx) => (
                                <EntityCard key={eIdx} entity={entity} />
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default DataDictionary;
