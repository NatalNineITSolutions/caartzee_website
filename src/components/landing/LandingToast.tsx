'use client';

import { useEffect, useState } from 'react';

export interface ToastPayload {
  id: number;
  type: 'success' | 'error';
  title: string;
  description: string;
}

export default function LandingToast() {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ type?: 'success' | 'error'; title: string; description: string }>;
      const id = Date.now() + Math.random();
      const next: ToastPayload = {
        id,
        type: custom.detail?.type || 'success',
        title: custom.detail?.title || 'Request received!',
        description: custom.detail?.description || 'Our team will reach out shortly.',
      };
      setToasts((prev) => [...prev.slice(-2), next]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5200);
    };

    window.addEventListener('caartzee-toast', handler);
    return () => window.removeEventListener('caartzee-toast', handler);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: 'min(400px, calc(100vw - 32px))',
        width: '100%',
        pointerEvents: 'none',
      }}
    >
      <style>{`
        @keyframes caartzeeToastIn {
          from { opacity: 0; transform: translateY(18px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes caartzeeToastBar {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        return (
          <div
            key={toast.id}
            role="status"
            style={{
              pointerEvents: 'auto',
              position: 'relative',
              overflow: 'hidden',
              background: '#14121F',
              color: '#FFFFFF',
              borderRadius: '18px',
              border: `1px solid ${isSuccess ? 'rgba(22, 163, 74, 0.45)' : 'rgba(239, 68, 68, 0.45)'}`,
              boxShadow: '0 20px 48px rgba(20, 18, 31, 0.36)',
              padding: '16px 18px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
              animation: 'caartzeeToastIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                background: isSuccess ? 'rgba(22, 163, 74, 0.18)' : 'rgba(239, 68, 68, 0.18)',
                color: isSuccess ? '#4ADE80' : '#F87171',
              }}
            >
              {isSuccess ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '15px', fontWeight: 600, lineHeight: '20px', color: '#FFFFFF' }}>
                {toast.title}
              </div>
              <div style={{ fontSize: '13.5px', lineHeight: '19px', color: 'rgba(255, 255, 255, 0.78)', marginTop: '4px' }}>
                {toast.description}
              </div>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              style={{
                background: 'transparent',
                border: 0,
                color: 'rgba(255, 255, 255, 0.55)',
                cursor: 'pointer',
                padding: '2px 4px',
                fontSize: '18px',
                lineHeight: 1,
              }}
            >
              ×
            </button>
            <span
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: '3px',
                transformOrigin: 'left center',
                background: isSuccess ? 'linear-gradient(90deg, #16A34A, #6D3DF5)' : '#EF4444',
                animation: 'caartzeeToastBar 5.2s linear forwards',
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
