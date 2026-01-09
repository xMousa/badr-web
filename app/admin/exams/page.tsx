"use client";

import { motion } from "framer-motion";
import {
    Trophy,
    FileCheck,
    Timer,
    Users,
    ArrowRight,
    Plus,
    Search,
    CheckCircle2,
    XCircle,
    HelpCircle,
    BarChart3
} from "lucide-react";
import Link from "next/link";

export default function ExamsManagement() {
    const recentExams = [
        { title: "اختبار أساسيات التمريض الميداني", students: 156, avgScore: "88%", date: "منذ يومين", status: "مكتمل" },
        { title: "التقييم الدوري لرعاية المسنين", students: 42, avgScore: "92%", date: "منذ 4 أيام", status: "مكتمل" },
        { title: "اختبار الإسعافات السريع", students: 12, avgScore: "0%", date: "اليوم", status: "جاري الآن" },
    ];

    return (
        <div className="space-y-12 text-right" dir="rtl">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">النتائج والشهادات 🏆</h1>
                    <p className="text-zinc-500 font-medium italic">إدارة الاختبارات الإلكترونية، إصدار الشهادات المعتمدة، ومتابعة درجات الطلاب.</p>
                </div>
                <Link href="/admin/exams/create" className="h-16 px-10 rounded-[2rem] bg-indigo-600 text-white font-black shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 hover:scale-105 transition-all flex items-center gap-2">
                    <Plus size={24} />
                    إنشاء اختبار جديد
                </Link>
            </div>

            {/* Stats Summary Area */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mb-4">
                        <Trophy className="text-amber-500 w-6 h-6" />
                    </div>
                    <div className="text-2xl font-black text-zinc-900">452</div>
                    <div className="text-xs font-black text-zinc-400 uppercase tracking-widest mt-1">شهادة صادرة</div>
                </div>
                <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4">
                        <CheckCircle2 className="text-emerald-500 w-6 h-6" />
                    </div>
                    <div className="text-2xl font-black text-zinc-900">92%</div>
                    <div className="text-xs font-black text-zinc-400 uppercase tracking-widest mt-1">نسبة النجاح</div>
                </div>
                <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                        <Users className="text-blue-500 w-6 h-6" />
                    </div>
                    <div className="text-2xl font-black text-zinc-900">1.2k</div>
                    <div className="text-xs font-black text-zinc-400 uppercase tracking-widest mt-1">اختبار مقدم</div>
                </div>
                <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                        <BarChart3 className="text-indigo-500 w-6 h-6" />
                    </div>
                    <div className="text-2xl font-black text-zinc-900">+15%</div>
                    <div className="text-xs font-black text-zinc-400 uppercase tracking-widest mt-1">تحسن الأداء</div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-10">
                {/* Recent Exams List */}
                <div className="bg-white rounded-[3rem] p-10 border border-zinc-100 shadow-sm">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-black italic">آخر الاختبارات</h3>
                        <div className="relative w-48">
                            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                            <input type="text" placeholder="بحث التقييم..." className="w-full h-10 bg-zinc-50 border-none rounded-xl pr-9 pl-3 text-xs outline-none focus:ring-1 focus:ring-indigo-600/20" />
                        </div>
                    </div>

                    <div className="space-y-6">
                        {recentExams.map((exam, i) => (
                            <div key={i} className="group p-6 rounded-3xl bg-zinc-50 flex items-center justify-between hover:bg-zinc-100 transition-all cursor-pointer">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-white rounded-2xl border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-indigo-600 group-hover:border-indigo-600/20 transition-all">
                                        <FileCheck size={28} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-zinc-900 mb-1">{exam.title}</h4>
                                        <div className="flex items-center gap-4 text-xs font-bold text-zinc-400">
                                            <span className="flex items-center gap-1"><Users size={14} /> {exam.students} طالب</span>
                                            <span className="flex items-center gap-1"><Timer size={14} /> {exam.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-left">
                                    <div className={`text-xl font-black mb-1 ${exam.status === 'جاري الآن' ? 'text-indigo-500 animate-pulse' : 'text-zinc-900'}`}>{exam.status === 'جاري الآن' ? 'نشط' : exam.avgScore}</div>
                                    <div className="text-[10px] font-black uppercase text-zinc-400">{exam.status === 'جاري الآن' ? 'بانتظار النتائج' : 'متوسط الدرجات'}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full py-4 mt-8 bg-zinc-900 text-white font-black rounded-2xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 shadow-xl shadow-zinc-200">
                        عرض جميع السجلات
                        <ArrowRight size={20} className="rotate-180" />
                    </button>
                </div>

                {/* Right Sidebar: Quick Actions & Help */}
                <div className="space-y-8">
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-black mb-6">إصدار الشهادات 📄</h3>
                            <p className="text-indigo-100 mb-10 leading-relaxed font-medium">
                                يمكنك الآن إصدار شهادات الدفعة العاشرة آلياً وإرسالها عبر البريد الإلكتروني للطلاب الناجحين بضغطة واحدة.
                            </p>
                            <button className="w-full py-4 bg-white text-indigo-600 font-black rounded-2xl shadow-xl hover:bg-indigo-50 transition-all">
                                تفعيل الإصدار الآلي
                            </button>
                        </div>
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    </div>

                    <div className="bg-white rounded-[3rem] p-10 border border-zinc-100 shadow-sm">
                        <h3 className="text-xl font-black mb-10 italic">تحديات الطلاب</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                                    <XCircle className="text-rose-500" size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-zinc-900 mb-1">صعوبة في السؤال 12</h4>
                                    <p className="text-xs text-zinc-500 font-medium">أكثر من 40% من الطلاب أخطأوا في الإجابة على هذا السؤال في اختبار التمريض.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                    <HelpCircle className="text-blue-500" size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-zinc-900 mb-1">طلبات مراجعة نتائج</h4>
                                    <p className="text-xs text-zinc-500 font-medium">هناك 5 طلبات جديدة لمراجعة الاختبار الأخير من طلاب الفرع الثالث.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
