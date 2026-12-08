// Shared layout for a /service-areas/<city> page.
//
// The older city pages (acworth, austell, hiram, ...) each inline ~1,200 words of
// the same template with the city name swapped in — near-duplicate content that
// competes with itself in search. New and reworked city pages use this component
// instead: the chrome (map, service cards, trust list, quote form) is shared, and
// every page supplies its own genuinely local copy via `sections`, `neighborhoods`
// and `faq`. Do not copy another city's paragraphs in here.
import Link from 'next/link';
import CityMap from '@/components/CityMap';
import CitySchema from '@/components/CitySchema';
import QuoteForm from '@/components/QuoteForm';
import FreeRoofCheckCta from '@/components/FreeRoofCheckCta';
import ReviewButton from '@/components/ReviewButton';
import { renderInline } from '@/components/InlineText';
import CopySection from '@/components/CopySection';
import { localCopy } from '@/lib/localCopy';
import { cityAreaExtras } from '@/lib/cityAreaExtras';
import { projectForCity, coverPhoto, jobSrcSet } from '@/lib/projects';
import { brand, services, cities, cityPath, servicePath, serviceCityPath } from '@/lib/brand';

const MUTED = '#52606b';

export default function CityAreaPage({ city, intro, sections = [], neighborhoods = [], faq: hubFaq = [], relatedLinks = [], h1, showLocalNote = true }) {
  // Nov 2026 dedupe: /roof-repair-{city}/ 301s here; its local copy and FAQ render in #roof-repair.
  const repair = localCopy['roof-repair']?.[city.slug];
  const seenQ = new Set(hubFaq.map((f) => f.q));
  const faq = [...hubFaq, ...((repair?.faq || []).filter((f) => !seenQ.has(f.q)))];
  const heading = h1 || `Roofing in ${city.name}, ${city.state}`;
  const extra = cityAreaExtras[city.slug] || {};
  const project = projectForCity(city.slug);
  const cover = project ? coverPhoto(project) : null;
  return (
    <section className="sec-light sec-pad">
      <div className="tex" aria-hidden="true" />
      <CitySchema city={city} faq={faq} />
      <div className="wrap" style={{ position: 'relative' }}>
        <Link
          href="/service-areas/"
          style={{ fontWeight: 700, color: 'var(--orange)', letterSpacing: '.04em', textTransform: 'uppercase', fontSize: '.8rem' }}
        >
          ← All service areas
        </Link>

        <div style={{ marginTop: 18 }}>
          <span className="eyebrow dark">Service area · {city.county}</span>
          <h1 style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', fontWeight: 900, lineHeight: 1.02 }}>
            {heading}
          </h1>
          {extra.lead ? (
            <p style={{ color: MUTED, fontSize: '1.1rem', marginTop: 14, maxWidth: 680, lineHeight: 1.7 }}>{renderInline(extra.lead)}</p>
          ) : null}
          {intro.map((p, i) => (
            <p key={i} style={{ color: MUTED, fontSize: i === 0 && !extra.lead ? '1.1rem' : '1.02rem', marginTop: 14, maxWidth: 680, lineHeight: 1.7 }}>
              {renderInline(p)}
            </p>
          ))}
          <p data-cta="" style={{ marginTop: 18, maxWidth: 680 }}>
            <a className="btn btn-ink" href="/contact/">Get a free roof inspection <span className="arr">→</span></a>
            {' '}
            <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
          </p>
          {showLocalNote && city.localNote ? (
          <p style={{ color: MUTED, fontSize: '1.02rem', marginTop: 16, maxWidth: 680, borderLeft: '3px solid var(--orange)', paddingLeft: 14, lineHeight: 1.7 }}>
            {city.localNote}
          </p>
          ) : null}
        </div>

        <CityMap city={city.name} state={city.state} />

        <div className="cards" style={{ marginTop: 36 }}>
          {services.map((s) => {
            // combo:false towns link to the Dallas service pages, except for services listed in
            // city.servicePages (Nov 30, 2026: the five newer towns have their own pages).
            const combo = city.combo !== false || (city.servicePages || []).includes(s.slug);
            const href = combo ? serviceCityPath(s.slug, city.slug) : servicePath(s.slug);
            const cta =
              s.slug === 'roof-repair' ? `Roof repair in ${city.name}` :
              s.slug === 'roof-replacement' ? `Roof replacement in ${city.name}` :
              s.slug === 'storm-damage-roof-repair' ? `Storm damage roof repair ${city.name}` :
              `View ${s.title} in ${city.name}`;
            return (
              <Link key={s.slug} href={href} className="svc-card">
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{s.title} in {city.name}</h2>
                <p style={{ color: MUTED, marginTop: 8, fontSize: '.95rem' }}>{extra.cards?.[s.slug] || s.summary}</p>
                <span className="arr" style={{ color: 'var(--orange)', fontWeight: 800, marginTop: 12, display: 'inline-block' }}>
                  {cta} →
                </span>
              </Link>
            );
          })}
        </div>

        {sections.map((sec, i) => (
          <div key={i} id={sec.id} style={{ marginTop: 44, maxWidth: 880, scrollMarginTop: 120 }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)', fontWeight: 800, marginBottom: 14 }}>{sec.h2}</h2>
            {(sec.paras || []).map((p, j) =>
              typeof p === 'string' ? (
                <p key={j} style={{ color: MUTED, fontSize: '1.02rem', lineHeight: 1.75, marginBottom: 14 }}>
                  {renderInline(p)}
                </p>
              ) : (
                <div key={j} style={{ marginBottom: 14 }}>
                  {p.title ? <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 6 }}>{p.title}</h3> : null}
                  <ul style={{ color: MUTED, fontSize: '1.02rem', lineHeight: 1.75, paddingLeft: 22, margin: 0 }}>
                    {p.items.map((it, k) => <li key={k}>{renderInline(it)}</li>)}
                  </ul>
                </div>
              )
            )}
          </div>
        ))}

        {extra.section && (
          <div style={{ marginTop: 44, maxWidth: 880 }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)', fontWeight: 800, marginBottom: 14 }}>{extra.section.h2}</h2>
            {extra.section.paras.map((p, j) => (
              <p key={j} style={{ color: MUTED, fontSize: '1.02rem', lineHeight: 1.75, marginBottom: 14 }}>{renderInline(p)}</p>
            ))}
          </div>
        )}

        {project && (
          <div id="local-project" style={{ marginTop: 44, maxWidth: 880, scrollMarginTop: 120 }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)', fontWeight: 800, marginBottom: 14 }}>{project.cityHeading || `A completed project in ${city.name}`}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 18, alignItems: 'start' }}>
              <img src={cover.src} srcSet={jobSrcSet(cover)} sizes="(max-width: 700px) 92vw, 50vw" alt={cover.alt} width={cover.w} height={cover.h} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', borderRadius: 8 }} />
              <div>
                <p style={{ color: MUTED, fontSize: '1.02rem', lineHeight: 1.75, margin: 0 }}>{project.summary}</p>
                <p style={{ marginTop: 12 }}>
                  <Link href={`/projects/#${project.id}`} style={{ color: 'var(--orange)', fontWeight: 700 }}>See the {city.name} project photos and scope →</Link>
                </p>
              </div>
            </div>
          </div>
        )}

        {repair && (
          <div id="roof-repair" style={{ marginTop: 44, maxWidth: 880, scrollMarginTop: 120 }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)', fontWeight: 800, marginBottom: 14 }}>Roof repair in {city.name}, {city.state}</h2>
            {repair.intro && <p style={{ color: MUTED, fontSize: '1.02rem', lineHeight: 1.75, marginBottom: 14 }}>{renderInline(repair.intro)}</p>}
            {(repair.sections || []).map((sec) => <CopySection key={sec.h} sec={sec} />)}
          </div>
        )}

        <div className="faq-grid" style={{ marginTop: 44, alignItems: 'start' }}>
          <div className="rv">
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900 }}>
              {extra.trustH || `Why ${city.name} homeowners choose iRoofer`}
            </h2>
            <ul style={{ lineHeight: 2.1, color: MUTED, marginTop: 12 }}>
              {(extra.trust || [
                `Local & family-owned, based in Dallas, GA since ${brand.founded}.`,
                'Free, no-pressure roof inspections with photo documentation.',
                'Honest upfront pricing — no surprise line items.',
                'We document storm damage with photos and can meet your adjuster. Your insurer decides coverage.',
                'Daily cleanup and magnetic nail sweeps on every job.',
              ]).map((t) => <li key={t}>{t}</li>)}
            </ul>
            {neighborhoods.length > 0 && (
              <p style={{ marginTop: 18, color: MUTED }}>
                <strong style={{ color: 'var(--ink)' }}>Where we work in {city.name}:</strong>{' '}
                {neighborhoods.join(' · ')}
              </p>
            )}
            <p data-cta="" style={{ marginTop: 18 }}>
              <a className="btn btn-ink" href="/contact/">
                Talk about your roof <span className="arr">→</span>
              </a>
              {' '}
              <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
            </p>
            <p data-cta="" style={{ marginTop: 14 }}>
              <a className="btn btn-ghost" href="/contact/">Request a free estimate →</a>
            </p>
            <p style={{ marginTop: 14, color: MUTED }}>
              Other nearby areas:{' '}
              {cities
                .filter((x) => x.slug !== city.slug)
                .map((x, i, arr) => (
                  <span key={x.slug}>
                    <Link href={cityPath(x)} style={{ color: 'var(--orange)' }}>{x.name}</Link>
                    {i < arr.length - 1 ? ', ' : ''}
                  </span>
                ))}
            </p>
          </div>
          <div className="rv">
            <picture>
              <source srcSet="/assets/hero.webp?v=2" type="image/webp" />
              <img
                src="/assets/hero.jpg?v=2"
                alt={`iRoofer Contractors roofing crew working in ${city.name}, ${city.state}`}
                loading="lazy"
                style={{ borderRadius: 8, border: '1px solid rgba(22,29,37,.1)', width: '100%' }}
              />
            </picture>
            <FreeRoofCheckCta />
            <div style={{ maxWidth: 460, margin: '32px auto 0' }}>
              <QuoteForm variant="detail" id={`quote-${city.slug}`} source={`Service Area: ${city.name}`} />
            </div>
          </div>
        </div>

        {relatedLinks.length > 0 && (
          <div style={{ marginTop: 36, maxWidth: 880 }}>
            <h2 style={{ fontSize: 'clamp(1.3rem,2.6vw,1.6rem)', fontWeight: 800, marginBottom: 12 }}>Related pages</h2>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '.6rem 1.4rem', listStyle: 'none', padding: 0, margin: 0 }}>
              {relatedLinks.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} style={{ color: 'var(--orange)', fontWeight: 700, fontSize: '.95rem' }}>{l.label} →</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {faq.length > 0 && (
          <div style={{ marginTop: 48, maxWidth: 880 }}>
            <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.8rem)', fontWeight: 800, marginBottom: 20 }}>
              Roofing in {city.name} — common questions
            </h2>
            <div style={{ display: 'grid', gap: 18 }}>
              {faq.map((f, i) => (
                <div key={i}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6, color: 'var(--ink)' }}>{f.q}</h3>
                  <p style={{ margin: 0, color: MUTED, lineHeight: 1.7 }}>{renderInline(f.a)}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div data-cta="" style={{ marginTop: 32, textAlign: 'center' }}>
          <ReviewButton variant="orange" label="Leave us a Google review" />
        </div>
      </div>
    </section>
  );
}
