"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "Güneş paneli kurulumu ne kadar sürer?",
    answer: "Projenin büyüklüğüne göre değişmekle birlikte, standart bir ev kurulumu 1-3 gün, endüstriyel çatı kurulumları ise yasal süreçler hariç 2-4 hafta içerisinde tamamlanmaktadır.",
  },
  {
    question: "Şarj istasyonu kurulumu nasıl yapılır?",
    answer: "Öncelikle uzman ekibimiz yerinde ücretsiz keşif yapar. Elektrik altyapınızın uygunluğu kontrol edildikten sonra, ihtiyacınıza en uygun AC veya DC şarj cihazı seçilir ve aynı gün içerisinde montajı yapılarak devreye alınır.",
  },
  {
    question: "Elektrik projesi çizimi ne kadar sürer?",
    answer: "Tesisin veya konutun büyüklüğüne göre değişmekle birlikte, ortalama bir elektrik projesi 3-7 iş günü içerisinde hazırlanıp ilgili kurumlara onaya sunulmaktadır.",
  },
  {
    question: "Keşif hizmetiniz ücretsiz mi?",
    answer: "Evet, projelendirme öncesi yerinde yaptığımız tüm fizibilite ve keşif çalışmalarımız tamamen ücretsizdir.",
  },
  {
    question: "Hangi bölgelere hizmet veriyorsunuz?",
    answer: "Merkezimiz İstanbul'da olmak üzere, Türkiye'nin 81 iline proje, taahhüt ve kurulum hizmeti sağlamaktayız.",
  },
  {
    question: "Sistemlerin garanti süresi nedir?",
    answer: "Kullandığımız güneş panellerinde 12-15 yıl ürün, 25 yıl performans garantisi bulunmaktadır. Kurulum işçiliğimiz 2 yıl, inverter ve şarj istasyonları cihaz türüne göre 2-5 yıl garantilidir.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="sss" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          <div>
            <SectionTitle
              title="Sıkça Sorulan Sorular"
              subtitle="MERAK EDİLENLER"
              align="left"
            />
            <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
              Hizmetlerimiz, kurulum süreçlerimiz ve aklınıza takılan diğer tüm konular hakkında detaylı bilgilere buradan ulaşabilirsiniz. Başka bir sorunuz varsa bizimle doğrudan iletişime geçmekten çekinmeyin.
            </p>
            
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1620025586611-d0072124ee7a?q=80&w=2070&auto=format&fit=crop"
                alt="Teknik Ekip Destek"
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={cn(
                  "border rounded-xl overflow-hidden transition-colors duration-300",
                  openIndex === idx ? "bg-card border-primary/20 shadow-md" : "bg-card/50 border-border hover:border-primary/20"
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="flex items-center justify-between w-full p-5 md:p-6 text-left focus:outline-none"
                >
                  <span className="font-semibold text-base md:text-lg pr-4">{faq.question}</span>
                  <div className={cn(
                    "shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                    openIndex === idx ? "bg-accent text-white rotate-180" : "bg-secondary text-primary"
                  )}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 md:px-6 pb-6 text-foreground/70 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
