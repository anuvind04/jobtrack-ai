const typeClass = { Remote: 'tag-remote', Hybrid: 'tag-hybrid', Onsite: 'tag-onsite' }
const statusClass = {
  Saved: 'tag-saved', Applied: 'tag-applied',
  Interview: 'tag-interview', Offer: 'tag-offer', Rejected: 'tag-rejected'
}

export default function JobCard({ job, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#fff',
        border: '1px solid #e5e5e3',
        borderRadius: 12,
        padding: '12px',
        cursor: 'pointer',
        transition: 'border-color 0.15s',
        marginBottom: 8,
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#185FA5'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#e5e5e3'}
    >
      <div style={{ fontSize: 11, color: '#888', marginBottom: 2 }}>{job.company}</div>
      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, lineHeight: 1.3 }}>{job.title}</div>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
        <span className={`tag ${statusClass[job.status]}`}>{job.status}</span>
        <span className={`tag ${typeClass[job.type]}`}>{job.type}</span>
      </div>
      <div style={{ fontSize: 11, color: '#aaa' }}>{job.date}{job.salary ? ` · ${job.salary}` : ''}</div>
    </div>
  )
}