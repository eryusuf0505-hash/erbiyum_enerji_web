import Link from "next/link";
import { Zap, MapPin, Phone, Mail, Share2, Camera, Globe, MessageCircle, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-primary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-accent text-accent-foreground p-1.5 rounded-lg">
                <Zap className="w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                Erbiyum<span className="text-accent">Enerji</span>
              </span>
            </Link>
            <p className="text-primary-foreground/70 mt-4 leading-relaxed">
              Güneş enerjisi sistemleri, solar panel kurulumu ve elektrikli araç şarj istasyonları alanında yenilikçi, güvenilir ve profesyonel çözümler.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <Link href="#" className="p-2 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-colors">
                <Share2 className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-colors">
                <Camera className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 hover:bg-accent hover:text-white rounded-full transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Hızlı Linkler</h3>
            <ul className="flex flex-col gap-3">
              {["Ana Sayfa", "Hakkımızda", "Projeler", "Referanslar", "Blog", "S.S.S", "İletişim"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-primary-foreground/70 hover:text-accent transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Hizmetlerimiz</h3>
            <ul className="flex flex-col gap-3">
              {["Güneş Enerji Sistemleri", "Solar Panel Kurulumu", "EV Şarj İstasyonları", "Elektrik Proje ve Taahhüt", "Enerji Danışmanlığı", "Akıllı Ev Sistemleri"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-primary-foreground/70 hover:text-accent transition-colors flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">İletişim</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Yakupabdal, 06705 Çankaya/Ankara</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+90 (507) 421 28 90</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>yasiner1997@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Erbiyum Enerji. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-accent transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-accent transition-colors">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
