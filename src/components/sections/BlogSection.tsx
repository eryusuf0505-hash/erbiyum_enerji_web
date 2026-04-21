"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ArrowRight, Calendar, User } from "lucide-react";

const BLOG_POSTS = [
  {
    title: "Güneş Paneli Kurulumunda Dikkat Edilmesi Gereken 5 Şey",
    excerpt: "Güneş enerjisi sistemleri kurulumunda verimliliği artırmak ve uzun ömürlü kullanım sağlamak için dikkat edilmesi gereken kritik adımlar.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    date: "12 Nisan 2026",
    author: "Mühendislik Ekibi",
    category: "Rehber",
  },
  {
    title: "Elektrikli Araç Şarj İstasyonu Çeşitleri Nelerdir?",
    excerpt: "AC ve DC şarj istasyonları arasındaki farklar, ev tipi ve endüstriyel tip şarj cihazlarının özellikleri hakkında detaylı bilgi.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938cb?q=80&w=2072&auto=format&fit=crop",
    date: "5 Nisan 2026",
    author: "Teknik Servis",
    category: "Teknoloji",
  },
  {
    title: "Sanayide Güneş Enerjisi Kullanımı ve Maliyet Analizi",
    excerpt: "Fabrikalarda kurulan güneş enerjisi santrallerinin amortisman süreleri ve işletmelere sağladığı ekonomik avantajlar.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop",
    date: "28 Mart 2026",
    author: "Proje Yönetimi",
    category: "Ekonomi",
  },
];

export function BlogSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionTitle
            title="Sektörden Haberler"
            subtitle="BLOG & DUYURULAR"
            align="left"
            className="mb-0"
          />
          <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors pb-2">
            Tüm Yazıları Gör
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-foreground/60 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  <a href="#">{post.title}</a>
                </h3>
                
                <p className="text-foreground/70 mb-6 line-clamp-3 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto pt-4 border-t border-border">
                  <a href="#" className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                    Devamını Oku
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
