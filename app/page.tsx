import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specialties from "@/components/Specialties";
import DirectorSection from "@/components/DirectorSection";
import GraduatesSection from "@/components/GraduatesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Specialties />
      <DirectorSection />
      <GraduatesSection />

      {/* Dynamic CTA Section */}
      <section id="apply" className="py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8">هل أنت مستعد لبدء مسارك المهني؟</h2>
          <p className="text-xl text-white/80 mb-12">
            انضم إلى مئات الطلاب الناجحين وابدأ رحلتك في تعلم التمريض والخدمات الصحية المساعدة الآن.
          </p>
          <button className="px-12 py-5 bg-white text-primary font-bold text-xl rounded-2xl hover:bg-zinc-100 transition-all shadow-2xl active:scale-95">
            سجل اهتمامك الآن
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

