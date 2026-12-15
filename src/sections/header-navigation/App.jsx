'use client';
import { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const WHATSAPP_URL = 'https://wa.me/918122471994?text=Hi%20Caartzee%2C%20I%20would%20like%20to%20book%20a%20free%2030-minute%20demo%20for%20my%20retail%20shop.';

const menus = {
  Features: [
    ['Selling on WhatsApp', '#problems'],
    ['Online store builder', '#solution'],
    ['Payments & delivery', '#integrations'],
    ['Shop examples', '#tamil-nadu'],
  ],
  'How it works': [
    ['Your free demo', '#how-it-works'],
    ['Compare plans', '#plans'],
    ['Retailer story', '#testimonial'],
  ],
};

const items = ['Features', 'How it works', 'Plans', 'FAQ', 'Become a partner'];

const quickSearchLinks = [
  { label: 'Become a partner — Developers & Agencies', href: '/developers' },
  { label: 'Free 30-minute demo in Tamil or English', href: '#demo-form' },
  { label: 'Plans from ₹499/month', href: '#plans' },
  { label: 'Online store builder, orders and stock', href: '#solution' },
  { label: 'Share your store on WhatsApp', href: '#problems' },
  { label: 'UPI payments and delivery', href: '#integrations' },
  { label: 'Tamil Nadu shops and boutiques', href: '#tamil-nadu' },
  { label: 'Common questions (FAQ)', href: '#faq' },
];

function Icon({ type = 'search', ...props }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      {type === 'search' ? (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m16.05 16.05 3.95 3.95" />
        </>
      ) : (
        <path
          d={
            type === 'close'
              ? 'm6.5 6.5 11 11m0-11-11 11'
              : type === 'right'
                ? 'm9 4 8 8-8 8'
                : type === 'left'
                  ? 'm15 4-8 8 8 8'
                  : 'm4 9 8 8 8-8'
          }
        />
      )}
    </svg>
  );
}

function NavLink({ entry, onNavigate, ...props }) {
  const href = entry[1];
  const isExternal = href.startsWith('https:');
  return (
    <a
      href={href}
      onClick={onNavigate}
      {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...props}
    >
      {entry[0]}
    </a>
  );
}

