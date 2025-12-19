import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const from = useLocation().state?.from?.pathname

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email, password)
  }

  return (
    <div className="container" style={{maxWidth:420, paddingTop:80}}>
      <div className="card">
        <h2>Connexion</h2>
        {from && <p style={{color:'var(--muted)'}}>Veuillez vous connecter pour accéder à <code>{from}</code></p>}
        <form className="grid" onSubmit={handleSubmit}>
          <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
          <label>Mot de passe
            <div style={{display:'flex', gap:8}}>
              <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShow(s => !s)} style={{width:'auto'}}>{show ? 'Masquer' : 'Afficher'}</button>
            </div>
          </label>
          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  )
}
