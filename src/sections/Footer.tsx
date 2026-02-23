import { Instagram, Linkedin, Facebook, Twitter, ArrowUp } from 'lucide-react';
import { siteConfig } from '@/config';

const socialIconMap: Record<string, React.ElementType> = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  twitter: Twitter,
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white py-16 lg:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="text-2xl font-bold mb-4 inline-block">
              {siteConfig.company.name}
            </a>
            <p className="text-slate-400 leading-relaxed mb-6">
              {siteConfig.footer.tagline}
            </p>
            <div className="flex gap-3">
              {Object.entries(siteConfig.footer.social).map(([platform, url]) => {
                const Icon = socialIconMap[platform] || Instagram;
                return (
                  <a
                    key={platform}
                    href={url}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(`#${link.toLowerCase()}`);
                    }}
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {siteConfig.footer.services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-slate-400">
              <li>{siteConfig.company.address}</li>
              <li>{siteConfig.company.phone}</li>
              <li>{siteConfig.company.email}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            {siteConfig.footer.copyright}
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            Back to top
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
