import { Link, useParams } from 'react-router-dom'
import { getArticleBySlug } from '../data/news'

export function NewsArticle() {
  const { slug = '' } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="page news-page">
        <header className="page-header">
          <p className="eyebrow">News</p>
          <h1>Article not found</h1>
          <p className="page-lede">
            That story may have moved. Browse the latest updates instead.
          </p>
          <Link className="btn btn-primary" to="/news">
            Back to news
          </Link>
        </header>
      </div>
    )
  }

  return (
    <article className="page news-article-page">
      <Link className="btn btn-small news-article-back-btn" to="/news">
        ← All articles
      </Link>

      <header className="page-header news-article-header">
        <p className="eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <div className="news-article-meta">
          <time dateTime={article.date}>{article.dateLabel}</time>
          {article.location ? <span>{article.location}</span> : null}
        </div>
      </header>

      <div className="news-article-body">
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {article.images?.length ? (
          <div className="news-article-gallery">
            {article.images.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`${article.title} — photo ${index + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        ) : null}
        {article.facebookEmbeds?.map((embed, index) => (
          <div className="news-article-embed" key={embed.src}>
            <iframe
              title={`${article.title} — Facebook post ${index + 1}`}
              src={embed.src}
              width={embed.width}
              height={embed.height}
              style={{ border: 'none', overflow: 'hidden' }}
              scrolling="no"
              frameBorder={0}
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        ))}
      </div>

      <div className="news-article-back">
        <Link className="btn btn-small" to="/news">
          ← All articles
        </Link>
      </div>
    </article>
  )
}
