import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/content';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-editorial-list">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className={`faq-editorial-row ${isOpen ? 'is-open' : ''}`} key={item.q}>
            <button
              type="button"
              className="faq-editorial-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span className="faq-editorial-num">0{idx + 1}</span>
              <span className="faq-editorial-q">{item.q}</span>
              <span className="faq-editorial-toggle" aria-hidden="true">
                {isOpen ? <Minus size={17} /> : <Plus size={17} />}
              </span>
            </button>
            <div className="faq-panel">
              <div className="faq-panel-inner">
                <p className="faq-editorial-a">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
