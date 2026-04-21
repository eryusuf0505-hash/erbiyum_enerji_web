"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const STATS = [
  { value: 75, label: "Tamamlanan Proje", suffix: "+" },
  { value: 150, label: "Mutlu Müşteri", suffix: "+" },
  { value: 12, label: "Uzman Personel", suffix: "+" },
  { value: 5, label: "Yıllık Deneyim", suffix: "+" },
  { value: 6, label: "Ankara & Çevre İl", suffix: "" },
];

export function StatisticsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative overflow-hidden bg-primary text-primary-foreground">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 text-center">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center p-4 border border-primary-foreground/10 rounded-2xl glass-dark hover:bg-white/5 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2 flex items-center">
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} separator="." />
                ) : (
                  "0"
                )}
                <span>{stat.suffix}</span>
              </div>
              <span className="text-sm md:text-base font-medium text-primary-foreground/80">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
