import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";

export const EducationSection = () => {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-4xl font-extrabold md:text-5xl"
        >
          <span className="text-gradient">Education</span>
        </motion.h2>

        <div className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="glass-card hover-lift p-7"
          >
            <div className="mb-5 flex items-start gap-4">
              <div className="rounded-xl bg-primary/10 p-3 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary">
                  {education.status}
                </span>
                <h3 className="mt-2 text-lg font-bold">{education.school}</h3>
                <p className="text-sm text-muted-foreground">
                  {education.degree}
                </p>
              </div>
            </div>

            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" /> {education.period}
            </p>
            <p className="mt-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {education.location}
            </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
