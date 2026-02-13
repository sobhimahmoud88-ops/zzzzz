import { MapPin, Clock, Calendar } from "lucide-react";

const locations = [
  {
    day: "Montag - Mittwoch",
    location: "Alexanderplatz",
    address: "Nähe Weltzeituhr",
    time: "11:00 - 20:00"
  },
  {
    day: "Donnerstag - Freitag",
    location: "Hackescher Markt",
    address: "Vor dem S-Bahnhof",
    time: "11:00 - 21:00"
  },
  {
    day: "Samstag",
    location: "Mauerpark Flohmarkt",
    address: "Eingang Eberswalder Str.",
    time: "10:00 - 18:00"
  },
  {
    day: "Sonntag",
    location: "Boxhagener Platz",
    address: "Friedrichshain",
    time: "11:00 - 17:00"
  }
];

const Locations = () => {
  return (
    <section id="standorte" className="section-padding pattern-oriental">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4">
            Wo findest du uns?
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Unsere{" "}
            <span className="text-primary">Standorte</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Finde uns an verschiedenen Orten in Berlin – immer frisch und lecker!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {locations.map((loc, index) => (
            <div
              key={loc.day}
              className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-2 text-primary mb-4">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold text-sm">{loc.day}</span>
              </div>
              
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {loc.location}
              </h3>
              
              <div className="flex items-start gap-2 text-muted-foreground text-sm mb-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{loc.address}</span>
              </div>
              
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                <span>{loc.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-primary/5 border border-primary/20 max-w-2xl mx-auto text-center">
          <p className="text-foreground font-medium mb-2">
            📍 Folge uns auf Instagram für Live-Updates!
          </p>
          <p className="text-muted-foreground text-sm">
            Wir posten täglich unseren aktuellen Standort und besondere Aktionen.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Locations;