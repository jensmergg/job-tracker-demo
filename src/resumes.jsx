import { useState } from 'react'

function Resumes({ resumes, onAdd }) {
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onAdd({ id: Date.now(), name, notes })
    setName('')
    setNotes('')
  }

  return (
    <section>
      <h2>Resume library</h2>
      <form onSubmit={handleSubmit}>
        <input aria-label="Resume name" placeholder="Resume name" value={name}
          onChange={(e) => setName(e.target.value)} required />
        <input aria-label="Notes" placeholder="What's different about it?" value={notes}
          onChange={(e) => setNotes(e.target.value)} />
        <button type="submit">Add resume</button>
      </form>
      <ul>
        {resumes.map((resume) => (
          <li key={resume.id}>
            <strong>{resume.name}</strong>: {resume.notes}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Resumes
