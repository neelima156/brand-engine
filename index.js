import { useState } from 'react'
import Head from 'next/head'

const THREADS = [
  { id: 'mcp', label: 'MCP Architect' },
  { id: 'journey', label: 'The Real Journey' },
  { id: 'strength', label: 'Strength + Systems' }
]

const OUTPUTS = [
  { key: 'linkedin_post', label: 'LinkedIn Post', badge: '150–300 words' },
  { key: 'carousel_outline', label: 'LinkedIn Carousel', badge: '5–7 slides' },
  { key: 'medium_draft', label: 'Medium Article Draft', badge: 'Long-form' },
  { key: 'short_teaser', label: 'Short-form Teaser', badge: 'Stories / X' },
  { key: 'instagram_caption', label: 'Instagram Caption', badge: '@itsneelimav' }
]

export default function BrandEngine() {
  const [rawInput, setRawInput] = useState('')
  const [thread, setThread] = useState('mcp')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')

  async function generate() {
    if (!rawInput.trim()) return
    setLoading(true)
    setError('')
    setResults(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawInput: rawInput.trim(), thread })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setResults(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function copyText(key, text) {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <>
      <Head>
        <title>Brand Engine — Neelima V</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Mono:wght@300;400&family=Nunito+Sans:wght@300;400;600&display=swap" rel="stylesheet" />
      </Head>

      <main style={s.main}>
        {/* Header */}
        <div style={s.header}>
          <div style={s.headerInner}>
            <span style={s.logo}>Neelima <span style={s.logoAccent}>V.</span></span>
            <span style={s.logoSub}>Brand Engine</span>
          </div>
        </div>

        <div style={s.container}>
          {/* Hero */}
          <div style={s.hero}>
            <h1 style={s.heroTitle}>Raw thought <em style={s.heroEm}>→</em> 5 pieces</h1>
            <p style={s.heroSub}>Your voice. Your cross-industry angle. Your banned phrases already filtered out.</p>
          </div>

          {/* Input */}
          <div style={s.card}>
            <label style={s.fieldLabel}>Your raw thought</label>
            <textarea
              style={s.textarea}
              value={rawInput}
              onChange={e => setRawInput(e.target.value)}
              placeholder="Type anything real — a work lesson, a CVS architecture insight, your son's ECRL win, a fitness breakthrough, a challenge you worked through today..."
              rows={5}
            />

            <label style={{ ...s.fieldLabel, marginTop: '1.25rem' }}>Content thread</label>
            <div style={s.threads}>
              {THREADS.map(t => (
                <button
                  key={t.id}
                  style={{ ...s.threadBtn, ...(thread === t.id ? s.threadActive : {}) }}
                  onClick={() => setThread(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              style={{ ...s.generateBtn, ...(loading ? s.generateDisabled : {}) }}
              onClick={generate}
              disabled={loading || !rawInput.trim()}
            >
              {loading ? 'Generating your content...' : 'Generate 5 pieces →'}
            </button>

            {error && <div style={s.error}>{error}</div>}
          </div>

          {/* Results */}
          {results && (
            <div style={s.results}>
              <div style={s.resultsDivider}>
                <span style={s.resultsDividerLabel}>Your content</span>
              </div>
              {OUTPUTS.map(o => (
                <div key={o.key} style={s.outputCard}>
                  <div style={s.outputHead}>
                    <div style={s.outputMeta}>
                      <span style={s.outputLabel}>{o.label}</span>
                      <span style={s.outputBadge}>{o.badge}</span>
                    </div>
                    <button
                      style={s.copyBtn}
                      onClick={() => copyText(o.key, results[o.key])}
                    >
                      {copied === o.key ? 'Copied ✓' : 'Copy'}
                    </button>
                  </div>
                  <div style={s.outputContent}>{results[o.key]}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer style={s.footer}>
          <span>© 2026 Neelima V. — Personal use only</span>
        </footer>
      </main>
    </>
  )
}

const s = {
  main: {
    minHeight: '100vh',
    background: '#08090F',
    color: '#BFC5D9',
    fontFamily: "'Nunito Sans', sans-serif",
    fontWeight: 300
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'rgba(8,9,15,0.9)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #1E2236',
    padding: '1rem 2rem'
  },
  headerInner: {
    maxWidth: '760px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.75rem'
  },
  logo: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '1.2rem',
    fontWeight: 400,
    color: '#EDE4D0',
    letterSpacing: '0.06em'
  },
  logoAccent: { color: '#C5963A' },
  logoSub: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#5E6480'
  },
  container: {
    maxWidth: '760px',
    margin: '0 auto',
    padding: '3rem 1.5rem 4rem'
  },
  hero: { marginBottom: '2.5rem' },
  heroTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 300,
    color: '#EDE4D0',
    margin: '0 0 0.75rem',
    lineHeight: 1.15
  },
  heroEm: { fontStyle: 'italic', color: '#C5963A' },
  heroSub: {
    fontSize: '0.9rem',
    color: '#5E6480',
    margin: 0,
    lineHeight: 1.6
  },
  card: {
    background: '#0F111A',
    border: '1px solid #1E2236',
    borderRadius: '12px',
    padding: '1.75rem'
  },
  fieldLabel: {
    display: 'block',
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.65rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#5E6480',
    marginBottom: '0.6rem'
  },
  textarea: {
    width: '100%',
    background: '#08090F',
    border: '1px solid #1E2236',
    borderRadius: '8px',
    color: '#BFC5D9',
    fontFamily: "'Nunito Sans', sans-serif",
    fontSize: '0.92rem',
    lineHeight: 1.7,
    padding: '0.85rem 1rem',
    resize: 'vertical',
    boxSizing: 'border-box',
    outline: 'none'
  },
  threads: { display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' },
  threadBtn: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.72rem',
    letterSpacing: '0.08em',
    padding: '0.45rem 1rem',
    border: '1px solid #1E2236',
    borderRadius: '99px',
    background: 'transparent',
    color: '#5E6480',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  threadActive: {
    border: '1px solid #7A5C21',
    color: '#C5963A',
    background: 'rgba(197,150,58,0.07)'
  },
  generateBtn: {
    width: '100%',
    padding: '0.85rem',
    background: '#C5963A',
    color: '#08090F',
    border: 'none',
    borderRadius: '8px',
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.78rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    fontWeight: 400
  },
  generateDisabled: { opacity: 0.5, cursor: 'not-allowed' },
  error: {
    marginTop: '1rem',
    padding: '0.75rem 1rem',
    background: 'rgba(197,58,58,0.1)',
    border: '1px solid rgba(197,58,58,0.3)',
    borderRadius: '8px',
    color: '#E06060',
    fontSize: '0.85rem'
  },
  results: { marginTop: '2rem' },
  resultsDivider: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.25rem'
  },
  resultsDividerLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.65rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#C5963A'
  },
  outputCard: {
    background: '#0F111A',
    border: '1px solid #1E2236',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1rem'
  },
  outputHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  },
  outputMeta: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  outputLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.65rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#5E6480'
  },
  outputBadge: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.6rem',
    padding: '2px 8px',
    border: '1px solid #1E2236',
    borderRadius: '99px',
    color: '#5E6480'
  },
  copyBtn: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.68rem',
    padding: '0.3rem 0.85rem',
    border: '1px solid #1E2236',
    borderRadius: '6px',
    background: 'transparent',
    color: '#5E6480',
    cursor: 'pointer'
  },
  outputContent: {
    fontSize: '0.9rem',
    lineHeight: 1.75,
    color: '#BFC5D9',
    whiteSpace: 'pre-wrap'
  },
  footer: {
    borderTop: '1px solid #1E2236',
    padding: '1.5rem 2rem',
    textAlign: 'center',
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.65rem',
    color: '#5E6480'
  }
}
