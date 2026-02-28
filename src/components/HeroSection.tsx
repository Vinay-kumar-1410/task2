import heroBg from "@/assets/hero-bg.jpg";
import coffeeCup from "@/assets/coffee-cup-hero.png";

const HeroSection = () => {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <img
        src={heroBg}
        alt="Coffee shop interior"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Floating Coffee Cup with Steam */}
        <div className="relative animate-float mb-8">
          {/* Steam wisps */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-3">
            <div className="w-1.5 h-8 bg-foreground/20 rounded-full blur-sm animate-steam" />
            <div className="w-1 h-6 bg-foreground/15 rounded-full blur-sm animate-steam-delay" />
            <div className="w-1.5 h-7 bg-foreground/20 rounded-full blur-sm animate-steam-delay-2" />
          </div>
          <img
            src={coffeeCup}
            alt="Premium coffee"
            className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover shadow-[0_20px_60px_-10px_hsl(30,60%,45%,0.4)]"
          />
        </div>

        {/* Text */}
        <h1 className="text-4xl md:text-7xl font-display font-bold text-foreground text-center animate-fade-up">
          <span className="gold-gradient">Brew</span> & Bite
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground font-body text-center max-w-md animate-fade-up-delay">
          Premium coffee, fresh juices & handcrafted bites — served with love.
        </p>

        <button onClick={scrollToMenu} className="mt-8 btn-gold animate-fade-up-delay-2">
          Explore Our Menu
        </button>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
