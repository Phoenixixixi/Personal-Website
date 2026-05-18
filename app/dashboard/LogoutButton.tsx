'use client';

import { AuthUser } from "@/app/lib/auth/action-login";

export default function LogoutButton() {
    return (
        <button
            onClick={() => AuthUser.handleSignOut()}
            className="px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-medium rounded-xl border border-red-500/20 transition shadow-lg shadow-red-950/10 active:scale-[0.99] flex items-center space-x-2"
        >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Sign out</span>
        </button>
    );
}
