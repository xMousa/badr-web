"use client";

import {
    Users,
    GraduationCap,
    BookOpen,
    Settings,
    LogOut,
    Bell,
    Search,
    TrendingUp,
    LayoutDashboard,
    Menu,
    X,
    Mail,
    Calendar
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LiveSupport from "@/components/shared/LiveSupport";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { isAdmin, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (!isAdmin) {
            router.push("/login");
        }
    }, [isAdmin, router]);

    if (!isAdmin) return null;

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: "الإحصائيات", href: "/admin/dashboard" },
        { icon: <Mail size={20} />, label: "المتقدمين الجدد", href: "/admin/applicants" },
        { icon: <Users size={20} />, label: "إدارة الطلاب", href: "/admin/students" },
        { icon: <Calendar size={20} />, label: "الحضور والغياب", href: "/admin/attendance" },
        { icon: <BookOpen size={20} />, label: "إدارة الدورات", href: "/admin/courses" },
        { icon: <GraduationCap size={20} />, label: "الشهادات والنتائج", href: "/admin/exams" },
        { icon: <Settings size={20} />, label: "الإعدادات", href: "/admin/settings" },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 flex font-sans" dir="rtl">
            {/* Sidebar Desktop */}
            <aside className="w-72 bg-zinc-900 text-white hidden xl:flex flex-col sticky top-0 h-screen shadow-2xl z-40">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-3 mb-10 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:rotate-12 transition-all">
                            ب
                        </div>
                        <div>
                            <h2 className="text-xl font-bold leading-tight">بوابة الإدارة</h2>
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Badr Academy Panel</p>
                        </div>
                    </Link>

                    <nav className="space-y-1.5">
                        {menuItems.map((item) => (
                            <SidebarLink
                                key={item.href}
                                {...item}
                                active={pathname === item.href}
                            />
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-white/5">
                    <button
                        onClick={() => {
                            logout();
                            router.push("/login");
                        }}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-black text-zinc-400 hover:bg-rose-500 hover:text-white transition-all group"
                    >
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        تسجيل الخروج
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-grow flex flex-col min-w-0">
                {/* Top Header */}
                <header className="bg-white/80 backdrop-blur-md border-b border-zinc-200 sticky top-0 z-30 px-6 py-4">
                    <div className="max-w-7xl mx-auto flex justify-between items-center">
                        {/* Mobile Toggle */}
                        <button
                            className="xl:hidden p-2 text-zinc-600"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu size={24} />
                        </button>

                        <div className="relative w-96 hidden md:block">
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ابحث في النظام..."
                                className="w-full h-11 bg-zinc-100 border-none rounded-2xl pr-11 pl-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-end hidden sm:flex">
                                <span className="text-sm font-black text-zinc-900 leading-none">مدير الأكاديمية</span>
                                <span className="text-[10px] font-bold text-emerald-500 uppercase">متصل الآن</span>
                            </div>
                            <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 xl:hidden">
                    <aside className="w-72 bg-zinc-900 h-full p-8 animate-in slide-in-from-right duration-300">
                        <button onClick={() => setIsMobileMenuOpen(false)} className="text-white mb-8"><X /></button>
                        <nav className="space-y-4">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-4 text-zinc-400 font-bold py-2"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </aside>
                </div>
            )}
            {/* Live Support Widget */}
            <LiveSupport isAdmin={true} />
        </div>
    );
}

function SidebarLink({ icon, label, href, active }: { icon: any, label: string, href: string, active: boolean }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-black text-sm transition-all ${active
                ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105"
                : "text-zinc-500 hover:bg-white/5 hover:text-white"
                }`}
        >
            {icon}
            {label}
        </Link>
    );
}
