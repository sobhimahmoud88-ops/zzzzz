import falafelImg from "@/assets/falafel.jpg";
import shawarmaImg from "@/assets/shawarma.jpg";
import hummusImg from "@/assets/hummus.jpg";
import mezzeImg from "@/assets/mezze.jpg";
const menuItems = [{
  name: "Falafel Teller",
  description: "Knusprige Falafel-Bällchen serviert mit frischem Salat, Hummus, Tahini-Sauce und warmem Fladenbrot.",
  price: "8,50 €",
  image: falafelImg,
  tag: "Bestseller"
}, {
  name: "Chicken Shawarma",
  description: "Zartes, mariniertes Hähnchenfleisch vom Spieß mit Knoblauchsauce, Pickles und frischem Gemüse im Wrap.",
  price: "9,50 €",
  image: shawarmaImg,
  tag: "Beliebt"
}, {
  name: "Hummus Bowl",
  description: "Cremiger Hummus mit extra-nativem Olivenöl, Kichererbsen, Paprika und frisch gebackenem Pita-Brot.",
  price: "6,50 €",
  image: hummusImg,
  tag: "Vegan"
}, {
  name: "Mezze Platte",
  description: "Eine Auswahl unserer besten Vorspeisen: Hummus, Baba Ganoush, Tabouleh, Feta und eingelegtes Gemüse.",
  price: "14,90 €",
  image: mezzeImg,
  tag: "Zum Teilen"
}];
const Menu = () => {
  return <section id="speisekarte" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Unsere Speisekarte
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Orientalische{" "}
            <span className="text-primary">Highlights</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Entdecke unsere beliebtesten Gerichte – jedes einzelne ein Stück Orient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {menuItems.map((item, index) => <div key={item.name} className="card-menu group" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <div className="relative h-56 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gold text-gold-foreground text-xs font-semibold rounded-full">
                    {item.tag}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-primary">
                    {item.price}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>)}
        </div>

        <div className="text-center mt-12">
          
        </div>
      </div>
    </section>;
};
export default Menu;