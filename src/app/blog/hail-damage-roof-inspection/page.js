import { OG_IMAGE } from '@/lib/seo';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import BlogPostingSchema from '@/components/BlogPostingSchema';
import { FaqSchema } from '@/components/LocalSeo';
import { brand } from '@/lib/brand';

const URL = 'https://iroofercontractors.com/blog/hail-damage-roof-inspection/';
const TITLE = 'Hail Damage Roof Inspection: What We Check | iRoofer';
const DESC =
  'What a hail damage roof inspection checks, from shingles and soft metals to flashing and the attic, and what you get afterward. Dallas, GA crew since 2019.';

export const metadata = {
  twitter: { card: 'summary_large_image', images: [OG_IMAGE] },
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    siteName: 'iRoofer Contractors',
    locale: 'en_US',
    title: TITLE,
    description: DESC,
    images: [{ url: OG_IMAGE, alt: 'New roof on a home by iRoofer Contractors', width: 1200, height: 630 }],
    url: URL,
  },
};

const post = {
  slug: 'hail-damage-roof-inspection',
  title: 'What a Hail Damage Roof Inspection Checks',
  date: 'January 2027',
  readTime: '5 min read',
  category: 'Storm Damage',
};

const A = { color: 'var(--orange)', fontWeight: 700 };

const checks = [
  ['Each slope, one at a time', 'Hail usually hits the side facing the storm hardest, so a look at one slope is not enough. We check every slope and note which ones took hits.'],
  ['Shingles', 'Dark, roughly round spots where granules were knocked off, soft or bruised spots, and cracks or splits. Blistering and normal aging can look similar, so we look closely before calling anything hail.'],
  ['Soft metals', 'Box vents, ridge vents, flashing, gutters, downspouts and AC fins. Dents here are often the easiest hail evidence to see, and they help tie damage to a storm.'],
  ['Ridge caps, flashing and pipe boots', 'Hail can crack or loosen these smaller parts, and they are common leak points later.'],
  ['Gutters and downspouts', 'Granules collecting at the bottom of downspouts, plus dents along the gutter runs.'],
  ['Attic and ceilings', 'When we can get to them, we look for damp spots, stains or daylight that would mean water is already getting in.'],
  ['Around the house', 'Dings on siding, window screens, fences and the AC unit. If those took hits, the roof likely did too.'],
];

const faqs = [
  {
    q: 'What does a hail damage roof inspection check?',
    a: 'Every slope of the roof, the shingles for bruises, cracks and missing granules, soft metals like vents, flashing and gutters, ridge caps and pipe boots, and the attic and ceilings when they can be reached. You get dated photos of what we find.',
  },
  {
    q: 'Can I check for hail damage myself?',
    a: 'You can look from the ground for dented gutters, downspouts and vents, and granules at the downspouts. Shingle bruising usually needs a close look. Stay off a wet, steep or damaged roof.',
  },
  {
    q: 'What if the inspection finds no hail damage?',
    a: 'We tell you. Small hail can pass without leaving real damage, and you get the photos either way.',
  },
  {
    q: 'Where do you do hail damage roof inspections?',
    a: 'We are based in Dallas, GA and inspect roofs in nearby towns including Hiram, Douglasville, Powder Springs, Marietta, Kennesaw, Acworth and Austell.',
  },
];

export default function BlogPostPage() {
  return (
    <>
      <BlogPostingSchema slug="hail-damage-roof-inspection" post={post} />
      <article className="post">
        <div className="tex" aria-hidden="true" />
        <div className="wrap">
          <div className="post-head rv">
            <span className="eyebrow dark">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="byline">By iRoofer Contractors</p>
            <p className="meta">{post.date} · {post.readTime}</p>
          </div>

          <div className="post-body rv">
            <p>
              <strong>A hail damage roof inspection checks every slope for bruised, cracked or granule-stripped shingles, looks at soft metals like vents, flashing and gutters for dents, and checks the attic and ceilings for signs of water.</strong>{' '}
              The goal is a clear record of what the storm did, so you can decide what to do next based on photos instead of guesses.
            </p>
            <p>
              iRoofer Contractors is a family-owned crew in Dallas, GA, serving homeowners since 2019. Call{' '}
              <a href={`tel:${brand.phone}`}>{brand.phone}</a> or{' '}
              <Link href="/contact/" style={A}>request an inspection</Link>.
            </p>

            <h2>What we check during a hail damage roof inspection</h2>
            <ul>
              {checks.map(([b, t]) => (
                <li key={b}><strong>{b}:</strong> {t}</li>
              ))}
            </ul>

            <h2>Before the inspection: what to look for from the ground</h2>
            <ul>
              <li>Dents in gutters, downspouts, vents or the AC unit</li>
              <li>Granules piling up where the downspouts empty</li>
              <li>Shingle pieces or ridge cap in the yard</li>
              <li>Dings on siding, screens or fences</li>
              <li>New ceiling stains or drips in the attic</li>
            </ul>
            <p>
              Take photos with the date of the storm. Stay off the roof yourself. Our{' '}
              <Link href="/blog/georgia-hail-storm-roof-checklist/" style={A}>Georgia hail storm roof checklist</Link>{' '}
              walks through the days after a storm step by step.
            </p>

            <h2>What you get afterward</h2>
            <p>
              Dated photos of what we find, slope by slope, and a plain answer: a repair, a replacement, or nothing for now.
              If the damage is spread across several slopes, see{' '}
              <Link href="/blog/hail-damage-repair-or-replace-georgia/" style={A}>hail damage: repair or replace</Link>.
              If you plan to talk to your insurance company, the photos help show what is on the roof. Your policy and your adjuster decide coverage.
            </p>

            <h2>Hail damage roof inspection near you</h2>
            <p>
              We inspect roofs in Dallas, GA and nearby towns across Paulding, Cobb and Douglas counties. For more on how we handle hail, see{' '}
              <Link href="/hail-damage-roof-repair-dallas-ga/" style={A}>hail damage roof repair in Dallas, GA</Link>.
              For what a general roof inspection covers, see{' '}
              <Link href="/services/roof-inspection/" style={A}>roof inspection</Link>.
            </p>

            <h2>Common questions</h2>
            {faqs.map((f) => (
              <p key={f.q}><strong>{f.q}</strong><br />{f.a}</p>
            ))}

            <p style={{ marginTop: 24 }}>
              Related:{' '}
              <Link href="/" style={A}>Dallas GA roofing hub</Link>
              {' · '}
              <Link href="/service-areas/" style={A}>Service areas</Link>
            </p>
            <p>
              <Link href="/contact/" className="btn btn-solid">Book a hail damage roof inspection →</Link>
              {' '}
              <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
            </p>
            <RelatedPosts slug="hail-damage-roof-inspection" />
          </div>
        </div>
      </article>
      <FaqSchema faq={faqs} />
    </>
  );
}
