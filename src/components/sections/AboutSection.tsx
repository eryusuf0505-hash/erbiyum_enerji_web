"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Shield, Zap, Settings, ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";

const FEATURES = [
  { icon: Shield, title: "Güvenilir Hizmet", desc: "Uluslararası standartlarda sertifikalı kurulum" },
  { icon: Zap, title: "Yüksek Verimlilik", desc: "Son teknoloji paneller ile maksimum üretim" },
  { icon: Settings, title: "Teknik Servis", desc: "7/24 kesintisiz bakım ve destek hizmeti" },
  { icon: CheckCircle2, title: "Anahtar Teslim", desc: "Projelendirmeden kuruluma tüm süreçler bizde" },
];

export function AboutSection() {
  return (
    <section id="hakkimizda" className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Images */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1974&auto=format&fit=crop"
                alt="Kurumsal Ekip ve Güneş Paneli"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 z-20 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl max-w-xs border border-primary-foreground/10"
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold text-accent">10+</span>
                <div>
                  <p className="font-semibold text-lg leading-tight">Yıllık</p>
                  <p className="text-primary-foreground/70">Sektör Deneyimi</p>
                </div>
              </div>
            </motion.div>
            
            {/* Background Decoration */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/20 rounded-full blur-3xl -z-10" />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              title="Geleceğe Değer Katan Enerji Çözümleri"
              subtitle="HAKKIMIZDA"
              align="left"
              className="mb-8"
            />
            
            <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
              Erbiyum Enerji olarak, yenilenebilir enerji sektöründe yılların verdiği tecrübe ile yenilikçi çözümler sunuyoruz. Güneş enerjisi sistemleri, solar panel kurulumu, elektrik projelendirme ve EV şarj istasyonları alanlarında uzman kadromuzla yanınızdayız.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {FEATURES.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-primary">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-sm text-foreground/70 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button className="group">
              Hakkımızda Daha Fazla
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
