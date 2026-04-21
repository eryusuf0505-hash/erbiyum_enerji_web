"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Star, Quote, Plus, X, Trash2 } from "lucide-react";
import { getComments, addComment, deleteComment, type Testimonial } from "@/actions/comments";

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: "", company: "", text: "", rating: 5 });
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Admin yetki kontrolü
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("yonetici") === "aktif") {
        localStorage.setItem("erbiyum_admin_token", "true");
        // URL'yi temizle ki kopyalayıp birine atarsa yetki vermesin
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, document.title, cleanUrl);
        setIsAdmin(true);
      } else if (localStorage.getItem("erbiyum_admin_token") === "true") {
        setIsAdmin(true);
      }
    }

    async function loadComments() {
      const data = await getComments();
      setTestimonials(data);
      setIsLoading(false);
    }
    loadComments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.text) return;
    
    setIsSubmitting(true);

    const result = await addComment({
      name: newReview.name,
      company: newReview.company,
      text: newReview.text,
      rating: newReview.rating,
    });

    if (result.success && result.comment) {
      setTestimonials([result.comment, ...testimonials]);
      setNewReview({ name: "", company: "", text: "", rating: 5 });
      setIsModalOpen(false);
    } else {
      alert("Yorum eklenirken bir hata oluştu. Lütfen tekrar deneyin.");
    }
    
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!isAdmin) return;

    // Yönetici onayı alındığı için şifresiz ve doğrudan silme yapıyoruz
    const result = await deleteComment(id, "admin123");
    if (result.success) {
      setTestimonials(testimonials.filter(t => t.id !== id));
    } else {
      alert(result.error);
    }
  };

  return (
    <section id="musteri-yorumlari" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionTitle
            title="Müşterilerimiz Ne Diyor?"
            subtitle="MÜŞTERİ YORUMLARI"
            align="left"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="mt-6 md:mt-0 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg shadow-md hover:bg-accent/90 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Yorum Yap
          </motion.button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-2xl border border-border shadow-sm">
            <p className="text-foreground/60 text-lg">Henüz hiç yorum yapılmamış. İlk yorumu siz yapın!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                className="bg-card text-card-foreground p-8 rounded-2xl shadow-sm border border-border relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-secondary group-hover:text-accent/20 transition-colors" />
                
                {/* Admin Delete Button */}
                {isAdmin && (
                  <button 
                    onClick={() => handleDelete(testimonial.id)}
                    className="absolute top-6 right-20 w-10 h-10 flex items-center justify-center text-red-500 bg-background border border-border rounded-full shadow-sm hover:bg-red-500 hover:text-white z-20 transition-colors"
                    title="Yorumu Sil (Admin)"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? "fill-accent text-accent" : "text-border"}`} />
                  ))}
                </div>
                
                <p className="text-foreground/80 mb-8 leading-relaxed relative z-10 italic flex-grow">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-secondary"
                    />
                    <div>
                      <h4 className="font-bold text-foreground leading-tight">{testimonial.name}</h4>
                      <p className="text-xs text-foreground/60">{testimonial.company}</p>
                    </div>
                  </div>
                  
                  {testimonial.createdAt && (
                    <div className="text-xs text-foreground/40 text-right bg-secondary/30 px-2 py-1 rounded-md">
                      {new Intl.DateTimeFormat('tr-TR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      }).format(new Date(testimonial.createdAt))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl border border-border"
            >
              <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-20">
                <h3 className="text-2xl font-bold text-foreground">Deneyiminizi Paylaşın</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full hover:bg-secondary/50 text-foreground/60 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                    placeholder="Örn: Ali Yılmaz"
                    disabled={isSubmitting}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">
                    Firma Adı (İsteğe bağlı)
                  </label>
                  <input
                    type="text"
                    value={newReview.company}
                    onChange={(e) => setNewReview({ ...newReview, company: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                    placeholder="Örn: Yılmaz A.Ş."
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">
                    Puanınız
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="focus:outline-none"
                        disabled={isSubmitting}
                      >
                        <Star
                          className={`w-8 h-8 ${
                            star <= newReview.rating ? "fill-accent text-accent" : "text-border"
                          } hover:scale-110 transition-transform`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">
                    Yorumunuz
                  </label>
                  <textarea
                    required
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground min-h-[100px] resize-none"
                    placeholder="Hizmetimiz hakkındaki düşüncelerinizi paylaşın..."
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                
                <div className="pt-4 pb-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-accent text-accent-foreground font-bold rounded-lg shadow-md hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      "Yorumu Gönder"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
