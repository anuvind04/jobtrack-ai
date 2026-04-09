import { useState } from 'react'
import { Sparkles } from 'lucide-react'

const GEMINI_BASE = 'https://generativelanguage.googleapis.com'
const GEMINI_PATH = '/v1beta/models/gemini-2.0-flash:generateContent?key='

export default function JDAnalyzer() {
  const [jdText, setJdText] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function analyze() {
    if (!jdText.trim()) {
      alert('Please paste a job description first.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)

    const prompt = 'Analyze this job description. Respond ONLY with valid JSON with these keys: role_summary, must_have (array), nice_to_have (array), red_flags (array), culture_signals (array), salary_notes, application_tip. Job description: ' + jdText

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const url = GEMINI_BASE + GEMINI_PATH + apiKey
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        }),
      })

      const data = await response.json()
      const text = data.candidates[0].content.parts[0].text
      const clean = text.replace(/```json|```/g, '').trim()
      setResult(JSON.parse(clean))
    } catch (e) {
      setError('Something went wrong. Please try again.')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ height: '100vh', overflow: 'auto', background: '#f9f9f8' }}>
      <div style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid #eee',
        background: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <span style={{ fontSize: 16, fontWeight: 600 }}>JD analyzer</span>
      </div>

      <div style={{ padding: '1.5rem', maxWidth: 680 }}>
        <p style={{ fontSize: 13, color: '#888', marginBottom: '1.25rem', lineHeight: 1.6 }}>
          Paste any job description. AI extracts must-have skills, red flags, culture signals, and gives you a personalized tip.
        </p>

        <div className="form-group">
          <label className="form-label">Job description</label>
          <textarea
            value={jdText}
            onChange={function(e) { setJdText(e.target.value) }}
            placeholder="Paste the full job description here..."
            style={{ minHeight: 200 }}
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={analyze}
          disabled={loading}
          style={{ marginBottom: '1.5rem' }}
        >
          <Sparkles size={14} />
          {loading ? 'Analyzing...' : 'Analyze with AI'}
        </button>

        {error && (
          <div style={{ color: '#a32d2d', fontSize: 13, marginBottom: '1rem' }}>{error}</div>
        )}

        {result && (
          <div>
            <div className="ai-section">
              <div className="ai-section-title">Role overview</div>
              <div className="ai-box">{result.role_summary}</div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Must-have skills</div>
              <div className="chip-list">
                {result.must_have && result.must_have.map(function(s, i) {
                  return <span key={i} className="chip chip-blue">{s}</span>
                })}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Nice to have</div>
              <div className="chip-list">
                {result.nice_to_have && result.nice_to_have.map(function(s, i) {
                  return <span key={i} className="chip">{s}</span>
                })}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Red flags</div>
              <div className="chip-list">
                {result.red_flags && result.red_flags.filter(Boolean).length > 0
                  ? result.red_flags.map(function(s, i) {
                      return <span key={i} className="chip chip-red">{s}</span>
                    })
                  : <span style={{ fontSize: 12, color: '#aaa' }}>None detected</span>
                }
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Culture signals</div>
              <div className="chip-list">
                {result.culture_signals && result.culture_signals.map(function(s, i) {
                  return <span key={i} className="chip chip-purple">{s}</span>
                })}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Compensation notes</div>
              <div className="ai-box">{result.salary_notes}</div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Application tip</div>
              <div className="ai-box">{result.application_tip}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}