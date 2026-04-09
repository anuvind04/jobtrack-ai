import { useState } from 'react'
import { useJobs } from '../context/JobContext'
import JobCard from '../components/JobCard'
import JobModal from '../components/JobModal'
import { Plus } from 'lucide-react'

const STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']

const colHeader = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 10,
  fontSize: 12,
  fontWeight: 600,
  color: '#666',
}

const badge = {
  background: '#eee',
  borderRadius: 9999,
  padding: '1px 8px',
  fontSize: 11,
}

const addBtn = {
  borderWidth: 1,
  borderStyle: 'dashed',
  borderColor: '#ddd',
  borderRadius: 10,
  padding: '8px',
  textAlign: 'center',
  fontSize: 12,
  color: '#bbb',
  cursor: 'pointer',
}

export default function Pipeline() {
  const { jobs } = useJobs()
  const [modal, setModal] = useState(null)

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
        <span style={{ fontSize: 16, fontWeight: 600 }}>Pipeline</span>
        <button className="btn btn-primary" onClick={() => setModal({ status: 'Saved' })}>
          <Plus size={14} /> Add job
        </button>
      </div>

      <div style={{ padding: '1.5rem', overflowX: 'auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 200px)',
          gap: 12,
          minWidth: 1060,
        }}>
          {STATUSES.map(function(status) {
            const col = jobs.filter(function(j) {
              return j.status === status
            })
            return (
              <div key={status}>
                <div style={colHeader}>
                  <span>{status}</span>
                  <span style={badge}>{col.length}</span>
                </div>

                {col.map(function(job) {
                  return (
                    <JobCard
                      key={job.id}
                      job={job}
                      onClick={() => setModal(job)}
                    />
                  )
                })}

                <div
                  style={addBtn}
                  onClick={() => setModal({ status: status })}
                  onMouseEnter={function(e) {
                    e.currentTarget.style.borderColor = '#185FA5'
                    e.currentTarget.style.color = '#185FA5'
                  }}
                  onMouseLeave={function(e) {
                    e.currentTarget.style.borderColor = '#ddd'
                    e.currentTarget.style.color = '#bbb'
                  }}
                >
                  + add
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {modal && (
        <JobModal
          job={modal.status && !modal.id ? { status: modal.status } : modal}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}