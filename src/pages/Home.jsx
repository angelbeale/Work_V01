import { site } from '../site.js'
import { groupedProjects } from '../projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

const RHYTHM = [2, 4, 3]

// Split items into rows following RHYTHM: 2, 4, 3, 2, 4, 3...
function toRows(items) {
  const rows = []
  for (let i = 0, r = 0; i < items.length; r++) {
    const n = RHYTHM[r % RHYTHM.length]
    rows.push(items.slice(i, i + n))
    i += n
  }
  return rows
}

export default function Home() {
  return (
    <>
      <header className="page-head">
        <h1>{site.title}</h1>
        <p>{site.intro}</p>
      </header>

      {groupedProjects().map(({ code, note, items }) => (
        <section key={code} className="section">
          <header className="section-head">
            <h2>{code}</h2>
            <span className="count">{items.length} Items</span>
            {note && <span className="note">{note}</span>}
            <span className="dash" aria-hidden="true" />
          </header>
          {toRows(items).map((row, i) => (
            <div key={i} className={`row cols-${RHYTHM[i % RHYTHM.length]}`}>
              {row.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          ))}
        </section>
      ))}
    </>
  )
}
