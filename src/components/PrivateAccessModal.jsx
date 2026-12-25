import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowUpRightFromSquare,
  FaDownload,
  FaEye,
  FaFilePdf,
  FaLock,
  FaRightFromBracket,
  FaShieldHalved,
  FaXmark,
} from 'react-icons/fa6';
import { fetchWebsiteViews } from '../utils/viewTracker';
import './PrivateAccessModal.css';

function formatLastVisited(date) {
  if (!date) return 'Not recorded yet';
  try {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return 'Unavailable';
  }
}

export default function PrivateAccessModal({ open, onClose }) {
  const [checking, setChecking] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [cvs, setCvs] = useState([]);
  const [passkey, setPasskey] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ totalViews: null, lastVisitedAt: null, loading: false, available: true });
  const inputRef = useRef(null);

  const loadStats = useCallback(async () => {
    setStats((prev) => ({ ...prev, loading: true }));
    const res = await fetchWebsiteViews();
    setStats({
      totalViews: res.totalViews,
      lastVisitedAt: res.lastVisitedAt,
      available: res.available,
      loading: false,
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const checkSession = async () => {
      setChecking(true);
      setError('');
      try {
        const res = await fetch('/api/private-access', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        });
        if (!active) return;
        if (res.ok) {
          const data = await res.json();
          if (data?.authenticated) {
            setAuthenticated(true);
            setCvs(Array.isArray(data.cvs) ? data.cvs : []);
            loadStats();
          } else {
            setAuthenticated(false);
            setCvs([]);
          }
        } else {
          setAuthenticated(false);
          setCvs([]);
        }
      } catch {
        if (active) {
          setAuthenticated(false);
          setCvs([]);
        }
      } finally {
        if (active) setChecking(false);
      }
    };

    checkSession();
    return () => {
      active = false;
    };
  }, [open, loadStats]);

  // Lock background scroll & support Escape close
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && !checking && !authenticated) {
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [open, checking, authenticated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!passkey.trim() || submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/private-access', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        setError(data?.error || 'Access denied.');
        setPasskey('');
        inputRef.current?.focus();
        return;
      }
      setPasskey('');
      setAuthenticated(true);
      setCvs(Array.isArray(data.cvs) ? data.cvs : []);
      loadStats();
    } catch {
      setError('Unable to verify right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLock = async () => {
    try {
      await fetch('/api/private-access', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
    } catch {
      // Clear local state regardless
    }
    setAuthenticated(false);
    setCvs([]);
    setPasskey('');
    setError('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="pa-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pa-modal-title"
        >
          <motion.div
            className="pa-modal glass-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pa-header">
              <div className="pa-header__title-wrap">
                <span className="pa-header__icon" aria-hidden="true">
                  <FaShieldHalved size={15} />
                </span>
                <div>
                  <h2 id="pa-modal-title" className="pa-title">VTN PRIVATE ACCESS</h2>
                  <p className="pa-subtitle">
                    {authenticated ? 'Authorized Admin Console' : 'Restricted Administrator Portal'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="pa-close"
                onClick={onClose}
                aria-label="Close modal"
              >
                <FaXmark size={16} />
              </button>
            </div>

            {checking ? (
              <div className="pa-loading">
                <span className="pa-spinner" aria-hidden="true" />
                <span>Verifying session…</span>
              </div>
            ) : !authenticated ? (
              <form className="pa-form" onSubmit={handleSubmit} autoComplete="off">
                <div className="pa-lock-banner">
                  <FaLock size={14} aria-hidden="true" />
                  <span>Enter the 12 passkey</span>
                </div>

                <label className="pa-label" htmlFor="vtn-pa-input">
                  Passkey
                </label>
                <input
                  ref={inputRef}
                  id="vtn-pa-input"
                  type="password"
                  className="pa-input"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="off"
                  spellCheck="false"
                />

                {error && (
                  <p className="pa-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary pa-submit"
                  disabled={submitting || !passkey.trim()}
                >
                  {submitting ? 'Verifying…' : 'Unlock'}
                </button>
              </form>
            ) : (
              <div className="pa-dashboard">
                <div className="pa-stats-card">
                  <div className="pa-stats-card__left">
                    <span className="pa-stats-card__icon" aria-hidden="true">
                      <FaEye size={16} />
                    </span>
                    <div>
                      <span className="pa-stats-card__label">Website Views</span>
                      <strong className="pa-stats-card__value">
                        {stats.loading
                          ? '…'
                          : stats.available && typeof stats.totalViews === 'number'
                            ? stats.totalViews.toLocaleString()
                            : 'Unavailable'}
                      </strong>
                    </div>
                  </div>
                  <div className="pa-stats-card__meta">
                    <span>Last visit</span>
                    <strong>
                      {stats.loading ? '…' : formatLastVisited(stats.lastVisitedAt)}
                    </strong>
                  </div>
                </div>

                <div className="pa-cvs-section">
                  <div className="pa-cvs-header">
                    <h3>Private CV Vault</h3>
                    <span>{cvs.length} files</span>
                  </div>

                  <div className="pa-cvs-list">
                    {cvs.map((cv) => (
                      <div key={cv.id} className="pa-cv-item">
                        <div className="pa-cv-item__info">
                          <span className="pa-cv-item__pdf" aria-hidden="true">
                            <FaFilePdf size={16} />
                          </span>
                          <div className="pa-cv-item__text">
                            <strong>{cv.label}</strong>
                            <span>{cv.description}</span>
                          </div>
                        </div>
                        <div className="pa-cv-item__actions">
                          <a
                            href={`/api/private-cv?cv=${encodeURIComponent(cv.id)}&mode=view`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pa-cv-btn pa-cv-btn--ghost"
                          >
                            <span>View</span>
                            <FaArrowUpRightFromSquare size={10} aria-hidden="true" />
                          </a>
                          <a
                            href={`/api/private-cv?cv=${encodeURIComponent(cv.id)}`}
                            download={cv.filename}
                            className="pa-cv-btn pa-cv-btn--primary"
                          >
                            <FaDownload size={10} aria-hidden="true" />
                            <span>Save</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pa-footer">
                  <button
                    type="button"
                    className="btn btn-secondary pa-lock-btn"
                    onClick={handleLock}
                  >
                    <FaRightFromBracket size={12} aria-hidden="true" />
                    <span>Lock Vault</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
