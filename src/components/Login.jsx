import React, { useState } from 'react';
import {
    Activity,
    Lock,
    Mail,
    UserCircle2,
    ArrowRight,
    Shield
} from 'lucide-react';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Plant Manager');

    const handleLogin = (e) => {
        e.preventDefault();
        // Passing the selected role back to App.jsx to simulate auth
        onLogin({ email, role });
    };

    return (
        <div className="min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center p-4 selection:bg-indigo-500/30 font-sans relative overflow-hidden">

            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] bg-fuchsia-600/5 rounded-full blur-[80px]"></div>
            </div>

            <div className="w-full max-w-md z-10">
                {/* Branding */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500 mb-6 shadow-2xl shadow-indigo-500/20 border border-indigo-400/20">
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Nexgile-FactoryIQ</h1>
                    <p className="text-gray-400 font-medium">Enterprise Portal Login</p>
                </div>

                {/* Login Card */}
                <div className="bg-[#111115] border border-gray-800 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">

                    <div className="mb-8 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex flex-col items-center justify-center text-center">
                        <Shield className="w-5 h-5 text-indigo-400 mb-2" />
                        <p className="text-xs font-medium text-indigo-300">Mock Data Environment</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email Input */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-300 ml-1">Work Email</label>
                            <div className="relative">
                                <Mail className="w-5 h-5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="email"
                                    required
                                    placeholder="name@nexgile.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-semibold text-gray-300">Password</label>
                                <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Forgot?</a>
                            </div>
                            <div className="relative">
                                <Lock className="w-5 h-5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Role Simulation Dropdown */}
                        <div className="space-y-1.5 pt-2">
                            <label className="text-sm font-semibold text-gray-300 ml-1">Simulate Role</label>
                            <div className="relative">
                                <UserCircle2 className="w-5 h-5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors appearance-none cursor-pointer"
                                    style={{ backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%239CA3AF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px top 50%', backgroundSize: '10px auto' }}
                                >
                                    <option value="Internal Admin">Internal Admin</option>
                                    <option value="Plant Manager">Plant Manager</option>
                                    <option value="Customer Viewer">Customer Viewer</option>
                                </select>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full mt-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:gap-3 group"
                        >
                            Sign In to Portal
                            <ArrowRight className="w-4 h-4 text-indigo-200 group-hover:text-white transition-colors" />
                        </button>

                    </form>
                </div>

                {/* Footer links */}
                <div className="text-center mt-6 text-sm text-gray-500">
                    <p>Secured by Enterprise SSO &copy; 2026</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
