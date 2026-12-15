'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'How much does it cost to start an online store?',
    a: 'The Starter plan costs ₹499 a month for up to 100 products. Payment and delivery charges depend on the providers you choose.',
  },
  {
    q: 'Can I get help in Tamil?',
    a: 'Yes. Ask for a free 30-minute demo in Tamil or English. You don’t need a card or a paid plan to see how it works.',
  },
  {
    q: 'What do I need to set up my shop?',
    a: 'Start with your shop name, product photos, prices and stock details. We can walk you through adding products and choosing payment and delivery options.',
  },
  {
    q: 'Can I keep selling through WhatsApp and Instagram?',
    a: 'Yes. Share your store link in a chat, on WhatsApp Status or in your Instagram bio. Customers can open the link and order on your website.',
  },
  {
    q: 'Can customers pay by UPI or cash on delivery?',
    a: 'Yes. You can accept UPI and card payments. You can also turn on cash on delivery and set a handling fee if needed.',
  },
  {
    q: 'Can I deliver locally and ship to other cities?',
    a: 'Yes. Set different delivery charges by city or state. For example, offer free delivery in Coimbatore and charge for shipping to Salem.',
  },
];

export default function App() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section className="disclosures" id="faq" aria-label="Questions owners ask">
        <div className="faq-container">
          <div className="faq-head">
            <h2>Questions shop owners ask</h2>
            <p>Get help with setup, payments and delivery.</p>
          </div>
          <div className="faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="disclosure-copy">
          <p>
            Read Caartzee’s <a href="/terms-conditions">Terms</a> and <a href="/privacy-policy">Privacy Policy</a> for complete details.
          </p>
        </div>
      </section>
    </>
  );
}
