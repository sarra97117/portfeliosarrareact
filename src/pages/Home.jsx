import React from 'react'

export default function Home() {
  return (
    <div className="container">
      <section className="header-hero">
        <div>
          <h1 style={{fontSize:42, margin:'0 0 8px'}}>Bonjour, je suis <span style={{color:'var(--accent)'}}>Sarra&nbsp;Hamdi </span> 👋</h1>
          <p style={{color:'var(--muted)'}}>Développeur front-end passionné par React, l'UX et les interfaces performantes.</p>
          <div style={{display:'flex', gap:10, marginTop:16}}>
            <a href="/projects"><button>Voir mes projets</button></a>
            <a href="/contact"><button style={{background:'linear-gradient(90deg, color-mix(in oklab, var(--accent) 85%, #fff 15%), color-mix(in oklab, var(--primary) 80%, #fff 20%))'}}>Me contacter</button></a>
          </div>
        </div>
        <img className="avatar" src="/images/me.jpg" alt="Photo de profil" />

      </section>

      <section style={{marginTop:36}} className="grid grid-3">
        {[
          {label:'React', desc:'Hooks, Router, patterns composant'},
          {label:'UI/UX', desc:'Design system, accessibilité'},
          {label:'Outils', desc:'Vite, Git, APIs REST'}
        ].map(s => (
          <div className="card" key={s.label}>
            <h3 style={{marginTop:0}}>{s.label}</h3>
            <p style={{color:'var(--muted)'}}>{s.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
