"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import LanguageToggle from "../language/LanguageToggle";
import ThemeToggle from "../theme/ThemeToggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const { data: session } = useSession();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-gradient-to-r from-slate-900/80 via-purple-900/50 to-slate-900/80 border-b border-purple-500/20">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo - Premium Typography */}
                <Link
                    href="/"
                    className="font-poppins font-black text-2xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-110 transition-transform duration-300"
                >
                    Vault
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1">
                    <Link
                        href="/add"
                        className="px-4 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-cyan-500/20 transition-all duration-300 font-poppins font-semibold text-sm"
                    >
                        Add Question
                    </Link>

                    <Link
                        href="/questions"
                        className="px-4 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-cyan-500/20 transition-all duration-300 font-poppins font-semibold text-sm"
                    >
                        Questions
                    </Link>

                    <Link
                        href="/favorites"
                        className="px-4 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-cyan-500/20 transition-all duration-300 font-poppins font-semibold text-sm"
                    >
                        Favorites
                    </Link>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-3">
                    {/* Auth Button - Premium */}
                    {session?.user ? (
                        <button
                            onClick={() => signOut()}
                            className="hidden sm:block px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white font-poppins font-semibold text-sm hover:shadow-lg hover:shadow-red-500/50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                        >
                            Sign out
                        </button>
                    ) : (
                        <button
                            onClick={() => signIn("google")}
                            className="hidden sm:block px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-poppins font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                        >
                            Google Login
                        </button>
                    )}

                    {/* Theme & Language */}
                    <div className="flex items-center gap-3 pl-3 border-l border-purple-500/50">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-purple-500/20 transition-colors cursor-pointer"
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-purple-500/20 bg-gradient-to-b from-slate-900/50 to-purple-900/30 p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link
                        href="/add"
                        className="block px-4 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-200 hover:text-white transition-colors font-poppins font-semibold text-sm"
                    >
                        Add Question
                    </Link>
                    <Link
                        href="/questions"
                        className="block px-4 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-200 hover:text-white transition-colors font-poppins font-semibold text-sm"
                    >
                        Questions
                    </Link>
                    <Link
                        href="/favorites"
                        className="block px-4 py-2 rounded-lg hover:bg-cyan-500/20 text-slate-200 hover:text-white transition-colors font-poppins font-semibold text-sm"
                    >
                        Favorites
                    </Link>
                    {session?.user ? (
                        <button
                            onClick={() => signOut()}
                            className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white font-poppins font-semibold text-sm cursor-pointer"
                        >
                            Sign out
                        </button>
                    ) : (
                        <button
                            onClick={() => signIn("google")}
                            className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-poppins font-semibold text-sm cursor-pointer"
                        >
                            Google Login
                        </button>
                    )}
                </div>
            )}
        </nav>
    );
}