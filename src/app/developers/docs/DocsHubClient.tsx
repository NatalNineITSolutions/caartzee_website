'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import '../developers-sections.css';
import '@/sections/header/style.css';
import '@/sections/footer-resources/style.css';
import '@/sections/ask-ai-about-signoz/style.css';

import Dither from '@/sections/header/Dither';
import { DeveloperNavbar, DeveloperSearchDialog } from '@/sections/header/App.jsx';
import candyChaptersRaw from './data/candy-chapters.json';
import {
  CAARTZEE_V2_API_CATALOG,
  type V2EndpointCatalogEntry,
} from './data/v2-api-catalog.data';

const FooterResources = dynamic(() => import('@/sections/footer-resources/App.jsx'), { ssr: false });
const AskAiAboutSignoz = dynamic(() => import('@/sections/ask-ai-about-signoz/App.jsx'), { ssr: false });

const NPM_THEME_SDK = 'https://www.npmjs.com/package/@caartzee/theme-sdk';
const NPM_STOREFRONT_SDK = 'https://www.npmjs.com/package/@caartzee/storefront-sdk';
const VSCODE_CANDY = 'https://marketplace.visualstudio.com/items?itemName=AkhilJinu.candy-language-support';

interface CandyChapter {
  id: string;
  title: string;
  blocks: Array<{ html?: string; code?: string; language?: string }>;
}

const CHAPTERS = candyChaptersRaw as CandyChapter[];

type DocTab = 'candy' | 'api' | 'agent';
type AgentClient = 'cursor' | 'claude' | 'codex' | 'antigravity' | 'cli' | 'mcp';

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard denial
    }
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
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
        fontWeight: 500,
        cursor: 'pointer',
      }}
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Copied' : label}
    </button>
  );
}

