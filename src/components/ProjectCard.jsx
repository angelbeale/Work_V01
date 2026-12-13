import { Link } from 'react-router-dom'
import { url } from '../url.js'
import SpecTable from './SpecTable.jsx'

export default function ProjectCard({ project }) {
  const { slug, title, specs, cover } = project
  return (
    <Link to={`/work/${slug}`} className="card">
      <h3 className="card-title">{title}</h3>
      <SpecTable specs={specs} />
      <div className="tile">
        <img src={url(cover)} alt="" loading="lazy" />
      </div>
    </Link>
  )
}
