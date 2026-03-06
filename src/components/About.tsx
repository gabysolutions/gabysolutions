import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Diseño moderno y personalizado",
  "Código limpio y optimizado",
  "Soporte técnico 24/7",
  "Entrega puntual de proyectos",
  "Precios competitivos",
  "Comunicación constante",
];

const stats = [
  { number: "10+", label: "Proyectos Completados" },
  { number: "100%", label: "Clientes Satisfechos" },
  { number: "4+", label: "Años de Experiencia" },
];

const About = () => {
  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Sobre Nosotros
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display mt-3 mb-6">
              Transformamos Ideas en{" "}
              <span className="text-gradient">Realidad Digital</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              En Gaby Solutions, nos apasiona crear soluciones digitales que
              impulsan el éxito de nuestros clientes. Con un equipo de expertos
              dedicados, transformamos tus visiones en experiencias digitales
              excepcionales.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground/90">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-gradient font-display">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="glass-card rounded-3xl p-8 relative z-10">
                <div className="space-y-6">
                  {/* Code mockup */}
                  <div className="bg-background/50 rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-destructive/70" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                      <div className="w-3 h-3 rounded-full bg-green-500/70" />
                    </div>
                    <pre className="text-sm font-mono">
                      <code>
                        <span className="text-primary">const</span>{" "}
                        <span className="text-accent">gabySolutions</span> = {"{"}
                        <br />
                        {"  "}
                        <span className="text-muted-foreground">
                          mission:
                        </span>{" "}
                        <span className="text-green-400">
                          "Innovar"
                        </span>,
                        <br />
                        {"  "}
                        <span className="text-muted-foreground">
                          passion:
                        </span>{" "}
                        <span className="text-green-400">"Crear"</span>,
                        <br />
                        {"  "}
                        <span className="text-muted-foreground">
                          result:
                        </span>{" "}
                        <span className="text-green-400">"Éxito"</span>
                        <br />
                        {"}"};
                      </code>
                    </pre>
                  </div>

                  {/* Progress bars */}
                  <div className="space-y-4">
                    {[
                      { label: "Desarrollo Web", value: 95 },
                      { label: "Apps Móviles", value: 88 },
                      { label: "UI/UX Design", value: 92 },
                    ].map((skill) => (
                      <div key={skill.label}>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{skill.label}</span>
                          <span className="text-primary">{skill.value}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-accent/20 rounded-2xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
