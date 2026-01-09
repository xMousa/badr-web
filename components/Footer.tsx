import Link from "next/link";
import { Facebook, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-zinc-50 border-t border-zinc-200 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                                ب
                            </div>
                            <h2 className="text-2xl font-bold text-zinc-900 leading-tight">أكاديمية بدر</h2>
                        </div>
                        <p className="text-zinc-500 text-lg leading-relaxed mb-8 max-w-md">
                            الخيار الأول في مصر لتأهيل الكوادر الصحية المساعدة والتدريب المهني المعتمد. نساعدك في تغيير مسارك المهني وبدء مستقبل أفضل.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-primary hover:text-white transition-all hover:border-primary"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-zinc-900 font-bold text-lg mb-6">روابط سريعة</h3>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-zinc-500 hover:text-primary transition-colors">عن الأكاديمية</Link></li>
                            <li><Link href="#specialties" className="text-zinc-500 hover:text-primary transition-colors">تخصصاتنا</Link></li>
                            <li><Link href="/login" className="text-zinc-500 hover:text-primary transition-colors">بوابة الطلاب</Link></li>
                            <li><Link href="#" className="text-zinc-500 hover:text-primary transition-colors">تواصل معنا</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-zinc-900 font-bold text-lg mb-6">اتصل بنا</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-zinc-500">
                                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                                <span>محافظة البحيرة ، مركز بدر ، عند معمل فتح الله الدور الثاني</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-500">
                                <Phone className="w-5 h-5 text-primary" />
                                <span dir="ltr">01097266505</span>
                            </li>
                            <li className="flex items-center gap-3 text-zinc-500">
                                <Mail className="w-5 h-5 text-primary" />
                                <span>info@badr-academy.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} جميع الحقوق محفوظة لأكاديمية بدر.
                    </p>
                    <div className="flex gap-8 text-sm text-zinc-400">
                        <a href="#" className="hover:text-zinc-600">سياسة الخصوصية</a>
                        <a href="#" className="hover:text-zinc-600">الشروط والأحكام</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
