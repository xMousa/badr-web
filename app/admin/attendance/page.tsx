"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    XCircle,
    Clock,
    Calendar as CalendarIcon,
    Search,
    Filter,
    Users,
    Briefcase,
    ChevronLeft,
    ChevronRight,
    Save,
    Loader2
} from "lucide-react";
import { useState } from "react";

type AttendanceStatus = "present" | "absent" | "late" | "none";

interface Person {
    id: string;
    name: string;
    role: string;
    avatar?: string;
    status: AttendanceStatus;
}

export default function AttendanceManagement() {
    const [activeTab, setActiveTab] = useState<"students" | "staff">("students");
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [students, setStudents] = useState<Person[]>([
        { id: "s1", name: "محمود حسن علي", role: "مساعد تمريض", status: "none" },
        { id: "s2", name: "سارة خالد إبراهيم", role: "مساعد تمريض", status: "none" },
        { id: "s3", name: "أحمد سيد محمد", role: "رعاية مسنين", status: "none" },
        { id: "s4", name: "هبة الله مجدي", role: "معاون صحي", status: "none" },
        { id: "s5", name: "ياسين عمر", role: "مساعد تمريض", status: "none" },
    ]);

    const [staff, setStaff] = useState<Person[]>([
        { id: "w1", name: "د. هاني شاكر", role: "محاضر تمريض", status: "none" },
        { id: "w2", name: "أ. منى أحمد", role: "شؤون طلاب", status: "none" },
        { id: "w3", name: "عم محمد", role: "خدمات معاونة", status: "none" },
        { id: "w4", name: "م. إسلام رأفت", role: "دعم فني", status: "none" },
    ]);

    const updateStatus = (id: string, status: AttendanceStatus) => {
        if (activeTab === "students") {
            setStudents(students.map(s => s.id === id ? { ...s, status } : s));
        } else {
            setStaff(staff.map(s => s.id === id ? { ...s, status } : s));
        }
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }, 1500);
    };

    const currentList = activeTab === "students" ? students : staff;

    return (
        <div className="space-y-10 text-right" dir="rtl">
            {/* Success Toast */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-black italic"
                    >
                        <CheckCircle2 size={24} />
                        تم حفظ كشف الحضور بنجاح!
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">نظام الحضور والغياب 📅</h1>
                    <p className="text-zinc-500 font-medium italic text-lg text-right">متابعة وتسجيل حضور الطلاب والموظفين يومياً.</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-zinc-100 shadow-sm">
                    <button
                        onClick={() => setActiveTab("students")}
                        className={`px-8 py-3 rounded-xl font-black transition-all flex items-center gap-2 ${activeTab === "students" ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-zinc-400 hover:bg-zinc-50'}`}
                    >
                        <Users size={20} />
                        الطلاب
                    </button>
                    <button
                        onClick={() => setActiveTab("staff")}
                        className={`px-8 py-3 rounded-xl font-black transition-all flex items-center gap-2 ${activeTab === "staff" ? 'bg-zinc-900 text-white shadow-lg' : 'text-zinc-400 hover:bg-zinc-50'}`}
                    >
                        <Briefcase size={20} />
                        الموظفين
                    </button>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="bg-white p-6 rounded-[2.5rem] border border-zinc-100 shadow-sm flex flex-col md:flex-row justify-between gap-6">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="relative">
                        <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="h-14 pr-12 pl-6 bg-zinc-50 border-none rounded-2xl font-bold text-zinc-700 outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                        />
                    </div>
                    <div className="relative w-64">
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="بحث بالاسم..."
                            className="w-full h-14 pr-11 pl-4 bg-zinc-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="px-6 h-14 rounded-2xl bg-zinc-50 flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                            <span className="text-sm font-black text-zinc-600">{currentList.filter(p => p.status === 'present').length} حاضر</span>
                        </div>
                        <div className="flex items-center gap-2 border-r border-zinc-200 pr-6">
                            <div className="w-3 h-3 rounded-full bg-rose-500" />
                            <span className="text-sm font-black text-zinc-600">{currentList.filter(p => p.status === 'absent').length} غائب</span>
                        </div>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="h-14 px-8 rounded-2xl bg-primary text-white font-black shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all flex items-center gap-2 active:scale-95 disabled:opacity-70"
                    >
                        {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        حفظ الكشف
                    </button>
                </div>
            </div>

            {/* Attendance List */}
            <div className="bg-white rounded-[3rem] border border-zinc-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto text-right">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-zinc-50/50 border-b border-zinc-100">
                                <th className="px-10 py-6 text-sm font-black text-zinc-400 uppercase tracking-widest">الاسم والبيانات</th>
                                <th className="px-10 py-6 text-sm font-black text-zinc-400 uppercase tracking-widest">التخصص / المسمى</th>
                                <th className="px-10 py-6 text-sm font-black text-zinc-400 uppercase tracking-widest text-left">تسجيل الحالة</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-50">
                            <AnimatePresence mode="popLayout">
                                {currentList.map((person, i) => (
                                    <motion.tr
                                        key={person.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group hover:bg-zinc-50/80 transition-all"
                                    >
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white text-lg ${activeTab === 'students' ? 'bg-primary' : 'bg-zinc-900'}`}>
                                                    {person.name[0]}
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-zinc-900 leading-none mb-2">{person.name}</h4>
                                                    <p className="text-xs text-zinc-400 font-bold italic">ID: {person.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <span className={`px-4 py-1.5 rounded-xl text-xs font-black ${activeTab === 'students' ? 'bg-blue-50 text-blue-600' : 'bg-zinc-100 text-zinc-600'}`}>
                                                {person.role}
                                            </span>
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex items-center justify-end gap-3 text-left">
                                                <button
                                                    onClick={() => updateStatus(person.id, 'present')}
                                                    className={`h-12 px-6 rounded-2xl font-black text-sm flex items-center gap-2 transition-all ${person.status === 'present' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-zinc-50 text-zinc-400 hover:bg-emerald-50 hover:text-emerald-500'
                                                        }`}
                                                >
                                                    <CheckCircle2 size={18} />
                                                    حاضر
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(person.id, 'absent')}
                                                    className={`h-12 px-6 rounded-2xl font-black text-sm flex items-center gap-2 transition-all ${person.status === 'absent' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-zinc-50 text-zinc-400 hover:bg-rose-50 hover:text-rose-500'
                                                        }`}
                                                >
                                                    <XCircle size={18} />
                                                    غائب
                                                </button>
                                                <button
                                                    onClick={() => updateStatus(person.id, 'late')}
                                                    className={`h-12 px-6 rounded-2xl font-black text-sm flex items-center gap-2 transition-all ${person.status === 'late' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'bg-zinc-50 text-zinc-400 hover:bg-amber-50 hover:text-amber-500'
                                                        }`}
                                                >
                                                    <Clock size={18} />
                                                    متأخر
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
