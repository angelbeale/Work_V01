// Every project is data. To add one, copy an entry and put its files in
// public/projects/<slug>/.
//
// Home page:
//   - `section` groups projects under a heading (e.g. "SEL-01"), in order of first appearance.
//   - Within a section, rows follow the rhythm 2, 4, 3, 2, 4, 3... columns.
//   - `specs` are the small label / value rows under each title.
//   - `coverFill: true` makes the cover fill its tile (for photos); otherwise
//     it sits small on the grey tile (for cut-out objects).
//
// `blocks` is the body of the project page, rendered top to bottom.
// Supported block types (see src/components/Block.jsx):
//   { type: 'text',  body: '...' }
//   { type: 'image', src, alt, caption?, wide? }
//   { type: 'video', src, poster?, caption?, wide? }   // local file
//   { type: 'embed', src, aspect?, caption?, wide? }   // YouTube/Vimeo/Figma URL, or a built game in /public

export const sections = {
  'SEL-01': 'Selected work, 2024–2026.',
}

// Placeholder projects: replace with real ones.
const placeholder = (n, title, discipline, medium) => ({
  slug: `project-${n}`,
  title,
  section: 'SEL-01',
  cover: `/projects/placeholder/${n}.svg`,
  specs: { Discipline: discipline, Medium: medium, Year: '2026' },
  summary: 'Placeholder project. Replace with a short description of the brief, the idea and the outcome.',
  blocks: [
    { type: 'image', src: `/projects/placeholder/${n}.svg`, alt: '', wide: true },
    { type: 'text', body: 'Project text goes here.' },
  ],
})

export const projects = [
  {
    slug: 'ring',
    title: 'Ring',
    section: 'SEL-01',
    cover: '/projects/ring/tor1.webp',
    coverFill: true, // photo fills the whole tile instead of sitting on grey
    specs: { Discipline: 'Object', Medium: 'Textile, wire', Year: '2019' },
    summary: 'A ring of stretched red fabric on a flexible wire frame, held up against the sky.',
    blocks: [
      { type: 'image', src: '/projects/ring/tor1.webp', alt: 'A person holds up a large red fabric ring above a lake', wide: true },
    ],
  },
  placeholder('02', 'Project Two', 'Identity', 'Print'),
  placeholder('03', 'Project Three', 'Diagram', 'Vector'),
  placeholder('04', 'Project Four', 'Motion', 'Video'),
  placeholder('05', 'Project Five', 'Interaction', 'Web'),
  placeholder('06', 'Project Six', 'Object', '3D'),
  placeholder('07', 'Project Seven', 'Product', 'CAD'),
  placeholder('08', 'Project Eight', 'Spatial', 'Render'),
  placeholder('09', 'Project Nine', 'Print', 'Edition'),
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

// Projects grouped by section, preserving order.
export function groupedProjects() {
  const groups = new Map()
  for (const p of projects) {
    if (!groups.has(p.section)) groups.set(p.section, [])
    groups.get(p.section).push(p)
  }
  return [...groups].map(([code, items]) => ({ code, note: sections[code], items }))
}
