import { publicAsset } from "../publicAsset.js"
import { about } from "../data/content.js"
import { useTitle } from "../useTitle.js"

export default function About() {
  useTitle("About Patrick")

  return (
    <div className="wrap page">
      <div className="page-intro">
        <p className="section-label">Patrick Moore</p>
        <h1 className="page-title">{about.title}</h1>
        <p className="lede">{about.lede}</p>
      </div>

      <section className="story">
        <h2>{about.storyHeading}</h2>
        <p className="placeholder">{about.story}</p>
      </section>

      <section>
        <h2>{about.photosHeading}</h2>
        <div className="photo-grid">
          {about.photos.map((photo) => (
            <figure key={photo.id}>
              {photo.src ? (
                <img src={publicAsset(photo.src)} alt={photo.alt || photo.label} />
              ) : (
                <div className="photo-frame">
                  <strong>{photo.label}</strong>
                </div>
              )}
              {photo.caption && <figcaption className="caption">{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      <section className="memories">
        <h2>{about.memoriesHeading}</h2>
        <p className="lede">{about.memoriesNote}</p>
        <div className="memory-grid">
          {about.memories.map((memory) => (
            <article className="memory" key={memory.id}>
              <p>{memory.text}</p>
              <cite>
                {memory.name}
                <span> · {memory.relation}</span>
              </cite>
            </article>
          ))}
        </div>
        <p className="memory-invite">
          {about.memoryInvite} <span className="note">{about.memoryEmail}</span>
        </p>
      </section>
    </div>
  )
}
