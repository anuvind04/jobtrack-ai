import { useState } from 'react'
import { useJobs } from '../context/JobContext'
import JobModal from '../components/JobModal'
import { Plus } from 'lucide-react'

const statusClass = {
  Saved: 'tag-saved', Applied: 'tag-applied',
  Interview: 'tag-interview', Offer: 'tag-offer', Rejected: 'tag-rejected'
}
const typeClass = { Remote: 'tag-remote', Hybrid: 'tag-hybrid', Onsite: 'tag-onsite' }

export default function AllJobs() {
  const { jobs } = useJobs()
  const [modal, setModal] = useState(null)
  const [filter, setFilter] = useState('All')

  const FILTERS = ['All', 'Saved', 'Applied', 'Interview', 'Offer', 'Rejected']
  const visible = filter === 'All' ? jobs : jobs.filter(j => j.status === filter)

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
        <span style={{ fontSize: 16, fontWeight: 600 }}>All applications</span>
        <button className="btn btn-primary" onClick={() => setModal('add')}>
          <Plus size={14} /> Add job
        </button>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '5px 14px',
                fontSize: 12,
                borderRadius: 9999,
                border: '1px solid',
                borderColor: filter === f ? '#185FA5' : '#ddd',
                background: filter === f ? '#185FA5' : '#fff',
                color: filter === f ? '#fff' : '#666',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >{f}</button>
          ))}
        </div>

        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #eee', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['Company', 'Role', 'Status', 'Type', 'Salary', 'Date', ''].map(h => (
                  <th key={h} style={{
                    textAlign: 'left',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#888',
                    padding: '10px 14px',
                    borderBottom: '1px solid #eee',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(job => (
                <tr
                  key={job.id}
                  style={{ cursor: 'pointer', transition: 'background 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9f9f8'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  onClick={() => setModal(job)}
                >
                  <td style={{ padding: '12px 14px', fontWeight: 500 }}>{job.company}</td>
                  <td style={{ padding: '12px 14px' }}>{job.title}</td>
                  <td style={{ padding: '12px 14px' }}><span className={`tag ${statusClass[job.status]}`}>{job.status}</span></td>
                  <td style={{ padding: '12px 14px' }}><span className={`tag ${typeClass[job.type]}`}>{job.type}</span></td>
                  <td style={{ padding: '12px 14px', color: '#888' }}>{job.salary || '—'}</td>
                  <td style={{ padding: '12px 14px', color: '#aaa' }}>{job.date}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontSize: 12, color: '#185FA5' }}>Edit →</span>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={7} style={{ padding: '2rem', textAlign: 'center', color: '#aaa', fontSize: 13 }}>No jobs found.</td></tr>
              )}
            </tbody>
          </table>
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