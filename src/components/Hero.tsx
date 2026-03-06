import { motion } from "framer-motion";
import { ArrowRight, Code2, Smartphone, Globe } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "1s" }} />
        
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 right-20 w-20 h-20 border border-primary/30 rounded-lg floating"
          style={{ transform: "rotate(45deg)" }}
        />
        <motion.div
          className="absolute top-40 left-16 w-16 h-16 border border-accent/30 rounded-full floating-delayed"
        />
        <motion.div
          className="absolute bottom-32 right-32 w-24 h-24 border border-primary/20 rounded-xl floating-slow"
          style={{ transform: "rotate(12deg)" }}
        />
        <motion.div
          className="absolute bottom-48 left-24 w-12 h-12 bg-primary/10 rounded-lg floating"
          style={{ transform: "rotate(-15deg)" }}
        />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--primary) / 0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px"
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">
              Software Development
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold font-display mb-6 leading-tight"
          >
            La Mejor Opción Para{" "}
            <span className="text-gradient">Desarrollar</span>
            <br />
            Tu Sitio Web
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            ¿Listo para llevar tu negocio al siguiente nivel? Creamos sitios web
            modernos, atractivos y funcionales que conectan con tu audiencia y
            potencian tu presencia digital.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#contacto" className="group">
                Contáctanos
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="#servicios">Ver Servicios</a>
            </Button>
          </motion.div>

          {/* Service Icons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 md:gap-12"
          >
            {[
              { icon: Globe, label: "Desarrollo Web" },
              { icon: Code2, label: "Mantenimiento" },
              { icon: Smartphone, label: "Desarrollo de Apps" },
            ].map((service, index) => (
              <motion.div
                key={service.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex flex-col items-center gap-3 group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-xl glass-card flex items-center justify-center transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_hsl(24_95%_53%/0.2)]">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {service.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
