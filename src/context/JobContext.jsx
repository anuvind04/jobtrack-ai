import { createContext, useContext, useState, useEffect } from 'react'

const JobContext = createContext()

function makeSample() {
  const s1 = { id: 1, company: 'Stripe', title: 'Senior Frontend Engineer' }
  const s2 = { id: 2, company: 'Figma', title: 'Product Designer' }
  const s3 = { id: 3, company: 'Notion', title: 'Full Stack Engineer' }
  const s4 = { id: 4, company: 'Linear', title: 'Software Engineer' }
  const s5 = { id: 5, company: 'Vercel', title: 'DevOps Engineer' }

  s1.status = 'Interview'; s1.type = 'Remote'; s1.salary = '$160k'
  s1.date = 'Apr 2'; s1.notes = 'Strong match.'; s1.jd = ''

  s2.status = 'Applied'; s2.type = 'Hybrid'; s2.salary = '$140k'
  s2.date = 'Apr 5'; s2.notes = 'Applied via LinkedIn.'; s2.jd = ''

  s3.status = 'Saved'; s3.type = 'Remote'; s3.salary = '$150k'
  s3.date = 'Apr 6'; s3.notes = ''; s3.jd = ''

  s4.status = 'Offer'; s4.type = 'Remote'; s4.salary = '$170k'
  s4.date = 'Mar 28'; s4.notes = 'Offer received!'; s4.jd = ''

  s5.status = 'Rejected'; s5.type = 'Onsite'; s5.salary = '$130k'
  s5.date = 'Mar 20'; s5.notes = ''; s5.jd = ''

  return [s1, s2, s3, s4, s5]
}

export function JobProvider(props) {
  const stored = localStorage.getItem('jobtrack-jobs')
  const initial = stored ? JSON.parse(stored) : makeSample()

  const [jobs, setJobs] = useState(initial)

  useEffect(function() {
    localStorage.setItem('jobtrack-jobs', JSON.stringify(jobs))
  }, [jobs])

  function addJob(job) {
    const newJob = Object.assign({}, job, { id: Date.now() })
    setJobs(function(prev) { return [newJob].concat(prev) })
  }

  function updateJob(id, data) {
    setJobs(function(prev) {
      return prev.map(function(j) {
        return j.id === id ? Object.assign({}, j, data) : j
      })
    })
  }

  function deleteJob(id) {
    setJobs(function(prev) {
      return prev.filter(function(j) { return j.id !== id })
    })
  }

  const value = {
    jobs: jobs,
    addJob: addJob,
    updateJob: updateJob,
    deleteJob: deleteJob,
  }

  return (
    <JobContext.Provider value={value}>
      {props.children}
    </JobContext.Provider>
  )
}

export function useJobs() {
  return useContext(JobContext)
}