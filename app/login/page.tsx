import FormLogin from "@/app/ui/login/form-login";

export default function LoginPage() {
    return (
        <div className="min-h-screen w-full flex bg-slate-950 antialiased overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 w-full min-h-screen">
                {/* First Column: Login Form */}
                <div className="flex items-center justify-center p-6 sm:p-12 lg:p-16 border-r border-slate-900 bg-slate-950 z-10">
                    <FormLogin />
                </div>

                {/* Second Column: Full Picture Showcase */}
                <div className="hidden lg:flex relative items-end p-16 bg-slate-900 overflow-hidden">
                    {/* Background Image from Unsplash */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2500&auto=format&fit=crop')`,
                        }}
                    />
                    
                    {/* Dark Gradient Overlay for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

                    {/* Showcase Content */}
                    <div className="relative z-10 max-w-lg space-y-4 text-left">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                            <span>Premium Platform</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-white leading-tight">
                            Elevate your personal brand and digital presence.
                        </h1>
                        <p className="text-slate-300 text-sm font-medium leading-relaxed">
                            Log in to manage your custom analytics, user profile settings, and administrative capabilities seamlessly.
                        </p>
                        <div className="pt-4 flex items-center space-x-4 border-t border-slate-800/80">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/25">
                                A
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-white">Verified Security</h4>
                                <p className="text-xs text-slate-400">NextAuth & Bcrypt Hashed Credentials</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}