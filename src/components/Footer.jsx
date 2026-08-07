import { motion } from 'framer-motion';

const COLUMNS = [
  {
    title: 'The House',
    links: ['Suites', 'The Bathhouse', 'The Table', 'Gallery'],
  },
  {
    title: 'Visit',
    links: ['Reservations', 'Getting Here', 'Private Events', 'FAQ'],
  },
  {
    title: 'Connect',
    links: ['Instagram', 'Journal', 'Press', 'Contact'],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full px-6 md:px-16 pt-24 pb-10 border-t border-line">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-14 mb-20">
          <div>
            <div className="font-display text-3xl tracking-[0.18em] text-ivory mb-6">
              AUR<span className="text-gold">E</span>LIA
            </div>
            <p className="text-ivory-dim font-light leading-relaxed max-w-xs">
              Punta Aurelia, Southern Aegean. Seven suites. One shoreline. By appointment only.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow text-gold mb-6">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-ivory-dim font-light inline-block"
                      whileHover={{ x: 6, color: '#F3EEE4' }}
                      transition={{ duration: 0.3 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline mb-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory-dim/60 font-light">
          <span>&copy; {new Date().getFullYear()} Aurelia House on the Bay. All rights reserved.</span>
          <span className="eyebrow">A Fictional Hideaway, Rendered for Demonstration</span>
        </div>
      </div>
    </footer>
  );
}
