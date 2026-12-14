'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'Do I need technical skills?',
    a: 'No. Our team sets things up with you and explains each step in plain language.',
  },
  {
    q: 'Is the demo really free?',
    a: 'Yes. There is no charge and no card needed to see how Caartzee works.',
  },
  {
    q: 'How long to start selling online?',
    a: 'Most retail shops go live within 24 to 48 hours once your product list and prices are ready, with guided onboarding from our team.',
  },
  {
    q: 'Is Caartzee a good Shopify alternative for Indian retailers?',
    a: 'Caartzee is built for Indian businesses, with simple plans from Rs. 499 per month, UPI & local shipping support, and help in Tamil or English. We are happy to show you the differences in the demo.',
  },
];

export default function App() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <main>
      <section className="disclosures" id="faq" aria-label="Questions owners ask">
        <div className="faq-container">
          <div className="faq-head">
            <h2>Good questions, honest answers</h2>
            <p>Everything retail owners across Tamil Nadu ask before booking a free demo.</p>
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
            Plans start at Rs. 499/month. Payment gateway transaction charges and third-party courier delivery rates
            apply as per your chosen provider. Review Caartzee&apos;s{' '}
            <a href="/terms-conditions">Terms</a> and <a href="/privacy-policy">Privacy Policy</a> for complete details.
          </p>
          <p>
            Developers and agencies joining the Caartzee Developers Partnership receive API sandbox access, technical
            documentation, and transparent partner revenue terms.
          </p>
        </div>
      </section>
    </main>
  );
}