function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <div style={{ border: '1px solid #23262e', borderRadius: 6, overflow: 'hidden', margin: '16px 0', background: '#07090d' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          borderBottom: '1px solid #16181d',
          background: '#0e1118',
          fontSize: 11,
          color: '#94a3b8',
          fontFamily: 'ui-monospace, monospace',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Code2 className="w-3.5 h-3.5 text-[#8fa6ff]" />
          {title || 'Code'}
        </span>
        <CopyButton text={code} />
      </div>
      <pre
        style={{
          margin: 0,
          padding: '16px',
          overflowX: 'auto',
          fontSize: 12.5,
          lineHeight: 1.6,
          color: '#e2e8f0',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

const METHOD_COLORS: Record<string, { bg: string; color: string; border: string }> = {
  GET: { bg: 'rgba(74, 240, 181, 0.12)', color: '#4af0b5', border: 'rgba(74, 240, 181, 0.35)' },
  POST: { bg: 'rgba(78, 112, 255, 0.15)', color: '#8fa6ff', border: 'rgba(78, 112, 255, 0.4)' },
  PUT: { bg: 'rgba(255, 205, 86, 0.14)', color: '#ffcd56', border: 'rgba(255, 205, 86, 0.35)' },
  PATCH: { bg: 'rgba(255, 205, 86, 0.14)', color: '#ffcd56', border: 'rgba(255, 205, 86, 0.35)' },
  DELETE: { bg: 'rgba(229, 72, 77, 0.15)', color: '#f87171', border: 'rgba(229, 72, 77, 0.4)' },
};

function getAgentMcpConfig(client: AgentClient, with21st: boolean): string {
  const candyServer = {
    command: 'npx',
    args: ['-y', '@caartzee/theme-sdk@latest', 'mcp'],
  };
  const servers: Record<string, unknown> = {
    'caartzee-candy': candyServer,
  };
  if (with21st) {
    servers['21st'] = {
      url: 'https://21st.dev/api/mcp',
      headers: {
        'x-api-key': '<YOUR_21ST_DEV_API_KEY>',
      },
    };
  }
  if (client === 'cli') {
    return `# 1. Initialize a Candy theme project
npx @caartzee/theme-sdk init my-storefront
cd my-storefront

# 2. Browse & install from 46 native Candy UI sections
npx @caartzee/theme-sdk list
npx @caartzee/theme-sdk search futuristic
npx @caartzee/theme-sdk add hero-spotlight-kinetic product-grid-3d-tilt promo-holographic-drop

# 3. Install Candy Studio AI Skills into your IDE
npx @caartzee/theme-sdk install-skill --client all

# 4. Validate schemas & preview locally
npx @caartzee/theme-sdk validate
npx @caartzee/theme-sdk dev`;
  }
  return JSON.stringify({ mcpServers: servers }, null, 2);
}

const AGENT_CLIENTS: Array<{ id: AgentClient; label: string; configPath: string; skillFlag: string }> = [
  { id: 'cursor', label: 'Cursor', configPath: '.cursor/mcp.json', skillFlag: 'cursor' },
  { id: 'claude', label: 'Claude Code', configPath: '.mcp.json', skillFlag: 'claude' },
  { id: 'codex', label: 'Codex', configPath: '~/.codex/config.toml (or mcp.json)', skillFlag: 'codex' },
  { id: 'antigravity', label: 'Antigravity', configPath: '~/.gemini/config/mcp_config.json', skillFlag: 'antigravity' },
  { id: 'cli', label: 'Candy CLI', configPath: 'Terminal (PowerShell / Bash)', skillFlag: 'all' },
  { id: 'mcp', label: 'Generic MCP', configPath: 'Any Streamable HTTP / Stdio MCP client', skillFlag: 'all' },
];

export default function DocsHubClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const heroRef = useRef<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const rawTab = searchParams.get('tab');
  const activeTab: DocTab = rawTab === 'api' || rawTab === 'agent' ? rawTab : 'candy';

  // Candy Guide state
  const [chapterQuery, setChapterQuery] = useState('');
  const requestedChapter = searchParams.get('chapter');
  const activeChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === requestedChapter) ?? CHAPTERS[0],
    [requestedChapter],
  );
  const chapterIndex = CHAPTERS.indexOf(activeChapter);
  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    if (!q) return CHAPTERS;
    return CHAPTERS.filter((c) => c.title.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
  }, [chapterQuery]);

  // V2 API Reference state
  const [apiSearch, setApiSearch] = useState('');
  const [apiTag, setApiTag] = useState('All');
  const [expandedApiId, setExpandedApiId] = useState<string | null>(CAARTZEE_V2_API_CATALOG[0]?.id ?? null);

  const apiTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of CAARTZEE_V2_API_CATALOG) {
      counts.set(item.tag, (counts.get(item.tag) || 0) + 1);
    }
    return [{ name: 'All', count: CAARTZEE_V2_API_CATALOG.length }, ...Array.from(counts.entries()).map(([name, count]) => ({ name, count }))];
  }, []);

  const filteredEndpoints = useMemo(() => {
    const q = apiSearch.trim().toLowerCase();
    return CAARTZEE_V2_API_CATALOG.filter((ep) => {
      if (apiTag !== 'All' && ep.tag !== apiTag) return false;
      if (!q) return true;
      return (
        ep.path.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        ep.method.toLowerCase().includes(q) ||
        ep.tag.toLowerCase().includes(q) ||
        (ep.sdkMethod || '').toLowerCase().includes(q)
      );
    });
  }, [apiSearch, apiTag]);

  // Agent Setup state
  const [agentClient, setAgentClient] = useState<AgentClient>('cursor');
  const [with21st, setWith21st] = useState(false);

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

  const setTab = (next: DocTab, chapterId?: string) => {
    const params = new URLSearchParams();
    params.set('tab', next);
    if (next === 'candy' && chapterId) params.set('chapter', chapterId);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const activeClientMeta = AGENT_CLIENTS.find((c) => c.id === agentClient) ?? AGENT_CLIENTS[0];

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
            <div className="hero-inner">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
                <Link href="/developers" className="announcement" style={{ textDecoration: 'none', marginBottom: 0 }}>
                  <span className="new-badge">DOCS</span>
                  <span>Caartzee Candy Studio &amp; Developer V2 API Documentation</span>
                </Link>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <a href={NPM_THEME_SDK} target="_blank" rel="noopener noreferrer" className="button small">
                    @caartzee/theme-sdk
                  </a>
                  <a href={NPM_STOREFRONT_SDK} target="_blank" rel="noopener noreferrer" className="button small">
                    @caartzee/storefront-sdk
                  </a>
                  <a href={VSCODE_CANDY} target="_blank" rel="noopener noreferrer" className="button small">
                    VS Code Extension
                  </a>
                </div>
              </div>

              <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', lineHeight: 1.08, marginBottom: 14 }}>
                {activeTab === 'api'
                  ? 'Developer V2 Commerce API Reference'
                  : activeTab === 'agent'
                    ? 'Connect Your AI Coding Agent'
                    : 'Candy Storefront & CLI Documentation'}
              </h1>
              <p style={{ fontSize: 16, color: '#a8b0c0', maxWidth: 740, marginBottom: 28, lineHeight: 1.6 }}>
                {activeTab === 'api'
                  ? `Complete public reference for all ${CAARTZEE_V2_API_CATALOG.length} Caartzee Developer V2 REST APIs, @caartzee/storefront-sdk methods, combo campaigns, guest carts, Razorpay/Stripe checkout, and webhooks.`
                  : activeTab === 'agent'
                    ? 'Connect Cursor, Claude Code, Codex, or Antigravity to Caartzee Candy MCP + Candy Skills—and optionally bridge 21st.dev UI into merchant-editable .candy sections.'
                    : 'Build production, merchant-editable SSR storefronts from your first .candy template and 46 Candy UI sections all the way to checkout and publishing.'}
              </p>

              {/* Tab Switcher */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { id: 'candy' as DocTab, label: `Candy Theme Guide (${CHAPTERS.length})`, icon: BookOpen },
                  { id: 'api' as DocTab, label: `V2 API Reference (${CAARTZEE_V2_API_CATALOG.length})`, icon: Terminal },
                  { id: 'agent' as DocTab, label: 'Connect AI Agent (MCP)', icon: Sparkles },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = activeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 16px',
                        borderRadius: 4,
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: active ? '1px solid #4e70ff' : '1px solid #23262e',
                        background: active ? '#4e70ff' : '#11141c',
                        color: active ? '#ffffff' : '#cbd5e1',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </main>
          {searchOpen && (
            <DeveloperSearchDialog
              close={() => setSearchOpen(false)}
              openAI={() => setTab('agent')}
            />
          )}
        </div>
      </div>

      {/* DOCS BODY */}
      <section style={{ borderTop: '1px solid #16181d', padding: '48px 24px 88px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          {/* TAB 1: CANDY THEME GUIDE */}
          {activeTab === 'candy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Chapter Sidebar */}
              <aside
                className="lg:col-span-3 lg:sticky lg:top-[76px]"
                style={{
                  border: '1px solid #23262e',
                  background: '#0d1017',
                  borderRadius: 6,
                  padding: 16,
                  maxHeight: 'calc(100vh - 96px)',
                  overflowY: 'auto',
                }}
              >
                <div style={{ position: 'relative', marginBottom: 12 }}>
                  <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={chapterQuery}
                    onChange={(e) => setChapterQuery(e.target.value)}
                    placeholder="Find a chapter..."
                    style={{
                      width: '100%',
                      padding: '8px 10px 8px 30px',
                      borderRadius: 4,
                      border: '1px solid #23262e',
                      background: '#0a0c10',
                      color: '#f1f5f9',
                      fontSize: 12.5,
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {filteredChapters.map((ch) => {
                    const idx = String(CHAPTERS.indexOf(ch) + 1).padStart(2, '0');
                    const isCurrent = ch.id === activeChapter.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setTab('candy', ch.id)}
                        style={{
                          textAlign: 'left',
                          padding: '8px 10px',
                          borderRadius: 4,
                          border: 0,
                          cursor: 'pointer',
                          fontSize: 12.5,
                          background: isCurrent ? 'rgba(78, 112, 255, 0.16)' : 'transparent',
                          color: isCurrent ? '#ffffff' : '#94a3b8',
                          fontWeight: isCurrent ? 600 : 400,
                        }}
                      >
                        <span style={{ fontFamily: 'ui-monospace, monospace', opacity: 0.55, marginRight: 8 }}>{idx}</span>
                        {ch.title}
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Active Chapter Article */}
              <article
                className="lg:col-span-9 dev-responsive-pad"
                style={{
                  border: '1px solid #23262e',
                  background: '#0d1017',
                  borderRadius: 6,
                  padding: '32px 36px',
                  minWidth: 0,
                }}
              >
                <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: '#4af0b5', letterSpacing: '0.08em', marginBottom: 8 }}>
                  CHAPTER {String(chapterIndex + 1).padStart(2, '0')} OF {CHAPTERS.length}
                </div>
                <h2 style={{ fontSize: 30, fontWeight: 600, color: '#ffffff', margin: '0 0 24px' }}>
                  {activeChapter.title}
                </h2>

                <div className="candy-doc-prose" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {activeChapter.blocks.map((block, i) =>
                    block.code !== undefined ? (
                      <CodeBlock
                        key={i}
                        code={block.code}
                        title={
                          block.language === 'liquid'
                            ? 'Candy template (.candy)'
                            : block.language === 'json'
                              ? 'JSON'
                              : 'CLI / PowerShell'
                        }
                      />
                    ) : (
                      <div
                        key={i}
                        style={{ fontSize: 14.5, lineHeight: 1.75, color: '#cbd5e1' }}
                        dangerouslySetInnerHTML={{ __html: block.html || '' }}
                      />
                    ),
                  )}
                </div>

                {/* Prev / Next Chapter */}
                <div
                  style={{
                    marginTop: 36,
                    paddingTop: 20,
                    borderTop: '1px solid #1e222b',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  {chapterIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setTab('candy', CHAPTERS[chapterIndex - 1].id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 14px',
                        borderRadius: 4,
                        border: '1px solid #23262e',
                        background: '#11141c',
                        color: '#e2e8f0',
                        fontSize: 13,
                        cursor: 'pointer',
                      }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      {CHAPTERS[chapterIndex - 1].title}
                    </button>
                  ) : (
                    <span />
                  )}
                  {chapterIndex < CHAPTERS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setTab('candy', CHAPTERS[chapterIndex + 1].id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 14px',
                        borderRadius: 4,
                        border: '1px solid #4e70ff',
                        background: 'rgba(78, 112, 255, 0.14)',
                        color: '#ffffff',
                        fontSize: 13,
                        cursor: 'pointer',
                      }}
                    >
                      {CHAPTERS[chapterIndex + 1].title}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            </div>
          )}

          {/* TAB 2: V2 COMMERCE API REFERENCE (99+ ENDPOINTS) */}
          {activeTab === 'api' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Tag Filter Sidebar */}
              <aside
                className="lg:col-span-3 lg:sticky lg:top-[76px]"
                style={{
                  border: '1px solid #23262e',
                  background: '#0d1017',
                  borderRadius: 6,
                  padding: 16,
                  maxHeight: 'calc(100vh - 96px)',
                  overflowY: 'auto',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#8fa6ff', marginBottom: 10 }}>
                  API Categories
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {apiTags.map((t) => {
                    const active = apiTag === t.name;
                    return (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => setApiTag(t.name)}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '7px 10px',
                          borderRadius: 4,
                          border: 0,
                          cursor: 'pointer',
                          fontSize: 12.5,
                          background: active ? 'rgba(78, 112, 255, 0.16)' : 'transparent',
                          color: active ? '#ffffff' : '#94a3b8',
                          fontWeight: active ? 600 : 400,
                        }}
                      >
                        <span>{t.name}</span>
                        <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, opacity: 0.7 }}>{t.count}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Endpoints List */}
              <div className="lg:col-span-9 space-y-4">
                {/* SDK Quick Install Banner */}
                <div style={{ border: '1px solid #23262e', background: '#0d1017', borderRadius: 6, padding: 20 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#ffffff' }}>
                        Official TypeScript SDK: <code style={{ color: '#4af0b5' }}>@caartzee/storefront-sdk</code>
                      </div>
                      <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                        Base URL: <code>https://prod-api.caartzee.com/api/developer/v2</code> · Pass <code>X-Caartzee-Key</code> &amp; <code>X-Caartzee-Store</code>
                      </div>
                    </div>
                    <CopyButton text="npm install @caartzee/storefront-sdk" label="Copy npm install" />
                  </div>
                </div>

                {/* Search Box */}
                <div style={{ position: 'relative' }}>
                  <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    value={apiSearch}
                    onChange={(e) => setApiSearch(e.target.value)}
                    placeholder={`Search ${CAARTZEE_V2_API_CATALOG.length} endpoints (e.g. cart, combo, checkout, payment-gateway, mobile-slider, custom-code)...`}
                    style={{
                      width: '100%',
                      padding: '11px 14px 11px 38px',
                      borderRadius: 6,
                      border: '1px solid #23262e',
                      background: '#0d1017',
                      color: '#ffffff',
                      fontSize: 13.5,
                    }}
                  />
                </div>

                <div style={{ fontSize: 12, color: '#94a3b8' }}>
                  Showing <strong style={{ color: '#fff' }}>{filteredEndpoints.length}</strong> of {CAARTZEE_V2_API_CATALOG.length} endpoints
                </div>

                {/* Endpoint Accordion Cards */}
                <div style={{ border: '1px solid #23262e', borderRadius: 6, overflow: 'hidden', background: '#0d1017' }}>
                  {filteredEndpoints.map((ep: V2EndpointCatalogEntry) => {
                    const isOpen = expandedApiId === ep.id;
                    const badge = METHOD_COLORS[ep.method] || METHOD_COLORS.GET;
                    const curlCmd = `curl -X ${ep.method} "https://prod-api.caartzee.com${ep.fullPath}" \\\n  -H "X-Caartzee-Key: cz_live_YOUR_KEY" \\\n  -H "X-Caartzee-Store: yourstore.caartzee.com"${
                      ep.requestBody ? ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(ep.requestBody)}'` : ''
                    }`;

                    return (
                      <div key={ep.id} style={{ borderBottom: '1px solid #1e222b' }}>
                        <button
                          type="button"
                          onClick={() => setExpandedApiId(isOpen ? null : ep.id)}
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                            background: isOpen ? '#121622' : 'transparent',
                            border: 0,
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flexWrap: 'wrap' }}>
                            <span
                              style={{
                                fontFamily: 'ui-monospace, monospace',
                                fontSize: 11,
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: 4,
                                background: badge.bg,
                                color: badge.color,
                                border: `1px solid ${badge.border}`,
                                minWidth: 58,
                                textAlign: 'center',
                              }}
                            >
                              {ep.method}
                            </span>
                            <code style={{ fontSize: 13, color: '#ffffff', fontFamily: 'ui-monospace, monospace' }}>
                              {ep.path}
                            </code>
                            <span style={{ fontSize: 12.5, color: '#94a3b8' }}>{ep.summary}</span>
                          </div>
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-[#94a3b8] shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[#94a3b8] shrink-0" />
                          )}
                        </button>

                        {isOpen && (
                          <div style={{ padding: '16px 20px 22px', borderTop: '1px solid #1e222b', background: '#090b10' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, fontSize: 11.5 }}>
                              <span style={{ padding: '3px 8px', borderRadius: 4, background: '#16181d', color: '#cbd5e1' }}>
                                Tag: <strong>{ep.tag}</strong>
                              </span>
                              <span style={{ padding: '3px 8px', borderRadius: 4, background: '#16181d', color: '#8fa6ff' }}>
                                Scope: <code>{ep.requiredScope}</code>
                              </span>
                              <span style={{ padding: '3px 8px', borderRadius: 4, background: '#16181d', color: '#4af0b5' }}>
                                Auth: <code>{ep.authMode}</code>
                              </span>
                              {ep.sdkMethod && (
                                <span style={{ padding: '3px 8px', borderRadius: 4, background: 'rgba(78,112,255,0.14)', color: '#ffffff' }}>
                                  SDK: <code>{ep.sdkMethod}</code>
                                </span>
                              )}
                            </div>

                            <CodeBlock code={curlCmd} title="cURL Request" />

                            {ep.requestBody && (
                              <CodeBlock code={JSON.stringify(ep.requestBody, null, 2)} title="Request Body (JSON)" />
                            )}

                            {ep.responseExample && (
                              <CodeBlock code={JSON.stringify(ep.responseExample, null, 2)} title="Response Example (JSON)" />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CONNECT YOUR AI AGENT (MCP & 21ST.DEV BRIDGE) */}
          {activeTab === 'agent' && (
            <div style={{ maxWidth: 980, margin: '0 auto' }}>
              <div style={{ border: '1px solid #23262e', background: '#0d1017', borderRadius: 6, padding: 28 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4af0b5' }}>
                      MCP + Candy Skills Setup
                    </div>
                    <h2 style={{ fontSize: 26, fontWeight: 600, color: '#ffffff', margin: '6px 0 0' }}>
                      Connect Your AI Coding Agent in 60 Seconds
                    </h2>
                  </div>

                  {/* Native vs Extended (+ 21st.dev) Mode Toggle */}
                  <div style={{ display: 'inline-flex', border: '1px solid #23262e', borderRadius: 4, padding: 3, background: '#0a0c10' }}>
                    <button
                      type="button"
                      onClick={() => setWith21st(false)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 3,
                        fontSize: 12,
                        fontWeight: 600,
                        border: 0,
                        cursor: 'pointer',
                        background: !with21st ? '#4e70ff' : 'transparent',
                        color: !with21st ? '#ffffff' : '#94a3b8',
                      }}
                    >
                      Native Candy Mode (Free)
                    </button>
                    <button
                      type="button"
                      onClick={() => setWith21st(true)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 3,
                        fontSize: 12,
                        fontWeight: 600,
                        border: 0,
                        cursor: 'pointer',
                        background: with21st ? '#4e70ff' : 'transparent',
                        color: with21st ? '#ffffff' : '#94a3b8',
                      }}
                    >
                      Extended (+ 21st.dev Bridge)
                    </button>
                  </div>
                </div>

                {/* Agent Client Tabs */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {AGENT_CLIENTS.map((c) => {
                    const active = agentClient === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAgentClient(c.id)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 4,
                          fontSize: 12.5,
                          fontWeight: 500,
                          cursor: 'pointer',
                          border: active ? '1px solid #4e70ff' : '1px solid #23262e',
                          background: active ? 'rgba(78,112,255,0.16)' : '#0a0c10',
                          color: active ? '#ffffff' : '#94a3b8',
                        }}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{ fontSize: 12.5, color: '#94a3b8', marginBottom: 8 }}>
                  Config location: <code style={{ color: '#4af0b5' }}>{activeClientMeta.configPath}</code>
                </div>

                <CodeBlock
                  code={getAgentMcpConfig(agentClient, with21st)}
                  title={agentClient === 'cli' ? 'Candy CLI Quickstart' : `${activeClientMeta.label} MCP Config`}
                />

                <div style={{ marginTop: 24 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#ffffff', marginBottom: 8 }}>
                    Install Versioned Candy Studio Skills
                  </h3>
                  <p style={{ fontSize: 13.5, color: '#a8b0c0', marginBottom: 10 }}>
                    Teaches your AI agent all valid Candy syntax, <code>--sf-*</code> design tokens, Theme Editor schema rules, and commerce bindings so it never hallucinates unsupported tags:
                  </p>
                  <CodeBlock
                    code={`npx @caartzee/theme-sdk install-skill --client ${activeClientMeta.skillFlag}`}
                    title="Install Candy Studio Skill"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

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