export default function App() {
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(false);
  const [download, setDownload] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [sub, setSub] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [modalSubmitting, setModalSubmitting] = useState(false);
  const [modalForm, setModalForm] = useState({ name: '', phone: '', category: 'Clothing and boutique' });

  const navRef = useRef(null);
  const timer = useRef(null);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);

  const closeSearch = () => {
    setSearch(false);
    setQuery('');
    setResult(false);
  };
  const closeMobile = () => {
    setMobile(false);
    setSub(null);
    setQuery('');
    setResult(false);
  };

  useEffect(() => {
    setResult(false);
    if (query.trim()) {
      const t = setTimeout(() => setResult(true), 250);
      return () => clearTimeout(t);
    }
  }, [query]);

  useEffect(() => {
    if (search) inputRef.current?.focus();
  }, [search]);

  useEffect(() => {
    if (download) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [download]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') {
        if (download) setDownload(false);
        else if (mobile) closeMobile();
        else if (!search) {
          setOpen(null);
          setHover(null);
        }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [download, mobile, search]);

  useEffect(() => {
    const el = navRef.current?.querySelectorAll(':scope > li')[items.indexOf(hover ?? open)];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
    else setIndicator((v) => ({ ...v, opacity: 0 }));
  }, [hover, open]);

  const enter = (name) => {
    clearTimeout(timer.current);
    setHover(name);
    setOpen(menus[name] ? name : null);
  };
  const leave = () => {
    setHover(null);
    timer.current = setTimeout(() => setOpen(null), 180);
  };
  const showDemoModal = (e) => {
    e.preventDefault();
    setOpen(null);
    setHover(null);
    closeSearch();
    closeMobile();
    setModalSubmitted(false);
    setDownload(true);
  };

  const filteredLinks = quickSearchLinks.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="app">
      {(search || mobile) && (
        <div
          className={'backdrop ' + (mobile ? 'mobile-backdrop' : '')}
          onClick={() => {
            closeSearch();
            closeMobile();
          }}
        />
      )}
      <section className="header-section" aria-label="Header navigation">
        <header>
          <div className="desktop-bar">
            <a href="#top" className="brand" aria-label="Caartzee Home">
              <img src="/images/landing/caartzee-logo.webp" alt="Caartzee" />
            </a>
            <nav className={'desktop-nav ' + (search ? 'search-active' : '')} aria-label="Main navigation">
              <ul ref={navRef} className="nav-items" onMouseLeave={leave}>
                <div className="nav-indicator" style={indicator} />
                {items.map((name) => (
                  <li key={name} onMouseEnter={() => enter(name)} onMouseLeave={() => setHover(null)}>
                    {menus[name] ? (
                      <button
                        className="nav-control"
                        onClick={() => {
                          setOpen(name);
                          setHover(name);
                        }}
                        onFocus={() => enter(name)}
                        aria-expanded={open === name}
                      >
                        {name}
                        <Icon type="down" className={open === name ? 'chevron rotated' : 'chevron'} />
                      </button>
                    ) : (
                      <NavLink
                        className="nav-control"
                        entry={[
                          name,
                          name === 'Plans'
                            ? '#plans'
                            : name === 'Become a partner'
                              ? '/developers'
                              : '#faq',
                        ]}
                      />
                    )}
                    {menus[name] && (
                      <div
                        className={'dropdown-bridge ' + (open === name ? 'is-open' : '')}
                        onMouseEnter={() => {
                          clearTimeout(timer.current);
                          setOpen(name);
                        }}
                      >
                        <div className="dropdown">
                          <ul>
                            {menus[name].map((entry) => (
                              <li key={entry[0]}>
                                <NavLink entry={entry} onNavigate={() => setOpen(null)} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              {search && (
                <div className="search-layer">
                  <div className="search-bar">
                    <label>
                      <Icon />
                      <input
                        ref={inputRef}
                        aria-label="Search Caartzee"
                        type="search"
                        placeholder="Search plans, features, payments..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </label>
                    <button aria-label="Cancel" className="cancel" onClick={closeSearch}>
                      <Icon type="close" />
                    </button>
                  </div>
                  {query.trim() && (
                    <div className="search-results" role="status">
                      {result ? (
                        filteredLinks.length > 0 ? (
                          filteredLinks.map((hit) => (
                            <a key={hit.label} href={hit.href} className="search-hit" onClick={closeSearch}>
                              <span>{hit.label}</span>
                              <Icon type="right" />
                            </a>
                          ))
                        ) : (
                          <>
                            <Icon />
                            <span>No matching sections found</span>
                          </>
                        )
                      ) : (
                        <span className="loader" />
                      )}
                    </div>
                  )}
                </div>
              )}
            </nav>
            <div className="actions">
              {!search && (
                <button
                  className="search-button"
                  aria-label="Search"
                  onClick={() => {
                    setOpen(null);
                    setHover(null);
                    setSearch(true);
                  }}
                >
                  <Icon />
                </button>
              )}
              <ShinyButton
                label="Book Free Demo"
                onClick={showDemoModal}
                style={{ padding: '13px 24px', fontSize: '15px' }}
              />
            </div>
          </div>

          <div className="mobile-bar">
            <a className="brand" href="#top" aria-label="Caartzee Home">
              <img src="/images/landing/caartzee-logo.webp" alt="Caartzee" />
            </a>
            <div className="actions">
              <ShinyButton
                label="Free Demo"
                onClick={showDemoModal}
                style={{ padding: '10px 16px', fontSize: '13.5px', minHeight: '42px' }}
              />
              <button
                className={'menu-toggle ' + (mobile ? 'is-active' : '')}
                aria-label={mobile ? 'Close menu' : 'Open menu'}
                aria-expanded={mobile}
                aria-controls="mobile-nav"
                onClick={() => (mobile ? closeMobile() : setMobile(true))}
              >
                <span className="hamburger">
                  <i />
                  <i />
                  <i />
                </span>
                <Icon type="close" />
              </button>
            </div>
            {mobile && (
              <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
                <div className={'mobile-main ' + (sub ? 'behind' : '')}>
                  <div className="mobile-search">
                    <label>
                      <Icon />
                      <input
                        aria-label="Search"
                        placeholder="Search Caartzee..."
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      {query && (
                        <button aria-label="Clear" onClick={() => setQuery('')}>
                          <Icon type="close" />
                        </button>
                      )}
                    </label>
                  </div>
                  {query ? (
                    <div className="mobile-results">
                      {result ? (
                        filteredLinks.length > 0 ? (
                          filteredLinks.map((hit) => (
                            <a key={hit.label} href={hit.href} className="search-hit" onClick={closeMobile}>
                              <span>{hit.label}</span>
                            </a>
                          ))
                        ) : (
                          <>
                            <Icon />
                            <span>No matching sections found</span>
                          </>
                        )
                      ) : (
                        <span className="loader" />
                      )}
                    </div>
                  ) : (
                    <ul>
                      {items.map((name) => (
                        <li key={name}>
                          {menus[name] ? (
                            <button onClick={() => setSub(name)}>
                              {name}
                              <Icon type="right" />
                            </button>
                          ) : (
                            <NavLink
                              entry={[
                                name,
                                name === 'Plans'
                                  ? '#plans'
                                  : name === 'Become a partner'
                                    ? '/developers'
                                    : '#faq',
                              ]}
                              onNavigate={closeMobile}
                            />
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {sub && (
                  <div className="mobile-sub" key={sub}>
                    <button
                      className="back-button"
                      onClick={() => setSub(null)}
                      aria-label={'Go back to main menu from ' + sub}
                    >
                      <Icon type="left" />
                      {sub}
                    </button>
                    <ul>
                      {menus[sub].map((entry) => (
                        <li key={entry[0]}>
                          <NavLink entry={entry} onNavigate={closeMobile} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </nav>
            )}
          </div>
        </header>
      </section>

      <dialog
        ref={dialogRef}
        className="download-modal"
        onCancel={() => setDownload(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            const b = e.currentTarget.getBoundingClientRect();
            if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
              setDownload(false);
          }
        }}
        aria-labelledby="download-title"
      >
        <button className="modal-close" aria-label="Close modal" onClick={() => setDownload(false)}>
          <Icon type="close" />
        </button>
        <div className="download-grid">
          <div>
            <h3 id="download-title">Book a free 30-minute demo</h3>
            <p className="modal-sub">See how customers order from a shop like yours.</p>
            {modalSubmitted ? (
              <p className="modal-sub" style={{ opacity: 1, color: '#3c315b' }}>
                Thank you! We’ll call you to arrange your demo.
              </p>
            ) : (
              <form
                className="modal-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const cleanPhone = modalForm.phone.replace(/\D/g, '');
                  if (!modalForm.name.trim() || modalSubmitting) return;
                  if (cleanPhone.length !== 10) {
                    window.dispatchEvent(
                      new CustomEvent('caartzee-toast', {
                        detail: {
                          type: 'error',
                          title: 'Invalid Phone Number',
                          description: 'Please enter a valid 10-digit mobile number.',
                        },
                      })
                    );
                    return;
                  }
                  setModalSubmitting(true);
                  try {
                    const res = await fetch('/api/zeedone-lead', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        name: modalForm.name,
                        mobile: cleanPhone,
                        category: modalForm.category,
                        identifier: 'website:landing_page',
                      }),
                    });
                    const json = await res.json();
                    if (!res.ok || !json.success) {
                      throw new Error(json.message || 'Unable to submit right now.');
                    }
                    setModalSubmitted(true);
                    setDownload(false);
                    window.dispatchEvent(
                      new CustomEvent('caartzee-toast', {
                        detail: {
                          type: 'success',
                          title: 'Demo request received',
                          description: `Thanks ${modalForm.name}! We’ll call ${cleanPhone} to arrange your demo.`,
                        },
                      })
                    );
                    setModalForm({ name: '', phone: '', category: 'Clothing and boutique' });
                  } catch (err) {
                    window.dispatchEvent(
                      new CustomEvent('caartzee-toast', {
                        detail: {
                          type: 'error',
                          title: 'Could Not Book Demo',
                          description: err?.message || 'Please try again in a moment.',
                        },
                      })
                    );
                  } finally {
                    setModalSubmitting(false);
                  }
                }}
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  aria-label="Your name"
                  value={modalForm.name}
                  onChange={(e) => setModalForm({ ...modalForm, name: e.target.value })}
                />
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                  placeholder="10-digit mobile / WhatsApp number"
                  aria-label="10-digit mobile or WhatsApp number"
                  value={modalForm.phone}
                  onChange={(e) =>
                    setModalForm({ ...modalForm, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                  }
                />
                <select
                  aria-label="What do you sell?"
                  value={modalForm.category}
                  onChange={(e) => setModalForm({ ...modalForm, category: e.target.value })}
                >
                  <option value="Clothing and boutique">Sarees, clothing and boutiques</option>
                  <option>Grocery and provisions</option>
                  <option>Electronics and mobiles</option>
                  <option>Gifts and home decor</option>
                  <option value="D2C brands">My own brand</option>
                  <option>Other retail shop</option>
                </select>
                <ShinyButton
                  type="submit"
                  label={modalSubmitting ? 'Booking...' : 'Book my free demo'}
                  disabled={modalSubmitting}
                  style={{ width: '100%', padding: '14px 24px', fontSize: '16px' }}
                />
                <p className="modal-note">Choose Tamil or English. No card needed.</p>
              </form>
            )}
          </div>
          <div className="extensions">
            <h3>Have a question?</h3>
            <p className="modal-sub">Ask us on WhatsApp or compare monthly plans.</p>
            <div className="extension-links">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <span>Chat on WhatsApp</span>
              </a>
              <a href="#plans" onClick={() => setDownload(false)}>
                <span>See plans from ₹499/month</span>
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
