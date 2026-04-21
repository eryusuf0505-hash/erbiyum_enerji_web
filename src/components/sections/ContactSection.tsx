"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Get form data
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    // Create WhatsApp message text
    const text = `*Yeni Teklif Talebi (Erbiyum Enerji)*\n\n*Ad/Firma:* ${name}\n*Telefon:* ${phone}\n*E-Posta:* ${email || "Belirtilmedi"}\n*İlgilenilen Hizmet:* ${service}\n\n*Mesaj:* ${message}`;
    const encodedText = encodeURIComponent(text);
    
    // Target WhatsApp number
    const targetNumber = "905074212890";

    // Simulate small delay for UX, then redirect
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.open(`https://wa.me/${targetNumber}?text=${encodedText}`, "_blank");
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 800);
  };

  return (
    <section id="iletisim" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle
          title="Bizimle İletişime Geçin"
          subtitle="İLETİŞİM & TEKLİF"
          align="center"
        />

        <div className="grid lg:grid-cols-5 gap-12 mt-12">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl h-full flex flex-col">
              <h3 className="text-2xl font-bold mb-6">İletişim Bilgileri</h3>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                Projeleriniz için ücretsiz keşif talebinde bulunmak veya hizmetlerimiz hakkında detaylı bilgi almak için bize ulaşın.
              </p>

              <div className="flex flex-col gap-6 flex-grow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Adres</h4>
                    <p className="text-primary-foreground/70 text-sm">
                      Yakupabdal, 06705 Çankaya/Ankara
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Telefon</h4>
                    <p className="text-primary-foreground/70 text-sm">+90 (507) 421 28 90 (WhatsApp & Çağrı)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">E-Posta</h4>
                    <p className="text-primary-foreground/70 text-sm">yasiner1997@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 bg-card border border-border p-8 rounded-2xl shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-2">Hemen Teklif Alın</h3>
            <p className="text-foreground/60 mb-8">
              Aşağıdaki formu doldurarak bize ulaşın. Uzman ekibimiz en kısa sürede size dönüş yapacaktır.
            </p>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center text-center py-16 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-200 dark:border-green-900/30"
                >
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-500" />
                  </div>
                  <h4 className="text-2xl font-bold text-green-800 dark:text-green-400 mb-2">
                    Talebiniz Alındı!
                  </h4>
                  <p className="text-green-700 dark:text-green-500/80 max-w-md">
                    Mesajınız başarıyla iletildi. İlgili birimimiz en kısa sürede sizinle iletişime geçecektir.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-8 border-green-200 text-green-700 hover:bg-green-100 dark:border-green-900/50 dark:text-green-400 dark:hover:bg-green-900/30"
                    onClick={() => setIsSuccess(false)}
                  >
                    Yeni Mesaj Gönder
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground/80">Ad Soyad / Firma Ünvanı *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full h-12 px-4 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="Adınızı giriniz"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground/80">Telefon Numarası *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full h-12 px-4 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground/80">E-Posta Adresi</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full h-12 px-4 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="ornek@firma.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-foreground/80">İlgilendiğiniz Hizmet *</label>
                    <select
                      id="service"
                      name="service"
                      required
                      className="w-full h-12 px-4 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Lütfen seçiniz</option>
                      <option value="ges">Güneş Enerji Sistemleri (Çatı/Arazi)</option>
                      <option value="ev">EV Şarj İstasyonları</option>
                      <option value="elektrik">Elektrik Proje ve Taahhüt</option>
                      <option value="bakim">Bakım ve Teknik Servis</option>
                      <option value="diger">Diğer</option>
                    </select>
                  </div>
                  
                  <div className="md:col-span-2 space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground/80">Mesajınız *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full p-4 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                      placeholder="Proje detaylarınızı veya sorularınızı buraya yazabilirsiniz..."
                    />
                  </div>
                  
                  <div className="md:col-span-2 flex justify-end">
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full md:w-auto min-w-[200px]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Gönderiliyor...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          Gönder
                          <Send className="w-4 h-4" />
                        </div>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
