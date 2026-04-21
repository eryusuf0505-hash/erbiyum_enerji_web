"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { ArrowRight, X, CheckCircle2 } from "lucide-react";
import { SERVICES_DATA, ServiceDetail } from "@/data/services";

const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedService]);

  // Close modal when clicking outside or pressing Escape
  const handleClose = () => setSelectedService(null);

  return (
    <section id="hizmetler" className="py-24 bg-secondary/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle
          title="Profesyonel Hizmetlerimiz"
          subtitle="NE YAPIYORUZ"
          align="center"
        />

        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES_DATA.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariant}
                onClick={() => setSelectedService(service)}
                className="bg-card text-card-foreground rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  {service.desc}
                </p>
                
                <div className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                  Detaylı İncele
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-card rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Kapat"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>

              {/* Scrollable Content Area */}
              <div className="overflow-y-auto overflow-x-hidden p-6 md:p-10 custom-scrollbar">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row gap-8 mb-12">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-medium mb-4">
                      <selectedService.icon className="w-4 h-4" />
                      <span>Hizmet Detayı</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                      {selectedService.title}
                    </h2>
                    <p className="text-lg text-foreground/80 leading-relaxed">
                      {selectedService.longDesc}
                    </p>
                  </div>
                  
                  {/* Stats Grid */}
                  <div className="md:w-1/3 grid grid-cols-2 gap-4">
                    {selectedService.stats.map((stat, i) => (
                      <div key={i} className="bg-secondary/50 p-4 rounded-xl border border-border">
                        <div className="text-sm text-foreground/60 mb-1">{stat.label}</div>
                        <div className="text-lg font-bold text-primary">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 mb-12">
                  {/* Left Column */}
                  <div className="space-y-10">
                    <section>
                      <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        Nasıl Çalışır?
                      </h3>
                      <p className="text-foreground/70 leading-relaxed">
                        {selectedService.howItWorks}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-4">Kurulum Süreci</h3>
                      <ul className="space-y-3">
                        {selectedService.installationProcess.map((step, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold mt-0.5">
                              {i + 1}
                            </span>
                            <span className="text-foreground/80">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-4">Kullanılan Ekipmanlar</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedService.equipment.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-foreground/80 bg-secondary/30 p-2 rounded-lg border border-border/50">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-10">
                    <section>
                      <h3 className="text-xl font-bold mb-4">Sistem Tipleri</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.systemTypes.map((type, i) => (
                          <span key={i} className="px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-sm font-medium text-primary">
                            {type}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-4">Avantajları</h3>
                      <ul className="space-y-3">
                        {selectedService.advantages.map((adv, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                            <span className="text-foreground/80">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-xl font-bold mb-4">Kullanım Alanları</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.usageAreas.map((area, i) => (
                          <span key={i} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-md text-sm">
                            {area}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>

                {/* Image Gallery */}
                <section className="mb-12">
                  <h3 className="text-2xl font-bold mb-6">Örnek Projeler / Görseller</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedService.images.map((img, i) => (
                      <div key={i} className="relative aspect-video rounded-xl overflow-hidden group">
                        <img 
                          src={img} 
                          alt={`${selectedService.title} görsel ${i+1}`} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                      </div>
                    ))}
                  </div>
                </section>

              </div>

              {/* Sticky Footer CTA */}
              <div className="bg-secondary/50 border-t border-border p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                <div>
                  <h4 className="font-bold text-lg">Bu hizmetle ilgileniyor musunuz?</h4>
                  <p className="text-sm text-foreground/60">Projeniz için ücretsiz keşif ve maliyet analizi isteyin.</p>
                </div>
                <div className="flex gap-4 w-full sm:w-auto">
                  <Button variant="outline" onClick={handleClose} className="flex-1 sm:flex-none">Kapat</Button>
                  <Button variant="accent" className="flex-1 sm:flex-none" asChild>
                    <a href="#iletisim" onClick={handleClose}>Teklif Al</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
