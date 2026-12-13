export default function SpecTable({ specs }) {
  return (
    <dl className="spec-table">
      {Object.entries(specs).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <span aria-hidden="true">/</span>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
