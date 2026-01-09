"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    BookOpen,
    Video,
    Calendar,
    LogOut,
    Bell,
    Play,
    Clock,
    CheckCircle,
    Trophy,
    Search,
    Settings,
    HelpCircle,
    ChevronLeft,
    FileText,
    User,
    ArrowRight,
    Star,
    Award,
    AlertCircle,
    ExternalLink,
    PlayCircle,
    CheckCircle2,
    Timer,
    History
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import LiveSupport from "@/components/shared/LiveSupport";

export default function StudentDashboard() {
    const [activeTab, setActiveTab] = useState("dashboard");

    const stats = [
        { label: "الدورات المكتملة", value: "3", icon: <CheckCircle className="text-emerald-500" />, bg: "bg-emerald-50" },
        { label: "الدورات الحالية", value: "2", icon: <Play className="text-blue-500" />, bg: "bg-blue-50" },
        { label: "ساعات التعلم", value: "48", icon: <Clock className="text-amber-500" />, bg: "bg-amber-50" },
        { label: "النقاط", value: "1250", icon: <Trophy className="text-purple-500" />, bg: "bg-purple-50" },
    ];

    const currentCourses = [
        {
            title: "أساسيات التمريض - الجزء الأول",
            progress: 75,
            instructor: "د. محمود صبحي",
            image: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=200",
            category: "تمريض أساسي"
        },
        {
            title: "رعاية خدمات صحية متقدمة",
            progress: 30,
            instructor: "د. أحمد علي",
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=200",
            category: "تأهيل مهني"
        },
    ];

    const availableExams = [
        { title: "اختبار أساسيات التمريض النهائي", duration: "60 دقيقة", questions: 40, status: "available" },
        { title: "تقييم الإسعافات الأولية", duration: "30 دقيقة", questions: 20, status: "available" },
        { title: "دورة مكافحة العدوى", duration: "45 دقيقة", questions: 30, status: "completed", score: "95%" },
    ];

    const attendanceRecords = [
        { date: "2024-01-10", status: "حاضر", time: "09:00 ص", subject: "أساسيات التمريض" },
        { date: "2024-01-09", status: "حاضر", time: "09:15 ص", subject: "رعاية مسنين" },
        { date: "2024-01-08", status: "متأخر", time: "09:45 ص", subject: "أخلاقيات المهنة" },
        { date: "2024-01-07", status: "غائب", time: "-", subject: "الإسعافات الأولية" },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 flex font-sans" dir="rtl">
            {/* Sidebar */}
            <aside className="w-72 bg-zinc-900 border-l border-white/5 hidden xl:flex flex-col sticky top-0 h-screen z-40 text-white">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-3 mb-10 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20 group-hover:rotate-12 transition-all">
                            ب
                        </div>
                        <div>
                            <h2 className="text-xl font-bold leading-tight">بوابة الطلاب</h2>
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Badr Academy Student</p>
                        </div>
                    </Link>

                    <nav className="space-y-1.5">
                        <SidebarItem
                            icon={<LayoutDashboard size={20} />}
                            label="لوحة التحكم"
                            active={activeTab === "dashboard"}
                            onClick={() => setActiveTab("dashboard")}
                        />
                        <SidebarItem
                            icon={<BookOpen size={20} />}
                            label="دوراتي التدريبية"
                            active={activeTab === "courses"}
                            onClick={() => setActiveTab("courses")}
                        />
                        <SidebarItem
                            icon={<FileText size={20} />}
                            label="الاختبارات والنتائج"
                            active={activeTab === "exams"}
                            onClick={() => setActiveTab("exams")}
                        />
                        <SidebarItem
                            icon={<History size={20} />}
                            label="سجل الحضور"
                            active={activeTab === "attendance"}
                            onClick={() => setActiveTab("attendance")}
                        />
                        <SidebarItem
                            icon={<Video size={20} />}
                            label="المحاضرات المباشرة"
                            active={activeTab === "live"}
                            onClick={() => setActiveTab("live")}
                        />
                    </nav>
                </div>

                <div className="mt-auto p-8 space-y-1.5 border-t border-white/5">
                    <SidebarItem icon={<Settings size={20} />} label="الإعدادات الشخصية" />
                    <button className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-black text-zinc-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all mt-4 group">
                        <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                        تسجيل الخروج
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-grow flex flex-col min-w-0">
                {/* Top Header */}
                <header className="bg-white/80 backdrop-blur-md border-b border-zinc-200 sticky top-0 z-30 px-8 py-4">
                    <div className="max-w-7xl mx-auto flex justify-between items-center">
                        <div className="relative w-96 hidden md:block">
                            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ابحث عن محاضرات أو نتائج..."
                                className="w-full h-11 bg-zinc-100 border-none rounded-2xl pr-11 pl-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="w-11 h-11 rounded-2xl bg-zinc-100 flex items-center justify-center text-zinc-600 relative hover:bg-zinc-200 transition-all group">
                                <Bell size={20} className="group-hover:rotate-12 transition-all" />
                                <span className="absolute top-3 left-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
                            </button>

                            <div className="flex items-center gap-4 pr-4 border-r border-zinc-100">
                                <div className="text-left hidden sm:block">
                                    <p className="text-sm font-black text-zinc-900 leading-none mb-1">أحمد محمد علي</p>
                                    <p className="text-[10px] font-black text-emerald-500 uppercase">طالب تمريض متميز</p>
                                </div>
                                <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                                    أ م
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Content */}
                <main className="p-8 lg:p-12 max-w-7xl mx-auto w-full">
                    <AnimatePresence mode="wait">
                        {activeTab === "dashboard" && (
                            <motion.div
                                key="dashboard"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-12"
                            >
                                {/* Welcome Area */}
                                <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
                                    <div className="relative z-10">
                                        <h1 className="text-4xl font-black mb-4 italic">مرحباً بك يا أحمد! 👋</h1>
                                        <p className="text-zinc-400 text-lg font-medium leading-relaxed max-w-xl">
                                            لقد أنجزت 75% من دورة التمريض الأساسي حتى الآن. استمر في هذا الأداء الرائع للوصول للقمة!
                                        </p>
                                        <button className="mt-8 px-10 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                                            متابعة آخر درس
                                            <PlayCircle size={20} />
                                        </button>
                                    </div>
                                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(99,102,241,0.15),transparent_50%)]" />
                                    <Award size={180} className="absolute -bottom-10 -left-10 text-white/5 rotate-12" />
                                </div>

                                {/* Stats Cards */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                    {stats.map((stat, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-zinc-100 group hover:border-primary/20 transition-all"
                                        >
                                            <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                                {stat.icon}
                                            </div>
                                            <div className="text-3xl font-black text-zinc-900 mb-1">{stat.value}</div>
                                            <div className="text-sm font-black text-zinc-400 uppercase tracking-widest">{stat.label}</div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="grid lg:grid-cols-3 gap-10">
                                    {/* Recent Progress */}
                                    <div className="lg:col-span-2 space-y-8">
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-2xl font-black italic">أكمل رحلة تعلمك</h3>
                                            <button
                                                onClick={() => setActiveTab("courses")}
                                                className="text-primary font-black flex items-center gap-1 hover:underline text-sm"
                                            >
                                                عرض جميع الدورات
                                                <ChevronLeft size={18} className="rotate-180" />
                                            </button>
                                        </div>
                                        <div className="space-y-4">
                                            {currentCourses.map((course, i) => (
                                                <div key={i} className="bg-white p-6 rounded-[3rem] border border-zinc-100 shadow-sm flex flex-col md:flex-row items-center gap-8 hover:border-primary/20 transition-all group">
                                                    <div className="w-full md:w-32 h-32 bg-zinc-100 rounded-[2rem] overflow-hidden shrink-0 shadow-lg">
                                                        <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                    </div>
                                                    <div className="flex-grow space-y-4 w-full">
                                                        <div>
                                                            <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase mb-3 inline-block">
                                                                {course.category}
                                                            </span>
                                                            <h4 className="text-xl font-black text-zinc-900">{course.title}</h4>
                                                        </div>
                                                        <div className="flex items-center gap-4">
                                                            <div className="flex-grow h-2 bg-zinc-50 rounded-full overflow-hidden">
                                                                <div
                                                                    className="h-full bg-primary rounded-full transition-all duration-1000"
                                                                    style={{ width: `${course.progress}%` }}
                                                                />
                                                            </div>
                                                            <span className="text-xs font-black text-zinc-900 italic">{course.progress}%</span>
                                                        </div>
                                                    </div>
                                                    <button className="h-14 w-14 rounded-2xl bg-zinc-900 text-white flex items-center justify-center hover:bg-primary transition-all shadow-xl active:scale-90">
                                                        <Play size={20} className="fill-current" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Sidebar: Highlights */}
                                    <div className="space-y-8">
                                        <div className="bg-white p-8 rounded-[3rem] border border-zinc-100 shadow-sm">
                                            <h3 className="text-xl font-black mb-8 italic">تنبيهات هامة 📢</h3>
                                            <div className="space-y-6">
                                                <NotificationItem icon={<AlertCircle className="text-rose-500" />} title="اختبار غداً!" desc="لديك امتحان في أساسيات التمريض الساعة 10 صباحاً." />
                                                <NotificationItem icon={<CheckCircle2 className="text-emerald-500" />} title="تم قبول طلبك" desc="تم قبول انضمامك لمجموعة الرعاية الصحية المتقدمة." />
                                            </div>
                                        </div>

                                        <div className="bg-amber-50 rounded-[3rem] p-8 border border-amber-100 relative overflow-hidden group hover:rotate-2 transition-transform">
                                            <Trophy className="text-amber-500/20 absolute -bottom-4 -right-4 w-24 h-24 rotate-12" />
                                            <h4 className="text-lg font-black text-amber-900 mb-4 italic">طالب متميز! ⭐</h4>
                                            <p className="text-amber-800/70 font-bold text-sm leading-relaxed mb-6">
                                                أحسنت يا أحمد، لقد حصلت على لقب أفضل طالب في الحضور لهذا الأسبوع. واصل التميز!
                                            </p>
                                            <button className="w-full py-4 bg-white text-amber-600 font-black rounded-2xl shadow-xl shadow-amber-200 hover:bg-amber-100 transition-all text-sm">
                                                استعراض الجوائز
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "attendance" && (
                            <motion.div
                                key="attendance"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-8"
                            >
                                <div className="flex justify-between items-end">
                                    <div>
                                        <h2 className="text-3xl font-black text-zinc-900 mb-2 italic text-right">سجل الحضور والغياب 📅</h2>
                                        <p className="text-zinc-500 font-medium italic text-right">متابعة دقيقة لجدول حضورك اليومي في الأكاديمية.</p>
                                    </div>
                                    <div className="bg-white px-6 py-4 rounded-3xl border border-zinc-100 shadow-sm flex gap-8 text-right">
                                        <div>
                                            <div className="text-2xl font-black text-emerald-500">92%</div>
                                            <div className="text-[10px] font-black text-zinc-400 uppercase">نسبة الحضور</div>
                                        </div>
                                        <div className="w-[1px] bg-zinc-100 h-10" />
                                        <div>
                                            <div className="text-2xl font-black text-rose-500">2</div>
                                            <div className="text-[10px] font-black text-zinc-400 uppercase">أيام الغياب</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-[3rem] border border-zinc-100 shadow-sm overflow-hidden">
                                    <table className="w-full text-right">
                                        <thead>
                                            <tr className="bg-zinc-50/50 border-b border-zinc-100">
                                                <th className="px-10 py-6 text-sm font-black text-zinc-400">اليوم والتاريخ</th>
                                                <th className="px-10 py-6 text-sm font-black text-zinc-400">المحاضرة / المقرر</th>
                                                <th className="px-10 py-6 text-sm font-black text-zinc-400 text-center">وقت التحضير</th>
                                                <th className="px-10 py-6 text-sm font-black text-zinc-400 text-left">الحالة</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-50">
                                            {attendanceRecords.map((record, i) => (
                                                <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                                                    <td className="px-10 py-6">
                                                        <div className="flex items-center gap-3">
                                                            <Calendar className="text-zinc-300 w-5 h-5" />
                                                            <span className="font-bold text-zinc-900">{record.date}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-6">
                                                        <span className="font-black text-zinc-700 italic">{record.subject}</span>
                                                    </td>
                                                    <td className="px-10 py-6 text-center font-bold text-zinc-500">{record.time}</td>
                                                    <td className="px-10 py-6 text-left">
                                                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${record.status === 'حاضر' ? 'bg-emerald-100 text-emerald-600' :
                                                            record.status === 'متأخر' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'
                                                            }`}>
                                                            {record.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "exams" && (
                            <motion.div
                                key="exams"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-10"
                            >
                                <div>
                                    <h2 className="text-3xl font-black text-zinc-900 mb-2 italic text-right">الاختبارات والنتائج 🏆</h2>
                                    <p className="text-zinc-500 font-medium italic text-right">استعرض اختباراتك الحالية ونتائج الاختبارات السابقة.</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    {availableExams.map((exam, i) => (
                                        <div key={i} className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-sm relative group hover:border-primary/20 transition-all overflow-hidden text-right">
                                            {exam.status === 'completed' && (
                                                <div className="absolute top-0 left-0 bg-emerald-500 text-white px-8 py-2 rounded-br-[2rem] font-black text-sm italic">
                                                    تم الإنجاز: {exam.score}
                                                </div>
                                            )}

                                            <div className="mb-8">
                                                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6">
                                                    <FileText size={32} />
                                                </div>
                                                <h3 className="text-2xl font-black text-zinc-900 mb-2">{exam.title}</h3>
                                                <div className="flex gap-4 text-sm font-bold text-zinc-400">
                                                    <span className="flex items-center gap-1"><Timer size={14} /> {exam.duration}</span>
                                                    <span className="flex items-center gap-1"><HelpCircle size={14} /> {exam.questions} سؤال</span>
                                                </div>
                                            </div>

                                            <button
                                                disabled={exam.status === 'completed'}
                                                className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 active:scale-95 ${exam.status === 'completed'
                                                    ? 'bg-zinc-50 text-zinc-400 cursor-not-allowed'
                                                    : 'bg-zinc-900 text-white hover:bg-primary shadow-xl'
                                                    }`}
                                            >
                                                {exam.status === 'completed' ? 'تم تسليم الإجابات' : 'ابدأ الاختبار الآن'}
                                                {exam.status !== 'completed' && <Play size={18} className="fill-current" />}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}

// Subcomponents
function SidebarItem({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-black text-sm transition-all group ${active
                ? "bg-primary text-white shadow-2xl shadow-primary/30 scale-105"
                : "text-zinc-500 hover:bg-white/5 hover:text-white"
                }`}
        >
            <span className={`${active ? 'text-white' : 'text-zinc-600 group-hover:text-primary'} transition-colors`}>
                {icon}
            </span>
            {label}
        </button>
    );
}

function NotificationItem({ icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <div className="flex gap-4 p-4 rounded-2xl bg-zinc-50 hover:bg-zinc-100 transition-all cursor-pointer group text-right">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 border border-zinc-100 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <div>
                <h5 className="font-black text-zinc-900 text-sm mb-1">{title}</h5>
                <p className="text-[10px] font-bold text-zinc-500 leading-relaxed italic">{desc}</p>
            </div>
        </div>
    );
}
