import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3 style={{margin:0}}>{project.title}</h3>
        <span className="badge">{project.category}</span>
      </div>
      <p style={{color:'var(--muted)'}}>{project.short}</p>
      <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:12}}>
        {project.tech.map(t => <span className="badge" key={t}>{t}</span>)}
      </div>
      <Link to={`/project/${project.id}`}>
        <button>Voir le projet</button>
      </Link>
    </div>
  )
}
