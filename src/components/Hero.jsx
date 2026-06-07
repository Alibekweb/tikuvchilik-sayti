import { motion } from 'framer-motion';
import { Scissors, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-surface-bright">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[50vw] h-screen bg-primary-fixed-dim/30 rounded-bl-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-container/40 rounded-tr-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-container-padding w-full pt-28 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-outline-variant/30 mb-8 shadow-sm">
              <Star className="text-secondary w-4 h-4 fill-secondary" />
              <span className="font-label-md text-xs uppercase tracking-[0.2em] text-on-surface-variant">Premium Klass Atelyesi</span>
            </div>
            
            <h1 className="font-headline-lg text-[48px] lg:text-[72px] mb-6 leading-[1.05] text-on-surface">
              Nafosat va <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic font-light">
                mukammallik
              </span>
              <br/> ramzi
            </h1>
            
            <p className="font-body-lg text-lg lg:text-xl mb-10 max-w-lg text-on-surface-variant leading-relaxed">
              Orzuingizdagi liboslar aynan shu yerda jonlanadi. Har bir detalga bo'lgan e'tibor va yuksak mahorat sizning bejirim ko'rinishingiz kafolatidir.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a href="#contact" className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md text-sm uppercase tracking-widest text-center hover:shadow-[0_8px_30px_rgb(85,98,80,0.3)] hover:-translate-y-1 transition-all duration-300">
                Buyurtma berish
              </a>
              <a href="#gallery" className="bg-white/50 backdrop-blur-md border border-outline-variant/30 text-on-surface px-8 py-4 rounded-xl font-label-md text-sm uppercase tracking-widest text-center hover:bg-white transition-all duration-300 group flex items-center justify-center gap-2">
                Kolleksiyani ko'rish
                <motion.span 
                  animate={{ x: [0, 5, 0] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  →
                </motion.span>
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2 relative mt-10 lg:mt-0"
          >
            <div className="relative rounded-t-[100px] rounded-b-[20px] lg:rounded-t-[200px] lg:rounded-b-[40px] overflow-hidden shadow-2xl h-[500px] lg:h-[700px]">
              <img 
                src="https://lh3.googleusercontent.com/aida/AP1WRLv_AS4GL6FcCWrgUri9MmfUxsNd6BnnK3Puh4Yeo0LICb4yBR3FkwL8RIZ16QuHPG_kv9WRDVpnrfrLL7fRH6qCe-cBIg6X_M0c79fRgYEhoLt3MHuqgtERVoKanRCqvFAYGcOGh24JCD9a2b0NhMDlFle0gSVdzbyRAFyxRiQHQOCwQrIWvfM7D4HjefVUd5JWOuIkkG9_xxin-nwKB7zVRLLn8BhjBbXruFrTw5qOQBCx0Qbgw8Qxc8oO" 
                alt="Elegant Dress" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            
            {/* Floating Element 1 */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 lg:-left-10 top-1/4 bg-surface p-4 rounded-2xl shadow-xl border border-outline-variant/10 hidden md:flex items-center gap-4 glass-nav"
            >
              <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center">
                <Scissors className="text-on-primary-container" />
              </div>
              <div>
                <p className="font-label-md uppercase tracking-widest text-xs text-on-surface-variant mb-1">Dizayn</p>
                <p className="font-headline-sm text-sm font-bold">Maxsus Bichim</p>
              </div>
            </motion.div>

            {/* Floating Element 2 */}
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-4 lg:-right-8 bottom-1/4 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-outline-variant/10 hidden md:block"
            >
              <img src="https://lh3.googleusercontent.com/aida/AP1WRLvLhrrwmfF7blTfNrel3jT3PH_w29-ZEIN8RBNxkVqojI3k60sh6y6OPlQSETTpssL98SKe-GVY7MUD4QEq4fjqNheLJHVDt-e3aoEgIWVDF4XHTzluL6DKKMzcAnoWEuxg6Xqt7EVISN3QlzG_qpM_j5U1Emec-76wfI9IEEHMwrczE3PjWHXpc-8WUPM_QxAKdhcGB0k4HxJH0zr9Wj-1LXhSvPuzG3zeYcwMo0oxrSposHtMmEJBFlcC" alt="Fabric" className="w-24 h-24 object-cover rounded-xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
