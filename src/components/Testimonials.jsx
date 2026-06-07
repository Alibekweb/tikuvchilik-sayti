import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Aziza Karimova",
      role: "Tadbirkor",
      text: "Stitch & Soul mening orzuyimdagi oqshom libosini mukammal darajada tikib berdi. Matoning sifati va bichimi ajoyib."
    },
    {
      name: "Rustam Aliyev",
      role: "Mijoz",
      text: "Kostyum buyurtma qildim. Har bir detali, choklari va o'lchamlari aniq. Professional jamoaga minnatdorchilik bildiraman."
    },
    {
      name: "Malika Tohirova",
      role: "Dizayner",
      text: "Ular nafaqat tikuvchilik xizmatini, balki to'g'ri maslahat va yondashuvni taklif etishadi. Hamkorlikdan juda mamnunman."
    }
  ];

  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop bg-surface overflow-hidden border-t border-outline-variant/10">
      <div className="max-w-[1440px] mx-auto px-container-padding text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.4em] mb-4 block">Fikrlar</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Mijozlarimiz nima deydi?</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="bg-surface-bright p-10 rounded-xl border border-outline-variant/20 shadow-sm text-left hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-6 text-secondary">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="font-body-md text-on-surface-variant leading-relaxed mb-8 italic">
                "{t.text}"
              </p>
              <div>
                <h4 className="font-headline-sm text-base font-semibold">{t.name}</h4>
                <p className="font-label-md text-on-surface-variant/70 uppercase tracking-widest text-xs mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
