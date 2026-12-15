import { useState, useEffect } from 'react'
import { sampleApplications, sampleResumes } from './data'
import Resumes from './Resumes'

const stages = ['Applied', 'Screen', 'Interview', 'Offer', 'Rejected']

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback
  } catch {
    return fallback
  }
}

function App() {
  const [jobs, setJobs] = useState(() => load('demo-jobs', sampleApplications))
  const [resumes, setResumes] = useState(() => load('demo-resumes', sampleResumes))

  useEffect(() => {
    localStorage.setItem('demo-jobs', JSON.stringify(jobs))
  }, [jobs])

  useEffect(() => {
    localStorage.setItem('demo-resumes', JSON.stringify(resumes))
  }, [resumes])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  function addJob(event) {
    event.preventDefault()
    const newJob = {
      id: Date.now(),
      company,
      role,
      stage: 'Applied',
      applied: new Date().toLocaleDateString('en-CA'),
    }
    setJobs([...jobs, newJob])
    setCompany('')
    setRole('')
  }

  function changeStage(id, stage) {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, stage } : job)))
  }

  function changeResume(id, resumeId) {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, resumeId } : job)))
  }

  return (
    <main>
      <h1>Job tracker (demo data)</h1>

      <form onSubmit={addJob}>
        <input aria-label="Company" placeholder="Company" value={company}
          onChange={(e) => setCompany(e.target.value)} required />
        <input aria-label="Role" placeholder="Role" value={role}
          onChange={(e) => setRole(e.target.value)} required />
        <button type="submit">Add</button>
      </form>

      <table style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Stage</th>
            <th>Applied</th>
            <th>Resume</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.company}</td>
              <td>{job.role}</td>
              <td>
                <select aria-label={`Stage for ${job.company}`} value={job.stage}
                  onChange={(e) => changeStage(job.id, e.target.value)}>
                  {stages.map((stage) => (
                    <option key={stage}>{stage}</option>
                  ))}
                </select>
              </td>
              <td>{job.applied}</td>
              <td>
                <select aria-label={`Resume for ${job.company}`} value={job.resumeId || ''}
                  onChange={(e) => changeResume(job.id, Number(e.target.value))}>
                  <option value="">Choose one</option>
                  {resumes.map((resume) => (
                    <option key={resume.id} value={resume.id}>{resume.name}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Resumes resumes={resumes} onAdd={(resume) => setResumes([...resumes, resume])} />
    </main>
  )
}

export default App
