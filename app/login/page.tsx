"use client";

import { motion } from "framer-motion";
import { User, Lock, ArrowRight, Home, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { login } = useAuth();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate login
        setTimeout(() => {
            login(email);
            if (email.includes("admin")) {
                router.push("/admin/dashboard");
            } else {
                router.push("/student/dashboard");
            }
        }, 1500);
    };

    const isAdminEmail = email.includes("admin");

    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-full h-[500px] bg-primary/5 -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />

            <Link
                href="/"
                className="absolute top-10 right-10 flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold"
            >
                <Home className="w-5 h-5" />
                العودة للرئيسية
            </Link>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 border border-zinc-100"
            >
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6">
                        {isAdminEmail ? <ShieldCheck className="w-10 h-10" /> : <User className="w-10 h-10" />}
                    </div>
                    <h1 className="text-3xl font-bold text-zinc-900 mb-2">
                        {isAdminEmail ? "دخول الإدارة" : "بوابة الطلاب"}
                    </h1>
                    <p className="text-zinc-500">سجل دخولك للمتابعة</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-700 mr-1 italic">البريد الإلكتروني</label>
                        <div className="relative">
                            <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@academy.com"
                                className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 pl-4 focus:border-primary focus:bg-white outline-none transition-all font-medium text-right dir-ltr"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-zinc-700 mr-1 italic">كلمة المرور</label>
                        <div className="relative">
                            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 pl-4 focus:border-primary focus:bg-white outline-none transition-all font-medium text-right dir-ltr"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-14 bg-primary text-white font-bold text-lg rounded-2xl shadow-xl shadow-primary/30 hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                دخول
                                <ArrowRight className="w-5 h-5 mr-1" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 pt-10 border-t border-zinc-100 text-center text-sm text-zinc-400">
                    <p>للتجربة: استخدم بريد يحتوي على كلمة <span className="text-primary font-bold">admin</span> لدخول الإدارة</p>
                </div>
            </motion.div>
        </div>
    );
}

