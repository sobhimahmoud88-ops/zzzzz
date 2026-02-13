import { MapPin, Phone } from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Köstliche orientalische Speisen - Falafel, Hummus und Shawarma"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-gold/20 text-gold rounded-full text-sm font-medium mb-6 animate-fade-up">
            Authentisch Orientalisch in Berlin
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-card mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Orientalische{" "}
            <span className="text-gradient">Köstlichkeiten</span>{" "}
            auf Rädern
          </h1>
          
          <p className="text-lg md:text-xl text-card/80 mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Erleben Sie die Aromen des Orients – frische Falafel, saftiges Shawarma 
            und cremiger Hummus, direkt zubereitet auf den Straßen Berlins.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#standorte" className="btn-hero">
              <MapPin className="w-5 h-5 mr-2" />
              Jetzt Standort sehen
            </a>
            <a href="#kontakt" className="btn-secondary-hero bg-card/10 text-card border-card/30 hover:bg-card/20 hover:border-card/50">
              <Phone className="w-5 h-5 mr-2" />
              Catering anfragen
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gold/80 border-2 border-card flex items-center justify-center text-xs font-bold text-foreground"
                  >
                    ★
                  </div>
                ))}
              </div>
              <span className="text-card/80 text-sm">4.9/5 bei Google</span>
            </div>
            <div className="h-8 w-px bg-card/30" />
            <span className="text-card/80 text-sm">Seit 2019 in Berlin</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-card/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-card/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;