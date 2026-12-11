import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ReactMarkdown from 'react-markdown'
import caseStudies from '../data/caseStudies'
import projects from '../data/projects'
import images from '../data/images.json'
import { colors, fonts, mono, container } from '../theme'

// Renders a single line of text where only `inline code` is interpreted.
function Inline({ children }) {
  return (
    <ReactMarkdown
      allowedElements={['code']}
      unwrapDisallowed
      components={{ code: ({ children }) => <code style={{ fontFamily: fonts.mono, fontSize: '0.9em' }}>{children}</code> }}
    >
      {children}
    </ReactMarkdown>
  )
}

// Same two-column layout as <Section>: mono label on the left, content on the right.
function Block({ label, children, headingLevel: H = 'h2' }) {
  return (
    <div style={{
      borderTop: `1px solid ${colors.border}`, padding: '48px 0',
      display: 'flex', flexWrap: 'wrap', columnGap: '32px', rowGap: '16px',
    }}>
      <H style={{ ...mono, fontWeight: 400, color: colors.muted, flex: '0 0 160px', paddingTop: '4px' }}>{label}</H>
      <div style={{ flex: '1 1 560px', minWidth: 0 }}>{children}</div>
    </div>
  )
}

function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item} style={{ borderTop: `1px solid ${colors.border}`, padding: '14px 0' }}>
          <Inline>{item}</Inline>
        </li>
      ))}
    </ul>
  )
}

function Gallery({ items }) {
  const [failed, setFailed] = useState([])
  // Only images that exist (listed in images.json) and loaded fine are shown.
  const visible = items.filter(i => images[i.src] && !failed.includes(i.src))
  if (visible.length === 0) return null

  return (
    <Block label="Captures">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '32px 24px' }}>
        {visible.map(i => (
          <figure key={i.src} style={{ minWidth: 0 }}>
            <img
              src={import.meta.env.BASE_URL + i.src}
              alt={i.caption}
              width={images[i.src].width}
              height={images[i.src].height}
              loading="lazy"
              onError={() => setFailed(f => [...f, i.src])}
              style={{ width: '100%', height: 'auto', border: `1px solid ${colors.border}` }}
            />
            <figcaption style={{ ...mono, textTransform: 'none', letterSpacing: 0, fontSize: '12px', color: colors.muted, marginTop: '10px' }}>
              {i.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Block>
  )
}

export default function CaseStudy() {
  const { id } = useParams()
  const study = caseStudies[id]
  const project = projects.find(p => p.id === id)
  if (!study) return <Navigate to="/" replace />

  const description = project?.description ?? study.context

  return (
    <main style={container}>
      <Helmet>
        <title>{study.metaTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={study.metaTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article aria-labelledby="case-study-title">
        <div style={{
          padding: '64px 0 48px',
          display: 'flex', flexWrap: 'wrap', columnGap: '32px', rowGap: '16px',
        }}>
          <p style={{ ...mono, color: colors.muted, flex: '0 0 160px', paddingTop: '14px' }}>Étude de cas</p>
          <div style={{ flex: '1 1 560px', minWidth: 0 }}>
            <h1 id="case-study-title" style={{ fontFamily: fonts.serif, fontWeight: 400, fontSize: 'clamp(32px, 4.5vw, 46px)', lineHeight: 1.15, marginBottom: '16px' }}>
              {study.title}
            </h1>
            <p style={{ ...mono, color: colors.muted }}>{study.subtitle}</p>
          </div>
        </div>

        {/* Every section is optional: it is shown only if the case study defines it. */}
        {study.context && (
          <Block label="Contexte">
            <p style={{ maxWidth: '68ch' }}>{study.context}</p>
          </Block>
        )}

        {study.contribution?.length > 0 && (
          <Block label="Ma contribution">
            <List items={study.contribution} />
          </Block>
        )}

        {study.method && (
          <Block label="Méthode">
            <p style={{ maxWidth: '68ch' }}><Inline>{study.method}</Inline></p>
          </Block>
        )}

        {study.results?.length > 0 && (
          <Block label="Résultats">
            {study.resultsIntro && <p style={{ maxWidth: '68ch', marginBottom: '16px' }}>{study.resultsIntro}</p>}
            <List items={study.results} />
          </Block>
        )}

        {study.limits?.length > 0 && (
          <Block label="Limites">
            <List items={study.limits} />
          </Block>
        )}

        {study.gallery?.length > 0 && <Gallery items={study.gallery} />}

        {study.skills && (
          <Block label="Compétences">
            <p style={{ ...mono, textTransform: 'none', letterSpacing: 0, fontSize: '14px', color: colors.muted }}>{study.skills}</p>
          </Block>
        )}
      </article>

      <div style={{ borderTop: `1px solid ${colors.border}`, padding: '32px 0 80px' }}>
        <Link to={{ pathname: '/', hash: '#projets' }} style={{ fontWeight: 500 }}>← Retour aux projets</Link>
      </div>
    </main>
  )
}
