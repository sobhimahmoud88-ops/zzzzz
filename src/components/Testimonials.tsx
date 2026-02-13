import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Google Rezension",
    text: "Das beste Falafel in Berlin, ohne Übertreibung! Die Tahini-Sauce ist ein Traum und das Team ist super freundlich.",
    rating: 5
  },
  {
    name: "Markus K.",
    role: "Firmenfeier-Kunde",
    text: "Wir haben Orient Express für unsere Firmenfeier gebucht – alle waren begeistert! Professionell, lecker und unkompliziert.",
    rating: 5
  },
  {
    name: "Lena B.",
    role: "Stammkundin",
    text: "Ich bin Vegetarierin und hier finde ich immer etwas Leckeres. Die Mezze-Platte ist perfekt zum Teilen!",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="bewertungen" className="section-padding pattern-oriental">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gold/20 text-gold rounded-full text-sm font-medium mb-4">
            Kundenstimmen
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Was unsere{" "}
            <span className="text-primary">Gäste sagen</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="p-8 rounded-2xl bg-card border border-border/50 hover:border-gold/30 transition-all duration-300 hover:shadow-lg relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/20" />
              
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;