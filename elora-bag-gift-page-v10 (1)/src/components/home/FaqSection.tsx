import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { faqs } from '../../data/faqs';
import { store } from '../../data/store';
import { WhatsAppIcon } from '../WhatsAppIcon';

function highlightGiftset(text: string) {
  const parts = text.split('GIFTSET');
  return parts.map((part, i) =>
  <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <strong className="font-mono font-bold text-terracotta">GIFTSET</strong>}
    </React.Fragment>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<string | null>(faqs[0].id);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 border-t border-cocoa/10 bg-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="font-display text-4xl font-bold leading-tight text-terracotta sm:text-5xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-base text-cocoa/75">Semua yang perlu kamu tahu sebelum membawa pulang tas Elora.</p>
          <div className="mt-6 rounded-3xl bg-cream p-5">
            <p className="text-sm font-semibold text-cocoa">Masih ada pertanyaan?</p>
            <p className="mt-1 text-sm text-muted">Admin kami siap membantu, {store.hours}.</p>
            <a
              href={store.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1F8A4C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#18713D]"
              style={{ transition: 'background-color 150ms ease-out' }}>
              
              <WhatsAppIcon className="h-4 w-4" /> Chat Admin
            </a>
          </div>
        </div>

        <ul className="divide-y divide-cocoa/10 border-y border-cocoa/10">
          {faqs.map((f) => {
            const isOpen = open === f.id;
            return (
              <li key={f.id}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${f.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${f.id}`}
                    onClick={() => setOpen(isOpen ? null : f.id)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left">
                    
                    <span className={`text-base font-semibold sm:text-lg ${isOpen ? 'text-terracotta' : 'text-cocoa'}`} style={{ transition: 'color 150ms ease-out' }}>
                      {f.question}
                    </span>
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? 'bg-terracotta text-white' : 'bg-coral-soft text-terracotta'}`}
                      style={{ transition: 'background-color 150ms ease-out, color 150ms ease-out' }}>
                      
                      <PlusIcon
                        className="h-4 w-4"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 200ms cubic-bezier(0.23, 1, 0.32, 1)' }} />
                      
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen &&
                  <motion.div
                    id={`faq-a-${f.id}`}
                    role="region"
                    aria-labelledby={`faq-q-${f.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden">
                    
                      <div className="ml-4 max-w-2xl space-y-3 border-l-2 border-terracotta/30 pb-6 pl-4 pr-12 text-sm leading-relaxed text-cocoa/80 sm:ml-8 sm:pl-6 sm:text-base">
                        {f.answer.map((p) =>
                      <p key={p}>{p}</p>
                      )}
                        {f.list &&
                      <ul className="space-y-2">
                            {f.list.map((v) =>
                        <li key={v.code} className="flex flex-col gap-1 rounded-2xl bg-cream px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3">
                                <span className="font-mono text-sm font-bold text-terracotta">{v.code}</span>
                                <span className="text-sm text-cocoa/80">{v.text}</span>
                              </li>
                        )}
                          </ul>
                      }
                        {f.closing && <p>{highlightGiftset(f.closing)}</p>}
                        {f.id === 'hadiah' &&
                      <Link to="/gift" className="inline-block text-sm font-semibold text-terracotta hover:underline">
                            Buka Elora Gift Collection →
                          </Link>
                      }
                      </div>
                    </motion.div>
                  }
                </AnimatePresence>
              </li>);

          })}
        </ul>
      </div>
    </section>);

}