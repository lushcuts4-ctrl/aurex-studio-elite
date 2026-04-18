import { motion } from "motion/react";

const stats = [
  { label: "Years Experience", value: "8+" },
  { label: "Projects Delivered", value: "10,000+" },
  { label: "Regular Clients", value: "500+" },
  { label: "Delivery Time", value: "24H" },
];

export default function Stats() {
  return (
    <section className="py-24 px-6 border-y border-foreground/5 bg-foreground/[0.02]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl md:text-6xl font-serif font-medium mb-2 text-accent text-glow">
              {stat.value}
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
