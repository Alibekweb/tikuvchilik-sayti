import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { 
      opacity: 1, scale: 1, y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const projects = [
    {
      title: "Kostyum Detallari",
      desc: "Erkaklar uchun maxsus ishlov.",
      img: "https://lh3.googleusercontent.com/aida/AP1WRLv_AS4GL6FcCWrgUri9MmfUxsNd6BnnK3Puh4Yeo0LICb4yBR3FkwL8RIZ16QuHPG_kv9WRDVpnrfrLL7fRH6qCe-cBIg6X_M0c79fRgYEhoLt3MHuqgtERVoKanRCqvFAYGcOGh24JCD9a2b0NhMDlFle0gSVdzbyRAFyxRiQHQOCwQrIWvfM7D4HjefVUd5JWOuIkkG9_xxin-nwKB7zVRLLn8BhjBbXruFrTw5qOQBCx0Qbgw8Qxc8oO"
    },
    {
      title: "Oqshom Libosi",
      desc: "Nafislik va joziba mujassam.",
      img: "https://lh3.googleusercontent.com/aida/AP1WRLsORvG6C1DBV8aOXMFc59f36zoIhNmpuKyFg7Oq94vnRRoVhscd5no7S0kYE3o22c_NpSSnEjXIzE9TpsbMKW2unpgR9iG15YGplwufjBWRqCGo27aBtDemZToDPt-hcO0r6Xa1zXG_OKr44m85h8-ml91fDO9FwYRrKpxdqHcqQZaWKSsIlcQJppqBQ66NjkLmxZDqG2n3iMuc2DCmD4trMnwqpP4VyFLuYENmJaHg7fv2pJ8j9NcLxT8"
    },
    {
      title: "Mato Tanlovi",
      desc: "Premium ipak va jun matolar.",
      img: "https://lh3.googleusercontent.com/aida/AP1WRLvLhrrwmfF7blTfNrel3jT3PH_w29-ZEIN8RBNxkVqojI3k60sh6y6OPlQSETTpssL98SKe-GVY7MUD4QEq4fjqNheLJHVDt-e3aoEgIWVDF4XHTzluL6DKKMzcAnoWEuxg6Xqt7EVISN3QlzG_qpM_j5U1Emec-76wfI9IEEHMwrczE3PjWHXpc-8WUPM_QxAKdhcGB0k4HxJH0zr9Wj-1LXhSvPuzG3zeYcwMo0oxrSposHtMmEJBFlcC"
    }
  ];

  return (
    <section id="gallery" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface">
      <div className="max-w-[1440px] mx-auto px-container-padding">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16"
        >
          <div className="max-w-xl">
            <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.4em] mb-4 block">Ijod namunalarimiz</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Artisanal Galereya</h2>
          </div>
          <a href="#" className="text-primary font-label-md uppercase tracking-widest flex items-center gap-2 group border-b border-primary/20 pb-1 hover:border-primary transition-all">
            Barcha ishlarni ko'rish 
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants} className="gallery-card aspect-[4/5] relative overflow-hidden rounded-xl group cursor-pointer">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-on-surface/40 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h4 className="text-white font-headline-sm">{project.title}</h4>
                <p className="text-white/80 font-body-sm mt-2">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
