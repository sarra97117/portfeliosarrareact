import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    await new Promise(r => setTimeout(r, 500))
    setStatus('Message envoyé ✔️ (simulation)')
    setName(''); setEmail(''); setMessage('')
  }

  return (
    <div className="container">
      <h1>Contact</h1>
      <div className="card">
        <form className="grid" onSubmit={handleSubmit}>
          <label>Nom<input value={name} onChange={e => setName(e.target.value)} required /></label>
          <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Message<textarea rows="6" value={message} onChange={e => setMessage(e.target.value)} required /></label>
          <button type="submit">Envoyer</button>
          {status && <p style={{color:'oklch(75% 0.1 150)'}}>{status}</p>}
        </form>
      </div>
    </div>
  )
}
