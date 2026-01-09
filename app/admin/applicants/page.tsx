"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    Users,
    Search,
    Filter,
    Mail,
    Phone,
    Calendar,
    Download,
    Trash2,
    ExternalLink,
    MapPin,
    MessageSquare,
    CheckCircle,
    XCircle,
    Clock
} from "lucide-react";
import { useState } from "react";

export default function ApplicantsManagement() {
    const [applicants, setApplicants] = useState([
        {
            id: "app_1",
            fullName: "محمد إبراهيم حسن",
            country: "القاهرة، مصر",
            email: "m.ibrahim@email.com",
            phone: "01012345678",
            whatsapp: "01012345678",
            alternativePhone: "01122233344",
            date: "2024-01-10 10:30 ص",
            status: "جديد"
        },
        {
            id: "app_2",
            fullName: "أماني محمود علي",
            country: "المنصورة، مصر",
            email: "",
            phone: "01234567890",
            whatsapp: "01234567890",
            alternativePhone: "",
            date: "2024-01-09 04:15 م",
            status: "اتصلنا به"
        },
        {
            id: "app_3",
            fullName: "خالد سعيد محمد",
            country: "أسيوط، مصر",
            email: "khaled@email.com",
            phone: "01555555555",
            whatsapp: "01555555555",
            alternativePhone: "01099999999",
            date: "2024-01-08 09:00 ص",
            status: "تم القبول"
        },
    ]);

    const removeApplicant = (id: string) => {
        setApplicants(applicants.filter(a => a.id !== id));
    };

    const updateStatus = (id: string, newStatus: string) => {
        setApplicants(applicants.map(a => a.id === id ? { ...a, status: newStatus } : a));
    };

    return (
        <div className="space-y-8" dir="rtl">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-right">
                <div>
                    <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">طلبات المتقدمين الجدد 📄</h1>
                    <p className="text-zinc-500 font-medium italic text-lg">مراجعة بيانات الطلاب الذين سجلوا عبر صفحة Register.</p>
                </div>
                <button className="h-14 px-8 rounded-2xl bg-zinc-900 text-white font-black shadow-xl shadow-zinc-200 hover:bg-zinc-800 transition-all flex items-center gap-2">
                    <Download size={20} />
                    تصدير قائمة المتقدمين
                </button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center">
                        <Users size={28} />
                    </div>
                    <div>
                        <div className="text-2xl font-black text-zinc-900">{applicants.length}</div>
                        <p className="text-sm font-bold text-zinc-400">إجمالي المتقدمين</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center">
                        <Clock size={28} />
                    </div>
                    <div>
                        <div className="text-2xl font-black text-zinc-900">{applicants.filter(a => a.status === 'جديد').length}</div>
                        <p className="text-sm font-bold text-zinc-400">بانتظار التواصل</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center">
                        <CheckCircle size={28} />
                    </div>
                    <div>
                        <div className="text-2xl font-black text-zinc-900">{applicants.filter(a => a.status === 'تم القبول').length}</div>
                        <p className="text-sm font-bold text-zinc-400">تم قبولهم</p>
                    </div>
                </div>
            </div>

            {/* Grid List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
                <AnimatePresence mode="popLayout">
                    {applicants.map((applicant, i) => (
                        <motion.div
                            key={applicant.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, x: 20 }}
                            transition={{ delay: i * 0.05 }}
                            className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm group hover:border-primary/20 transition-all relative overflow-hidden"
                        >
                            {/* Status Ribbon */}
                            <div className={`absolute top-0 left-8 px-4 py-2 rounded-b-2xl text-[10px] font-black uppercase text-white shadow-lg ${applicant.status === 'جديد' ? 'bg-amber-500 shadow-amber-500/20' :
                                    applicant.status === 'اتصلنا به' ? 'bg-blue-500 shadow-blue-500/20' :
                                        'bg-emerald-500 shadow-emerald-500/20'
                                }`}>
                                {applicant.status}
                            </div>

                            <div className="flex flex-col md:flex-row gap-8 items-start text-right">
                                <div className="w-20 h-20 bg-primary/5 rounded-[2rem] flex items-center justify-center text-primary text-2xl font-black uppercase shrink-0">
                                    {applicant.fullName[0]}
                                </div>

                                <div className="flex-grow space-y-4">
                                    <div>
                                        <h3 className="text-2xl font-black text-zinc-900 italic leading-none mb-2">{applicant.fullName}</h3>
                                        <div className="flex items-center gap-2 text-zinc-400 font-bold text-sm">
                                            <MapPin size={16} />
                                            {applicant.country}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <DetailItem icon={<Phone className="text-indigo-500" />} label="الهاتف" value={applicant.phone} />
                                            <DetailItem icon={<MessageSquare className="text-emerald-500" />} label="واتساب" value={applicant.whatsapp} />
                                        </div>
                                        <div className="space-y-3">
                                            <DetailItem icon={<Mail className="text-amber-500" />} label="البريد" value={applicant.email || "غير متوفر"} />
                                            <DetailItem icon={<Phone className="text-zinc-400" />} label="رقم إضافي" value={applicant.alternativePhone || "لا يوجد"} />
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-zinc-50 flex flex-wrap justify-between items-center gap-4">
                                        <div className="flex items-center gap-2 text-zinc-400 text-xs font-bold italic">
                                            <Calendar size={14} />
                                            سجل في: {applicant.date}
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => updateStatus(applicant.id, 'اتصلنا به')}
                                                className="h-10 px-4 rounded-xl bg-blue-50 text-blue-600 font-black text-xs hover:bg-blue-500 hover:text-white transition-all"
                                            >
                                                تحديث للتواصل
                                            </button>
                                            <button
                                                onClick={() => updateStatus(applicant.id, 'تم القبول')}
                                                className="h-10 px-4 rounded-xl bg-emerald-50 text-emerald-600 font-black text-xs hover:bg-emerald-500 hover:text-white transition-all"
                                            >
                                                قبول مؤقت
                                            </button>
                                            <button
                                                onClick={() => removeApplicant(applicant.id)}
                                                className="h-10 w-10 flex items-center justify-center rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

function DetailItem({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center shrink-0">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-[10px] font-bold text-zinc-400 uppercase leading-none mb-1">{label}</p>
                <p className="text-xs font-black text-zinc-700 truncate">{value}</p>
            </div>
        </div>
    );
}
