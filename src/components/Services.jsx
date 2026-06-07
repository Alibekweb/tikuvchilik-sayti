import { motion } from 'framer-motion';
import { Ruler, Scissors, Palette } from 'lucide-react';

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section id="services" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-container-padding">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.4em] mb-4 block">Nimalar qila olamiz?</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Bizning Xizmatlar</h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.div variants={itemVariants} className="p-10 bg-surface rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-all shadow-sm group">
            <div className="w-16 h-16 rounded-lg bg-primary-container flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Ruler className="text-on-primary-container" size={32} />
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-4">Maxsus tikuv</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Har qanday murakkablikdagi liboslarni sizning o'lchamlaringiz asosida noldan tikib beramiz.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-10 bg-surface rounded-xl border border-outline-variant/20 hover:border-secondary/30 transition-all shadow-sm group">
            <div className="w-16 h-16 rounded-lg bg-secondary-container flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Scissors className="text-on-secondary-container" size={32} />
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-4">Ta'mirlash</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Sevimli kiyimlaringizga ikkinchi hayot baxsh eting. O'lchamini to'g'rilash va qayta tiklash ishlari.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-10 bg-surface rounded-xl border border-outline-variant/20 hover:border-tertiary/30 transition-all shadow-sm group">
            <div className="w-16 h-16 rounded-lg bg-tertiary-container flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Palette className="text-on-tertiary-container" size={32} />
            </div>
            <h3 className="font-headline-sm text-headline-sm mb-4">Dizayn maslahati</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Mutaxassislarimiz sizga mato tanlash va libos fasonini aniqlashda professional yordam beradi.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
