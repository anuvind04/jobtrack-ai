import { useState } from 'react'
import { useJobs } from '../context/JobContext'

const STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']
const TYPES = ['Remote', 'Hybrid', 'Onsite']

export default function JobModal({ job, onClose }) {
  const { addJob, updateJob, deleteJob } = useJobs()
  const isEdit = !!job?.id

  const [form, setForm] = useState({
    company: job?.company || '',
    title: job?.title || '',
    status: job?.status || 'Saved',
    type: job?.type || 'Remote',
    salary: job?.salary || '',
    date: job?.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    notes: job?.notes || '',
    jd: job?.jd || '',
  })

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  function handleSave() {
    if (!form.company.trim() || !form.title.trim()) {
      alert('Company and title are required.')
      return
    }
    if (isEdit) updateJob(job.id, form)
    else addJob(form)
    onClose()
  }

  function handleDelete() {
    if (confirm('Delete this application?')) {
      deleteJob(job.id)
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3>{isEdit ? 'Edit application' : 'Add application'}</h3>
          <button className="close-btn" onClick={onClose}>x</button>
        </div>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company</label>
              <input
                value={form.company}
                onChange={e => set('company', e.target.value)}
                placeholder="e.g. Stripe"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Job title</label>
              <input
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="e.g. Frontend Engineer"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Work type</label>
              <select value={form.type} onChange={e => set('type', e.target.value)}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Salary range</label>
              <input
                value={form.salary}
                onChange={e => set('salary', e.target.value)}
                placeholder="e.g. $120k to $150k"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                value={form.date}
                onChange={e => set('date', e.target.value)}
                placeholder="e.g. Apr 8"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Interview notes, contacts, links..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Job description</label>
            <textarea
              value={form.jd}
              onChange={e => set('jd', e.target.value)}
              placeholder="Paste the job description here..."
              style={{ minHeight: 80 }}
            />
          </div>
        </div>

        <div className="modal-footer">
          {isEdit && (
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          )}
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  )
}