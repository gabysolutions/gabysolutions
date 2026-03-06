import { motion } from "framer-motion";
import { Globe, Code2, Smartphone, Palette, Shield, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web",
    description:
      "Creamos sitios web modernos, responsivos y optimizados para SEO que destacan tu marca y convierten visitantes en clientes.",
  },
  {
    icon: Code2,
    title: "Mantenimiento de Sitios",
    description:
      "Mantenemos tu sitio actualizado, seguro y funcionando al máximo rendimiento con soporte técnico continuo.",
  },
  {
    icon: Smartphone,
    title: "Desarrollo de Apps",
    description:
      "Aplicaciones móviles nativas y multiplataforma que ofrecen experiencias excepcionales a tus usuarios.",
  },
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description:
      "Interfaces intuitivas y atractivas que mejoran la experiencia del usuario y fortalecen tu identidad visual.",
  },
  {
    icon: Shield,
    title: "Seguridad Web",
    description:
      "Protección avanzada para tu sitio con certificados SSL, backups y monitoreo constante.",
  },
  {
    icon: Zap,
    title: "Optimización",
    description:
      "Mejoramos la velocidad y rendimiento de tu sitio para una experiencia de usuario superior.",
  },
];

const Services = () => {
  return (
    <section id="servicios" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mt-3 mb-4">
            Soluciones Digitales{" "}
            <span className="text-gradient">Completas</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ofrecemos un conjunto integral de servicios para impulsar tu
            presencia digital y hacer crecer tu negocio.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl glass-card transition-all duration-500 hover:border-primary/30 hover:-translate-y-2 hover:shadow-[0_0_40px_hsl(24_95%_53%/0.15)]">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold font-display mb-3 transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center text-primary opacity-0 transform translate-x-[-10px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <span className="text-sm font-medium">Saber más</span>
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
