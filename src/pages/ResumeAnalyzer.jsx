import { useState } from 'react'
import { Sparkles } from 'lucide-react'

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function analyze() {
    if (!resumeText.trim()) return alert('Please paste your resume first.')
    setLoading(true)
    setError('')
    setResult(null)

    const prompt = `You are an expert resume reviewer. Analyze this resume${targetRole ? ` for the role: ${targetRole}` : ''}.

Resume:
${resumeText}

Respond ONLY with a valid JSON object, no markdown, no extra text:
{
  "overall_score": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>"],
  "missing_keywords": ["<keyword 1>", "<keyword 2>", "<keyword 3>", "<keyword 4>"],
  "ats_tip": "<1-2 sentence ATS optimization tip>"
}`

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          }),
        }
      )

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

  const score = result?.overall_score || 0
  const scoreColor = score >= 75 ? '#3b6d11' : score >= 50 ? '#854f0b' : '#a32d2d'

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
        <span style={{ fontSize: 16, fontWeight: 600 }}>Resume analyzer</span>
      </div>

      <div style={{ padding: '1.5rem', maxWidth: 680 }}>
        <p style={{ fontSize: 13, color: '#888', marginBottom: '1.25rem', lineHeight: 1.6 }}>
          Paste your resume below. AI will score it and give you specific improvements, missing keywords, and ATS tips.
        </p>

        <div className="form-group">
          <label className="form-label">Your resume text</label>
          <textarea
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            placeholder="Paste your full resume here..."
            style={{ minHeight: 200 }}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Target role (optional)</label>
          <input
            value={targetRole}
            onChange={e => setTargetRole(e.target.value)}
            placeholder="e.g. Senior Frontend Engineer at a fintech startup"
          />
        </div>

        <button className="btn btn-primary" onClick={analyze} disabled={loading} style={{ marginBottom: '1.5rem' }}>
          <Sparkles size={14} />
          {loading ? 'Analyzing...' : 'Analyze with AI'}
        </button>

        {error && <div style={{ color: '#a32d2d', fontSize: 13, marginBottom: '1rem' }}>{error}</div>}

        {result && (
          <div>
            <div className="ai-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div className="ai-section-title">Resume score</div>
                <span style={{ fontSize: 22, fontWeight: 700, color: scoreColor }}>{score}/100</span>
              </div>
              <div className="score-bar-wrap">
                <div className="score-bar" style={{ width: `${score}%`, background: scoreColor }} />
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Summary</div>
              <div className="ai-box">{result.summary}</div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Strengths</div>
              <div className="chip-list">
                {result.strengths?.map((s, i) => <span key={i} className="chip chip-green">{s}</span>)}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Suggested improvements</div>
              <div className="chip-list">
                {result.improvements?.map((s, i) => <span key={i} className="chip chip-amber">{s}</span>)}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">Missing keywords to add</div>
              <div className="chip-list">
                {result.missing_keywords?.map((s, i) => <span key={i} className="chip chip-red">{s}</span>)}
              </div>
            </div>

            <div className="ai-section">
              <div className="ai-section-title">ATS optimization tip</div>
              <div className="ai-box">{result.ats_tip}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}