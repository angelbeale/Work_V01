import { Link, useParams } from 'react-router-dom'
import { getProject } from '../projects.js'
import Block from '../components/Block.jsx'
import SpecTable from '../components/SpecTable.jsx'
import NotFound from './NotFound.jsx'

export default function Project() {
  const project = getProject(useParams().slug)
  if (!project) return <NotFound />

  const { title, section, specs, summary, blocks } = project
  return (
    <article className="project">
      <header className="page-head">
        <h1>{title}</h1>
        {summary && <p>{summary}</p>}
      </header>
      <div className="project-meta">
        <span className="section-code">{section}</span>
        <SpecTable specs={specs} />
      </div>
      <div className="project-body">
        {blocks.map((b, i) => <Block key={i} {...b} />)}
      </div>
      <Link to="/" className="back">← All work</Link>
    </article>
  )
}
