'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import '../../developers-sections.css';
import '@/sections/header/style.css';
import '@/sections/footer-resources/style.css';
import '@/sections/ask-ai-about-signoz/style.css';

import Dither from '@/sections/header/Dither';
import { DeveloperNavbar, DeveloperSearchDialog } from '@/sections/header/App.jsx';
import { DEVELOPER_BLOG_POSTS, type DeveloperBlogPost } from '../blog-data';

const FooterResources = dynamic(() => import('@/sections/footer-resources/App.jsx'), { ssr: false });
const AskAiAboutSignoz = dynamic(() => import('@/sections/ask-ai-about-signoz/App.jsx'), { ssr: false });

function CopySnippet({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {}
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 4,
        border: '1px solid #23262e',
        background: '#16181d',
        color: copied ? '#4af0b5' : '#cbd5e1',
        fontSize: 11,
        cursor: 'pointer',
      }}
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function BlogPostClient({ post }: { post: DeveloperBlogPost }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const related = DEVELOPER_BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="developers-page-shell">
      {/* EXACT SAME FIXED HEADER & DITHER HERO AS /developers */}
      <div className="header-root">
        <div className="site-section" style={{ minHeight: 'auto' }}>
          <DeveloperNavbar openSearch={() => setSearchOpen(true)} />
          <main
            className="hero"
            ref={heroRef as React.RefObject<HTMLElement>}
            style={{ minHeight: 'auto', paddingBottom: '56px' }}
          >
            <Dither container={heroRef} />
            <div className="bottom-fade" />
            <div className="hero-inner" style={{ maxWidth: 920 }}>
              <Link
                href="/developers#customers"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  color: '#94a3b8',
                  textDecoration: 'none',
                  marginBottom: 20,
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Caartzee Developers
              </Link>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: post.accent,
                    border: `1px solid ${post.accent}55`,
                    background: `${post.accent}1a`,
                    padding: '3px 10px',
                    borderRadius: 999,
                  }}
                >
                  {post.badge}
                </span>
                <span style={{ fontSize: 12.5, color: '#94a3b8' }}>
                  {post.publishedAt} · {post.readTime}
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 48px)', lineHeight: 1.1, marginBottom: 18 }}>
                {post.title}
              </h1>
              <p style={{ fontSize: 17, color: '#a8b0c0', lineHeight: 1.65, marginBottom: 28 }}>
                {post.excerpt}
              </p>

              {/* Author Bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '999px',
                    objectFit: 'cover',
                    border: '2px solid #23262e',
                  }}
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#ffffff' }}>{post.author.name}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{post.author.role}</div>
                </div>
              </div>
            </div>
          </main>
          {searchOpen && (
            <DeveloperSearchDialog
              close={() => setSearchOpen(false)}
              openAI={() => window.open('/developers/docs?tab=agent', '_self')}
            />
          )}
        </div>
      </div>

      {/* ARTICLE BODY */}
      <article style={{ borderTop: '1px solid #16181d', padding: '56px 24px 80px' }}>
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 40 }}>
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 style={{ fontSize: 26, fontWeight: 600, color: '#ffffff', margin: '0 0 14px', letterSpacing: '-0.015em' }}>
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para, i) => (
                <p key={i} style={{ fontSize: 15.5, lineHeight: 1.8, color: '#cbd5e1', margin: '0 0 14px' }}>
                  {para}
                </p>
              ))}
              {sec.code && (
                <div style={{ border: '1px solid #23262e', borderRadius: 6, overflow: 'hidden', margin: '20px 0', background: '#07090d' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 14px',
                      borderBottom: '1px solid #16181d',
                      background: '#0e1118',
                      fontSize: 11.5,
                      color: '#94a3b8',
                      fontFamily: 'ui-monospace, monospace',
                    }}
                  >
                    <span>{sec.code.title}</span>
                    <CopySnippet text={sec.code.content} />
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: 18,
                      overflowX: 'auto',
                      fontSize: 13,
                      lineHeight: 1.65,
                      color: '#e2e8f0',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    }}
                  >
                    <code>{sec.code.content}</code>
                  </pre>
                </div>
              )}
              {sec.bullets && (
                <ul style={{ margin: '12px 0 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {sec.bullets.map((b) => (
                    <li key={b} style={{ fontSize: 15, lineHeight: 1.7, color: '#cbd5e1' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Article CTA */}
          <div
            style={{
              border: '1px solid #23262e',
              background: '#0d1018',
              padding: '28px 30px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#ffffff' }}>Ready to try this in your project?</div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>
                Explore the full interactive documentation or register free in the Caartzee Developer Portal.
              </div>
            </div>
            <Link
              href={post.ctaHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 4,
                background: '#4e70ff',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {post.ctaLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* More Developer Guides */}
          <div style={{ paddingTop: 24, borderTop: '1px solid #1e222b' }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8fa6ff', marginBottom: 16 }}>
              More from Caartzee Developers
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/developers/blog/${rel.slug}`}
                  style={{
                    display: 'block',
                    padding: 20,
                    border: '1px solid #23262e',
                    background: '#0d1017',
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: rel.accent, letterSpacing: '0.08em' }}>
                    {rel.badge}
                  </span>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#ffffff', marginTop: 8, lineHeight: 1.4 }}>
                    {rel.shortTitle}
                  </div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>{rel.readTime} →</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* EXACT SAME FOOTER & ASK AI BAR AS /developers */}
      <div className="footer-resources-root">
        <FooterResources />
      </div>
      <div className="ask-ai-about-signoz-root">
        <AskAiAboutSignoz />
      </div>
    </div>
  );
}
