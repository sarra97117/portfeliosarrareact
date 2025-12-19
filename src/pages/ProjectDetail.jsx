import React from 'react'
import { useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) return <div className="container"><p>Projet introuvable.</p></div>

  return (
    <div className="container">
      <div className="card">
        <h1 style={{marginTop:0}}>{project.title}</h1>
        <p style={{color:'var(--muted)'}}>{project.description}</p>
        <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'8px 0 16px'}}>
          {project.tech.map(t => <span className="badge" key={t}>{t}</span>)}
        </div>
        <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit, minmax(240px,1fr))'}}>
          {project.images.map((src,i) => (
            <div className="card" key={i} style={{padding:0, overflow:'hidden'}}>
              <div style={{aspectRatio:'16/9', background:'var(--surface)'}}>
                <img
                  src={src}
                  alt={`${project.title} - image ${i + 1}`}
                  loading="lazy"
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                />
              </div>
            </div>
          ))}
        </div>
        <div style={{display:'flex', gap:10, marginTop:16}}>
          <a href={project.links.github} target="_blank" rel="noreferrer"><button>Code source</button></a>
          <a href={project.links.demo} target="_blank" rel="noreferrer"><button>Démo</button></a>
        </div>
      </div>
    </div>
  )
}
