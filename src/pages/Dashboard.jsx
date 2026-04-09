import { useState } from 'react'
import { useJobs } from '../context/JobContext'
import JobCard from '../components/JobCard'
import MetricCard from '../components/MetricCard'
import JobModal from '../components/JobModal'
import { Plus } from 'lucide-react'

export default function Dashboard() {
  const { jobs } = useJobs()
  const [modal, setModal] = useState(null)

  const stats = {
    total: jobs.length,
    active: jobs.filter(j => ['Applied','Interview','Offer'].includes(j.status)).length,
    interviews: jobs.filter(j => j.status === 'Interview').length,
    offers: jobs.filter(j => j.status === 'Offer').length,
  }

  const recent = [...jobs].slice(0, 4)

  return (
    <div style={{ height: '100vh', overflow: 'auto', background: '#f9f9f8' }}>
      <div style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid #eee',
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <span style={{ fontSize: 16, fontWeight: 600 }}>Dashboard</span>
        <button className="btn btn-primary" onClick={() => setModal('add')}>
          <Plus size={14} /> Add job
        </button>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
          <MetricCard label="Total tracked" value={stats.total} sub="all time" />
          <MetricCard label="Active apps" value={stats.active} sub="applied + pipeline" />
          <MetricCard label="Interviews" value={stats.interviews} sub="in progress" />
          <MetricCard label="Offers" value={stats.offers} sub="received" color="#3b6d11" />
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#888', marginBottom: 10 }}>Recent activity</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: '1.5rem' }}>
          {recent.map(job => (
            <JobCard key={job.id} job={job} onClick={() => setModal(job)} />
          ))}
          {recent.length === 0 && (
            <div style={{ color: '#aaa', fontSize: 13, padding: '1rem 0' }}>No jobs yet. Add your first one!</div>
          )}
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#888', marginBottom: 10 }}>AI Tools</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { title: 'Resume analyzer', desc: 'Paste your resume for a score, feedback, and keyword suggestions.', path: '/resume' },
            { title: 'JD analyzer', desc: 'Paste any job description to extract must-haves, red flags, and tips.', path: '/jd' },
          ].map(tool => (
            <a key={tool.path} href={tool.path} style={{ textDecoration: 'none' }}>
              <div
                style={{
                  background: '#f5f5f3',
                  border: '1px solid #e5e5e3',
                  borderRadius: 12,
                  padding: 14,
                  cursor: 'pointer',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#185FA5'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#e5e5e3'}
              >
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4, color: '#1a1a18' }}>{tool.title}</div>
                <div style={{ fontSize: 12, color: '#888', lineHeight: 1.5 }}>{tool.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {modal && (
        <JobModal
          job={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}