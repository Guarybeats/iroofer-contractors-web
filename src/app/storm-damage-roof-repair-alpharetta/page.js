import JobPhotoGallery from '@/components/JobPhotoGallery';
import Link from 'next/link';
import RelatedGuides from '@/components/RelatedGuides';
import QuoteForm from '@/components/QuoteForm';
import FreeRoofCheckCta from '@/components/FreeRoofCheckCta';
import { brand } from '@/lib/brand';
import { seo } from '@/lib/seo';
import { localCopy } from '@/lib/localCopy';
import { FaqSchema } from '@/components/LocalSeo';
import { renderInline } from '@/components/InlineText';
import CopySection from '@/components/CopySection';

export const metadata = seo({
  title: "Storm Damage Roof Repair in Alpharetta, GA | iRoofer",
  description: "Storm and hail damage roof repair in Alpharetta, GA: drone photo reports for complex rooflines, shingle-match notes, HOA-ready scopes, adjuster meetings.",
  path: '/storm-damage-roof-repair-alpharetta',
});

// Page-specific copy lives in src/lib/localCopy.js — one entry per service x city.
// Do not inline generic template text here; see the header of that file for why.
const copy = localCopy['storm-damage-roof-repair']['alpharetta'];
const faqs = copy.faq;

export default function Page() {
  return (
    <>
      <section className="sec-light sec-pad">
        <div className="tex" aria-hidden="true" />
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="faq-grid" style={{ alignItems: 'start' }}>
            <div className="rv">
              <Link href="/storm-damage-roof-repair-dallas-ga/" style={{ fontWeight: 700, color: 'var(--orange)', letterSpacing: '.04em', textTransform: 'uppercase', fontSize: '.8rem' }}>
                ← Storm Damage Roof Repair
              </Link>
              <span className="eyebrow dark" style={{ marginTop: 16, display: 'inline-block' }}>Alpharetta, GA</span>
              <h1 style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', fontWeight: 900, lineHeight: 1.02, marginTop: 8 }}>
                Storm Damage Roof Repair in Alpharetta, GA
              </h1>
              <p style={{ color: '#52606b', fontSize: '1.1rem', marginTop: 14, maxWidth: 680, lineHeight: 1.7 }}>
                {renderInline(copy.intro)}
              </p>
              <div className="cta" style={{ marginTop: 28 }}>
                <a className="bigphone" style={{ display: 'inline-block', fontSize: '1.4rem', fontWeight: 700, color: 'var(--orange)' }} href={`tel:${brand.phone}`}>Water coming in? Call {brand.phone}</a>
                <Link className="btn btn-solid" href="/contact/" style={{ marginLeft: 16, verticalAlign: 'middle' }}>Request storm or emergency help <span className="arr">→</span></Link>
              </div>

            </div>

            <div className="rv">
              <img src="/assets/storm-damage.webp?v=2" alt="Storm Damage Roof Repair in Alpharetta, GA by iRoofer Contractors" loading="lazy" style={{ borderRadius: 8, border: '1px solid rgba(22,29,37,.1)', width: '100%', marginBottom: 24 }} />
              <FreeRoofCheckCta />
              <div style={{ maxWidth: 460, margin: 0 }}>
                <QuoteForm variant="contact" id="storm-damage-roof-repair-alpharetta-quote" source="Storm Damage Roof Repair Alpharetta GA" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <JobPhotoGallery set="storm" />

      <section className="sec-light sec-pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {copy.sections.map((sec) => (
            <CopySection key={sec.h} sec={sec} />
          ))}
        </div>
      </section>

      <section className="sec-light sec-pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow dark">Alpharetta, GA Storm Damage Roof Repair FAQ</span>
            <h2>Questions Alpharetta homeowners ask us</h2>
          </div>
          <div className="faq-list rv">
            {faqs.map((f, i) => (
              <div key={f.q} className={'faq-item' + (i === 0 ? ' open' : '')}>
                <button className="faq-q" aria-expanded={i === 0}>{f.q}<span className="pm" aria-hidden="true" /></button>
                <div className="faq-a"><div><p>{renderInline(f.a)}</p></div></div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20, color: '#52606b' }}>
            Before you call, run through our <Link href="/blog/georgia-hail-storm-roof-checklist/" style={{ color: 'var(--orange)', fontWeight: 700 }}>Georgia hail damage roof checklist</Link>. Questions about the claim side? See <Link href="/services/roof-insurance-claims/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof insurance claims help</Link>.
          </p>
          <div style={{ marginTop: 28 }}>
            <Link href="/service-areas/alpharetta/" className="btn btn-ink">Roofing in Alpharetta: our service area <span className="arr">→</span></Link>
          </div>
        </div>
      </section>

      <section className="sec-light sec-pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head rv">
            <span className="eyebrow dark">More Alpharetta roofing services</span>
            <h2>Other services we offer in Alpharetta, GA</h2>
          </div>
          <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))' }}>
            <Link key="roof-repair" href="/service-areas/alpharetta/#roof-repair" className="svc-card">
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Roof Repair in Alpharetta</h3>
              <span className="arr" style={{ color: 'var(--orange)', fontWeight: 800, marginTop: 12, display: 'inline-block' }} aria-hidden="true">→</span>
            </Link>
            <Link key="roof-replacement" href="/roof-replacement-alpharetta/" className="svc-card">
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Roof Replacement in Alpharetta</h3>
              <span className="arr" style={{ color: 'var(--orange)', fontWeight: 800, marginTop: 12, display: 'inline-block' }} aria-hidden="true">→</span>
            </Link>
            <Link key="hail-damage-roof-repair" href="/hail-damage-roof-repair-dallas-ga/" className="svc-card">
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Hail Damage Roof Inspections</h3>
              <span className="arr" style={{ color: 'var(--orange)', fontWeight: 800, marginTop: 12, display: 'inline-block' }} aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="sec-light sec-pad" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <RelatedGuides slug="storm-damage-roof-repair" city="alpharetta" />
        </div>
      </section>
      <FaqSchema faq={faqs} />
    </>
  );
}
