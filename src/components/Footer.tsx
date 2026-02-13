import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-card py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-display font-bold mb-4">
              Orient<span className="text-gold">Express</span>
            </h3>
            <p className="text-card/70 mb-6 max-w-sm leading-relaxed">
              Authentische orientalische Küche auf Rädern. Seit 2019 bringen wir 
              die Aromen des Nahen Ostens auf die Straßen Berlins.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-gold hover:text-foreground transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-gold hover:text-foreground transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Navigation</h4>
            <ul className="space-y-3">
              {[
                { href: "#ueber-uns", label: "Über uns" },
                { href: "#speisekarte", label: "Speisekarte" },
                { href: "#standorte", label: "Standorte" },
                { href: "#kontakt", label: "Kontakt" }
              ].map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-card/70 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Kontakt</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+4915123456789"
                  className="flex items-center gap-2 text-card/70 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +49 151 2345 6789
                </a>
              </li>
              <li>
                <a
                  href="mailto:hallo@orientexpress-berlin.de"
                  className="flex items-center gap-2 text-card/70 hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hallo@orientexpress-berlin.de
                </a>
              </li>
              <li className="flex items-start gap-2 text-card/70">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Berlin, Deutschland<br />Mobile Standorte</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-card/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-card/50 text-sm">
            © {new Date().getFullYear()} Orient Express Berlin. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-card/50 hover:text-card transition-colors">
              Impressum
            </a>
            <a href="#" className="text-card/50 hover:text-card transition-colors">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;