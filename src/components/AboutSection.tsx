const AboutSection = () => (
  <section id="about" className="py-20 px-4 bg-secondary/30">
    <div className="container mx-auto max-w-2xl text-center">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
        About <span className="gold-gradient">Brew & Bite</span>
      </h2>
      <p className="text-muted-foreground font-body leading-relaxed mb-6">
        We're a cozy café passionate about great coffee, fresh juices, and delicious bites.
        From our expertly brewed espressos to custom-designed celebration cakes — every item
        is crafted with care. Whether it's your morning pick-me-up or a birthday celebration,
        we've got you covered.
      </p>
      <div className="flex justify-center gap-8 text-center">
        {[
          { value: "50+", label: "Menu Items" },
          { value: "1000+", label: "Happy Customers" },
          { value: "4.9★", label: "Rating" },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl font-display font-bold text-primary">{stat.value}</p>
            <p className="text-xs text-muted-foreground font-body">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
