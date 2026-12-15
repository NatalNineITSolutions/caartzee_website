'use client';
import { DEVELOPER_BLOG_POSTS } from '@/app/developers/blog/blog-data';

const portal = 'https://app.caartzee.com';

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ButtonContent({ children }) {
  return (
    <>
      {children}
      <Arrow />
    </>
  );
}

function Highlight({ children, category, title, className }) {
  return (
    <figure className={className}>
      <blockquote>{children}</blockquote>
      <figcaption>
        <span className="person">
          <strong>{title}</strong>
          <span>{category}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function App() {
  return (
    <main>
      <section id="customers" aria-label="Caartzee developer capabilities and blog articles">
        <div className="section-inner">
          <div className="testimonials">
            <Highlight className="oracle" category="NATIVE SSR THEMES" title="Candy Studio & Theme Editor">
              Every native .candy section includes validated &#123;% schema %&#125; controls, &#123;&#123; block.candy_attributes &#125;&#125;, and --sf-* merchant design tokens so store owners edit copy, banners, and layouts live without touching code.
            </Highlight>
            <Highlight className="shaped" category="HEADLESS & MOBILE APPS" title="@caartzee/storefront-sdk + V2 APIs">
              Build React, Next.js, Flutter, or React Native storefronts backed by 99+ V2 Commerce REST APIs—complete with guest carts, flexible combo offers, Razorpay, Cashfree, Stripe, Shiprocket, Google Login, and HMAC webhooks.
            </Highlight>
          </div>

          <div className="customer-summary">
            <div className="hatching" aria-hidden="true" />
            <div className="summary-row">
              <p>
                Built for <strong>developers, freelancers &amp; agencies</strong>—free developer tooling, 1-click store transfers, and recurring partner commissions.
              </p>
              <a className="button" href={portal + '/developer/register'} target="_blank" rel="noopener noreferrer">
                <ButtonContent>Join Partner Program</ButtonContent>
              </a>
            </div>
          </div>

          <div className="articles">
            {DEVELOPER_BLOG_POSTS.map((post) => (
              <a className="article" href={`/developers/blog/${post.slug}`} key={post.slug}>
                <span
                  className="article-image"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '20px',
                    background: `radial-gradient(circle at 85% 20%, ${post.accent}2e 0%, transparent 58%), #0c0f16`,
                    border: '1px solid #23262e',
                    aspectRatio: '16 / 9',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: post.accent, fontFamily: 'ui-monospace, monospace' }}>
                      {post.coverEyebrow}
                    </span>
                    <span style={{ fontSize: 10, color: '#94a3b8' }}>{post.readTime}</span>
                  </div>

                  <div style={{ fontSize: 19, fontWeight: 600, color: '#ffffff', lineHeight: 1.22, letterSpacing: '-0.02em', maxWidth: '78%' }}>
                    {post.coverHeadline}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '999px',
                          objectFit: 'cover',
                          border: `1.5px solid ${post.accent}`,
                          position: 'static',
                          flexShrink: 0,
                        }}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                        <span style={{ fontSize: 11.5, fontWeight: 600, color: '#f1f5f9' }}>{post.author.name}</span>
                        <span style={{ fontSize: 10, color: '#94a3b8' }}>{post.author.role}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 10, color: '#cbd5e1', background: 'rgba(255,255,255,0.06)', border: '1px solid #23262e', padding: '3px 8px', borderRadius: 999 }}>
                      {post.coverChips[0]}
                    </span>
                  </div>
                </span>
                <span className="article-title">{post.shortTitle}</span>
                <span className="button read-more">
                  <ButtonContent>Read article</ButtonContent>
                </span>
              </a>
            ))}
          </div>

          <div className="bottom-rule">
            <div className="hatching" aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>
  );
}
