import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-container-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.4em] mb-4 block">Bog'lanish</span>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-6">Loyihangizni boshlaylik</h2>
            <p className="font-body-md text-on-surface-variant mb-10 leading-relaxed max-w-lg">
              Loyihangizni muhokama qilish yoki o'lcham olish uchun vaqt belgilashni istasangiz, quyidagi formani to'ldiring.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative floating-input">
                  <input type="text" id="name" className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer placeholder-transparent" placeholder="Ismingiz" />
                  <label htmlFor="name" className="absolute left-0 top-3 text-on-surface-variant/60 text-body-md pointer-events-none">Ismingiz</label>
                </div>
                <div className="relative floating-input">
                  <input type="tel" id="phone" className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer placeholder-transparent" placeholder="Telefon" />
                  <label htmlFor="phone" className="absolute left-0 top-3 text-on-surface-variant/60 text-body-md pointer-events-none">Telefoningiz</label>
                </div>
              </div>
              <div className="relative floating-input">
                <textarea id="msg" rows="3" className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer placeholder-transparent" placeholder="Xabar"></textarea>
                <label htmlFor="msg" className="absolute left-0 top-3 text-on-surface-variant/60 text-body-md pointer-events-none">Xabaringiz</label>
              </div>
              <button type="submit" className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label-md text-label-md uppercase tracking-widest hover:shadow-xl transition-all btn-premium w-full sm:w-auto mt-4">
                Yuborish
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface p-10 rounded-xl border border-outline-variant/20 shadow-sm space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1" size={24} />
                <div>
                  <h4 className="font-label-md uppercase tracking-widest mb-2 font-bold">Manzil</h4>
                  <p className="font-body-md text-on-surface-variant">Toshkent sh, Shayxontohur tumani, Navoiy ko'chasi 14-uy</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1" size={24} />
                <div>
                  <h4 className="font-label-md uppercase tracking-widest mb-2 font-bold">Telefon</h4>
                  <p className="font-body-md text-on-surface-variant">+998 71 123 45 67</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1" size={24} />
                <div>
                  <h4 className="font-label-md uppercase tracking-widest mb-2 font-bold">Ish vaqti</h4>
                  <p className="font-body-md text-on-surface-variant">Du-Sha: 09:00 - 19:00</p>
                </div>
              </div>
            </div>
            
            <div className="h-48 rounded-lg overflow-hidden grayscale brightness-90 border border-outline-variant/20">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjFTTTvbkp1vw7rX7eh-yPAFTs-zT0nibmnFeISwsujJmMU0mo3WrraxzCaCWU-6HJjVWKw9NBK6wdqo2-EP01e2IKuBui4auMuduOykd811DEo6i-2FEyAlp5lyRE7seX1v5ToyRMRjTATZJKNMM4GL5Yz8VRuriVLVe1Ks__YD2myjP1IbIKCyIPnGSR0hT2lmUZl81PkeRGGHlAeDhpwTIAMa90EGx7WLyms1mix3xCEmWmilp7nHO-ZtJq_YWludhUgEqVlNG_" alt="Map" className="w-full h-full object-cover" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
