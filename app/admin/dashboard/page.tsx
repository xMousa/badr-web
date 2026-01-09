"use client";

import { motion } from "framer-motion";
import {
    Users,
    BookOpen,
    AlertCircle,
    TrendingUp,
    UserCheck,
    CheckCircle,
    MoreVertical,
    ArrowUpRight
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const stats = [
        { label: "إجمالي الطلاب", value: "842", icon: <Users size={24} />, color: "text-blue-500", bg: "bg-blue-50", href: "/admin/students" },
        { label: "الطلاب النشطين", value: "156", icon: <UserCheck size={24} />, color: "text-emerald-500", bg: "bg-emerald-50", href: "/admin/students" },
        { label: "الدورات المتاحة", value: "12", icon: <BookOpen size={24} />, color: "text-purple-500", bg: "bg-purple-50", href: "/admin/courses" },
        { label: "طلبات الانضمام", value: "24", icon: <AlertCircle size={24} />, color: "text-rose-500", bg: "bg-rose-50", href: "/admin/applicants" },
    ];

    const recentRegistrations = [
        { name: "محمد أحمد علي", date: "منذ 10 دقائق", status: "نشط", course: "مساعد تمريض" },
        { name: "سارة محمود حسن", date: "منذ ساعة", status: "في انتظار المراجعة", course: "رعاية مسنين" },
        { name: "إبراهيم خالد", date: "منذ ساعتين", status: "نشط", course: "معاون صحي" },
    ];

    return (
        <div className="space-y-12">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">مرحباً بسيادة المدير 👑</h1>
                <p className="text-zinc-500 font-medium italic text-lg">إليك ملخص أداء الأكاديمية والنشاط الأخير.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <Link href={stat.href || "#"} key={i} className="block">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-zinc-100 flex flex-col items-center text-center group hover:border-primary/20 transition-all"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-black text-zinc-900 mb-1">{stat.value}</div>
                            <div className="text-sm font-bold text-zinc-400 uppercase tracking-wide">{stat.label}</div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Students Table */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-black italic">آخر المسجلين</h3>
                        <button className="text-primary font-bold hover:underline text-sm flex items-center gap-1">
                            عرض القائمة كاملة
                            <ArrowUpRight size={16} />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {recentRegistrations.map((user, i) => (
                            <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-zinc-50 hover:bg-zinc-100 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center font-black text-zinc-300">
                                        {user.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-zinc-900">{user.name}</h4>
                                        <p className="text-xs text-zinc-500">{user.course} • {user.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${user.status === 'نشط' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                        {user.status}
                                    </span>
                                    <button className="text-zinc-300 hover:text-zinc-900 transition-colors">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Side Panel: System Info */}
                <div className="space-y-8">
                    <div className="bg-zinc-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                        <div className="relative z-10">
                            <h3 className="text-lg font-black mb-10 italic">توزيع الطلاب</h3>
                            <div className="space-y-8">
                                <ProgressItem label="تمريض أساسي" value={70} color="bg-primary" />
                                <ProgressItem label="رعاية مسنين" value={45} color="bg-indigo-500" />
                                <ProgressItem label="إسعافات أولية" value={30} color="bg-emerald-500" />
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm text-center">
                        <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="text-emerald-500 w-8 h-8" />
                        </div>
                        <h4 className="font-bold text-zinc-900 mb-2">النظام مستقر وآمن</h4>
                        <p className="text-xs text-zinc-500 leading-relaxed px-4">تم فحص السيرفر والمنصة التعليمية وهي تعمل بكفاءة 100%.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ProgressItem({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div>
            <div className="flex justify-between text-xs font-bold mb-3">
                <span className="text-zinc-400">{label}</span>
                <span>{value}%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${color}`}
                />
            </div>
        </div>
    );
}
