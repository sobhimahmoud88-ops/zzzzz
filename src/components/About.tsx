import { Leaf, Heart, Sparkles } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Frische Zutaten",
    description: "Täglich frisch eingekauft von lokalen Händlern und Märkten in Berlin."
  },
  {
    icon: Heart,
    title: "Mit Liebe zubereitet",
    description: "Jedes Gericht nach authentischen Familienrezepten aus dem Orient."
  },
  {
    icon: Sparkles,
    title: "Hausgemachte Gewürze",
    description: "Unsere geheimen Gewürzmischungen machen den Unterschied."
  }
];

const About = () => {
  return (
    <section id="ueber-uns" className="section-padding pattern-oriental">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Unsere Geschichte
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Authentischer Geschmack,{" "}
            <span className="text-primary">direkt zu dir</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Geboren aus der Leidenschaft für orientalische Küche, bringen wir seit 2019 
            die Aromen des Nahen Ostens auf die Straßen Berlins. Unsere Rezepte stammen 
            aus einer langen Familientradition – jedes Gericht erzählt eine Geschichte 
            von Gewürzen, Wärme und Gastfreundschaft.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;