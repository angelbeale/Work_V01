import { url } from '../url.js'

// Renders one content block of a project page. Add new block types here.

function Figure({ wide, caption, children }) {
  return (
    <figure className={`block media ${wide ? 'wide' : ''}`}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

const renderers = {
  text: ({ body }) => <p className="block text">{body}</p>,

  image: ({ src, alt = '', ...rest }) => (
    <Figure {...rest}>
      <img src={url(src)} alt={alt} loading="lazy" />
    </Figure>
  ),

  video: ({ src, poster, ...rest }) => (
    <Figure {...rest}>
      <video src={url(src)} poster={url(poster)} controls playsInline preload="metadata" />
    </Figure>
  ),

  embed: ({ src, aspect = '16 / 9', title = 'Embedded work', ...rest }) => (
    <Figure {...rest}>
      <div className="embed" style={{ aspectRatio: aspect }}>
        <iframe src={url(src)} title={title} allow="fullscreen; autoplay; gamepad" allowFullScreen />
      </div>
    </Figure>
  ),
}

export default function Block(props) {
  const render = renderers[props.type]
  if (!render) {
    console.warn(`Unknown block type: ${props.type}`)
    return null
  }
  return render(props)
}
