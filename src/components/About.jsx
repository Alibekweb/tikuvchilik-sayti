import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-container-padding">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative z-10 shadow-xl">
              <img 
                src="https://lh3.googleusercontent.com/aida/AP1WRLvWkFQJSQq9jMv7CoVMXe2pFVgVYKyDegPBp_vLktZwE5gcI5rZfoy5sSUUzgIvi4InkUHCzOP5_vArmiEgJMSib9EqwIFngFFBpl05JXv2r3YbgcNird501Mk8vmdgr24ITv5W3mgfq3-GSJ_X2IN3qSxWdWYDRBm6O2glGf-y-W3pbdE9U30C823-7Jj42tU6V6__-MhqGe7_0TDgASqDnXrNc_kCo-bp1OQ4Pj4J15DqnrLjgzEcFcOg" 
                alt="Tailor working" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary-fixed rounded-full blur-3xl opacity-50 z-0"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2"
          >
            <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.4em] mb-4 block">Tariximiz</span>
            <h2 className="font-headline-md text-headline-md text-on-surface mb-6">An'analar va Zamonaviylik</h2>
            <div className="space-y-6 font-body-md text-on-surface-variant leading-relaxed">
              <p>
                Stitch &amp; Soul o'z faoliyatini kichik oilaviy atelye sifatida boshlagan. Yillar davomida biz o'z mahoratimizni oshirib, mijozlarimizga eng yaxshi xizmatni taqdim etishga intildik.
              </p>
              <p>
                Bugungi kunda biz zamonaviy texnologiyalarni qadimiy tikuvchilik an'analari bilan uyg'unlashtirgan holda, har bir mijoz uchun individual yondashuvni ta'minlaymiz. Har bir chok, har bir tugma va har bir detal biz uchun muhim.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="font-headline-lg text-primary mb-2">15+</h4>
                <p className="font-label-md uppercase tracking-widest text-on-surface-variant text-sm">Yillik tajriba</p>
              </div>
              <div>
                <h4 className="font-headline-lg text-primary mb-2">2k+</h4>
                <p className="font-label-md uppercase tracking-widest text-on-surface-variant text-sm">Mamnun mijozlar</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
