"use client";

import { motion } from "framer-motion";
import {
    Settings,
    Bell,
    Shield,
    Globe,
    Database,
    Mail,
    Save,
    Lock,
    Smartphone,
    CheckCircle2
} from "lucide-react";
import { useState } from "react";

export default function AdminSettings() {
    const [activeSection, setActiveSection] = useState("general");

    return (
        <div className="space-y-12 text-right" dir="rtl">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">إعدادات النظام ⚙️</h1>
                <p className="text-zinc-500 font-medium italic">التحكم في المنصة، التنبيهات، والأمن والخصوصية.</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-10">
                {/* Settings Navigation */}
                <div className="lg:col-span-1 space-y-2">
                    <SettingsNavItem
                        icon={<Settings size={20} />}
                        label="الإعدادات العامة"
                        active={activeSection === "general"}
                        onClick={() => setActiveSection("general")}
                    />
                    <SettingsNavItem
                        icon={<Bell size={20} />}
                        label="التنبيهات"
                        active={activeSection === "notifications"}
                        onClick={() => setActiveSection("notifications")}
                    />
                    <SettingsNavItem
                        icon={<Shield size={20} />}
                        label="الأمن والصلاحيات"
                        active={activeSection === "security"}
                        onClick={() => setActiveSection("security")}
                    />
                    <SettingsNavItem
                        icon={<Globe size={20} />}
                        label="أكاديمية أونلاين"
                        active={activeSection === "online"}
                        onClick={() => setActiveSection("online")}
                    />
                    <SettingsNavItem
                        icon={<Database size={20} />}
                        label="النسخ الاحتياطي"
                        active={activeSection === "backup"}
                        onClick={() => setActiveSection("backup")}
                    />
                </div>

                {/* Settings Content */}
                <div className="lg:col-span-3 bg-white rounded-[3rem] p-10 border border-zinc-100 shadow-sm space-y-12">
                    {activeSection === "general" && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-900 mr-1 italic">اسم الأكاديمية (بالعربية)</label>
                                    <input
                                        type="text"
                                        defaultValue="أكاديمية بدر التخصصي"
                                        className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-5 outline-none focus:border-primary transition-all font-bold"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-900 mr-1 italic">اسم الأكاديمية (بالإنجليزية)</label>
                                    <input
                                        type="text"
                                        defaultValue="Badr Specialised Academy"
                                        className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-5 outline-none focus:border-primary transition-all font-bold"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-900 mr-1 italic">البريد الإلكتروني الرسمي</label>
                                    <input
                                        type="email"
                                        defaultValue="info@badr-academy.com"
                                        className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-5 outline-none focus:border-primary transition-all font-bold"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-900 mr-1 italic">رقم التواصل الأساسي</label>
                                    <input
                                        type="text"
                                        defaultValue="01090000000"
                                        className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl px-5 outline-none focus:border-primary transition-all font-bold"
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-black text-zinc-900 mr-1 italic">وصف الأكاديمية (SEO)</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-zinc-50 border border-zinc-100 rounded-[2rem] p-6 outline-none focus:border-primary transition-all font-medium leading-relaxed"
                                    defaultValue="أكاديمية بدر التخصصي للتدريب والتأهيل المهني - تحت إشراف د. محمود صبحي. متخصصون في تأهيل مساعدي الخدمات الصحية والمعاونين الصحيين في جمهورية مصر العربية."
                                />
                            </div>

                            <div className="pt-6 border-t border-zinc-50 flex justify-end">
                                <button className="h-14 px-10 bg-zinc-900 text-white font-black rounded-2xl shadow-xl shadow-zinc-200 hover:bg-zinc-800 transition-all flex items-center gap-3">
                                    <Save size={20} />
                                    حفظ جميع التغييرات
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {activeSection === "security" && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                            <div className="bg-rose-50 border border-rose-100 p-8 rounded-[2rem] text-rose-700">
                                <div className="flex items-center gap-3 mb-4">
                                    <Shield className="w-6 h-6" />
                                    <h4 className="font-black text-lg italic">منطقة الأمان المتقدمة</h4>
                                </div>
                                <p className="text-sm font-medium leading-relaxed italic opacity-80">
                                    تأكد من تحديث صلاحيات الوصول دورياً. يوصى بتفعيل خاصية التحقق بخطوتين لجميع حسابات الإدارة.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <SecurityToggleItem
                                    icon={<Lock size={20} />}
                                    title="تشفير بيانات الطلاب"
                                    desc="تفعيل التشفير المتقدم (End-to-End Encryption) لجميع بيانات الطلاب الشخصية."
                                    enabled
                                />
                                <SecurityToggleItem
                                    icon={<Smartphone size={20} />}
                                    title="التحقق بخطوتين (2FA)"
                                    desc="طلب رمز التحقق المرسل للجوال عند الدخول للوحة الإدارة."
                                    enabled={false}
                                />
                                <SecurityToggleItem
                                    icon={<Mail size={20} />}
                                    title="تنبيهات الدخول الجديدة"
                                    desc="إرسال رسالة بريدية عند دخول أي حساب إدارة من جهاز متصفح جديد."
                                    enabled
                                />
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SettingsNavItem({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-sm transition-all text-right ${active
                    ? "bg-zinc-900 text-white shadow-xl shadow-zinc-200"
                    : "text-zinc-500 hover:bg-white hover:text-zinc-900 hover:shadow-sm"
                }`}
        >
            {icon}
            {label}
        </button>
    );
}

function SecurityToggleItem({ icon, title, desc, enabled }: { icon: any, title: string, desc: string, enabled: boolean }) {
    return (
        <div className="flex items-center justify-between p-6 rounded-[2rem] bg-zinc-50 border border-zinc-100 hover:bg-white hover:shadow-sm transition-all group">
            <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                    {icon}
                </div>
                <div className="text-right">
                    <h4 className="font-bold text-zinc-900 text-sm mb-1">{title}</h4>
                    <p className="text-[10px] text-zinc-500 font-bold italic">{desc}</p>
                </div>
            </div>
            <button className={`w-14 h-8 rounded-full relative transition-all ${enabled ? 'bg-primary' : 'bg-zinc-200'}`}>
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${enabled ? 'left-1' : 'right-1'}`} />
            </button>
        </div>
    );
}
