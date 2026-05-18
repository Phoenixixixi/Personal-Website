import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import LogoutButton from "./LogoutButton";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-12 text-slate-100 antialiased">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Navbar */}
                <header className="flex items-center justify-between bg-slate-900/60 backdrop-blur-2xl border border-slate-800/80 px-8 py-5 rounded-3xl shadow-xl shadow-indigo-950/20">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-indigo-500/30">
                            {session.user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                        <div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                                Welcome, {session.user.name || "User"}
                            </h1>
                            <p className="text-xs text-slate-400 font-medium">{session.user.email}</p>
                        </div>
                    </div>
                    <LogoutButton />
                </header>

                {/* Main Content Dashboard Cards */}
                <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 p-8 rounded-3xl shadow-lg hover:border-indigo-500/30 transition duration-300">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Account Profile</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Your secure account session is fully authenticated and validated with JSON Web Tokens.
                        </p>
                    </div>

                    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 p-8 rounded-3xl shadow-lg hover:border-purple-500/30 transition duration-300">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Protected Route</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            This page is protected by NextAuth middleware. Unauthorized visitors are automatically redirected to login.
                        </p>
                    </div>

                    <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 p-8 rounded-3xl shadow-lg hover:border-cyan-500/30 transition duration-300">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">High Performance</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Rendered securely on the server with Next.js App Router for zero client-side loading delay.
                        </p>
                    </div>
                </main>
            </div>
        </div>
    );
}
