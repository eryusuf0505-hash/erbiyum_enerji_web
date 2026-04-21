"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Tümü", "Güneş Enerjisi", "Şarj İstasyonları", "Endüstriyel", "Konut"];

const PROJECTS = [
  {
    id: 1,
    title: "OSB Fabrika Çatı GES",
    category: "Güneş Enerjisi",
    image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=2070&auto=format&fit=crop",
    desc: "1.2 MW kapasiteli endüstriyel çatı güneş enerjisi projesi.",
  },
  {
    id: 2,
    title: "Plaza Araç Şarj Ağı",
    category: "Şarj İstasyonları",
    image: "https://images.unsplash.com/photo-1663618151528-761821df266f?q=80&w=2070&auto=format&fit=crop",
    desc: "20 araçlık kurumsal hızlı şarj istasyonu kurulumu.",
  },
  {
    id: 3,
    title: "Tekstil Fabrikası Altyapı",
    category: "Endüstriyel",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    desc: "Yüksek gerilim hattı ve akıllı şebeke entegrasyonu.",
  },
  {
    id: 4,
    title: "Güneş Tarlası Projesi",
    category: "Güneş Enerjisi",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop",
    desc: "5 MW arazi tipi güneş enerjisi santrali kurulumu.",
  },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("Tümü");

  const filteredProjects = PROJECTS.filter(
    project => activeCategory === "Tümü" || project.category === activeCategory
  );

  return (
    <section id="projeler" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionTitle
            title="Tamamlanan Projelerimiz"
            subtitle="REFERANSLARIMIZ"
            align="left"
            className="mb-0"
          />
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-foreground/70 hover:bg-secondary/80 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[400px] cursor-pointer"
              >
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors z-10 duration-500" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                <div className="absolute inset-0 z-20 p-6 sm:p-8 flex flex-col justify-end">
                  <div className="bg-background/95 backdrop-blur-sm p-6 rounded-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-accent font-semibold text-sm mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-foreground/70 text-sm mb-4">{project.desc}</p>
                    <div className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors">
                      Projeyi İncele
                      <ArrowUpRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
