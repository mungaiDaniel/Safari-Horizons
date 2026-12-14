import { Link } from 'react-router-dom'
import { PageHero } from '../components/Bits'
import { media } from '../data/media'
import { policies, policiesUpdated } from '../data/policies'

const order = [
  ['privacy-policy', 'Privacy Policy'],
  ['terms', 'Terms & Conditions'],
  ['refund-policy', 'Cancellation & Refunds'],
]

export default function Policy({ slug }) {
  const doc = policies[slug]
  return (
    <>
      <PageHero eyebrow={doc.eyebrow} title={doc.title} text={`Last updated ${policiesUpdated}`} img={media.heroWildlife} />
      <section className="section">
        <div className="container article policy">
          <nav className="policy__tabs" aria-label="Policies">
            {order.map(([s, label]) => (
              <Link key={s} to={`/${s}`} className={s === slug ? 'is-active' : undefined}>{label}</Link>
            ))}
          </nav>
          <p className="policy__intro">{doc.intro}</p>
          {doc.sections.map((sec, i) => (
            <div key={sec.h}>
              <h2>{i + 1}. {sec.h}</h2>
              {sec.p?.map((t) => <p key={t}>{t}</p>)}
              {sec.list && <ul>{sec.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
