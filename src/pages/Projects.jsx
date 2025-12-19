import React, { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')

  const categories = useMemo(() => ['','Web','DataViz','Mobile'], [])

  const filtered = projects.filter(p => {
    const matchesQ = [p.title, p.short, p.description, p.tech.join(' ')].join(' ').toLowerCase().includes(q.toLowerCase())
    const matchesCat = !cat || p.category === cat
    return matchesQ && matchesCat
  })

  return (
    <div className="container">
      <h1>Projets</h1>
      <div className="card searchbar">
        <input placeholder="Rechercher un projet..." value={q} onChange={e => setQ(e.target.value)} />
        <select value={cat} onChange={e => setCat(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c || 'Toutes catégories'}</option>)}
        </select>
      </div>
      <div className="grid grid-3" style={{marginTop:16}}>
        {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
        {!filtered.length && <p>Aucun projet trouvé.</p>}
      </div>
    </div>
  )
}
