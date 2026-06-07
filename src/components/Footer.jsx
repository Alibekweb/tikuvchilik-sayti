export default function Footer() {
  return (
    <footer className="bg-surface-container py-16 border-t border-outline-variant/10">
      <div className="max-w-[1440px] mx-auto px-container-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-6">
            <div className="font-headline-sm text-headline-sm text-primary italic tracking-tight">Stitch &amp; Soul</div>
            <p className="font-body-sm text-on-surface-variant max-w-xs leading-relaxed">
              An'analar va zamonaviylik tutashgan nuqtada, har bir mijozning orzusini haqiqatga aylantiramiz.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="font-label-md uppercase tracking-widest font-bold">Menu</h4>
            <ul className="space-y-3 font-body-sm text-on-surface-variant">
              <li><a href="#hero" className="hover:text-primary transition-colors">Craft</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">History</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-label-md uppercase tracking-widest font-bold">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">In</a>
              <a href="#" className="w-10 h-10 rounded border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">Fb</a>
              <a href="#" className="w-10 h-10 rounded border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all">Tg</a>
            </div>
          </div>
          
        </div>

        <div className="pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-on-surface-variant opacity-60 font-body-sm">
          <p>© 2024 Stitch &amp; Soul. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-on-surface transition-colors">Foydalanish shartlari</a>
            <a href="#" className="hover:text-on-surface transition-colors">Maxfiylik siyosati</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
