import { OG_IMAGE } from '@/lib/seo';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import BlogPostingSchema from '@/components/BlogPostingSchema';
import { FaqSchema } from '@/components/LocalSeo';
import { brand } from '@/lib/brand';

const URL = 'https://iroofercontractors.com/blog/roof-replacement-process-what-to-expect/';
const TITLE = 'Roof Replacement Process: What to Expect | iRoofer';
const DESC =
  'What to expect during a roof replacement in Dallas, GA, from the written proposal and tear-off to decking, new shingles, cleanup and the final walkthrough.';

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
  slug: 'roof-replacement-process-what-to-expect',
  title: 'Roof Replacement Process: What to Expect on Replacement Day',
  date: 'January 2027',
  readTime: '6 min read',
  category: 'Homeowner Guide',
};

const A = { color: 'var(--orange)', fontWeight: 700 };

const steps = [
  ['Inspection, measuring and a written proposal', 'Before anything is scheduled, we walk the roof, measure it, take photos and give you a written proposal. This is also when you pick the shingle and color.'],
  ['Schedule in writing', 'Timing depends on roof size, pitch, decking and weather. We give you the schedule in writing before we start, so you know what to plan around.'],
  ['Tear-off to the deck', 'The old shingles and underlayment come off down to the wood deck. We tear off to the deck as standard, because you cannot inspect what you cannot see. Under the residential code, a roof that already has two layers has to come off rather than be covered again.'],
  ['Check and repair the decking', 'With the deck exposed, soft or damaged wood shows up. If decking needs replacing, we show you first.'],
  ['Leak barrier and underlayment', 'Leak barrier goes at the edges and in the valleys, and underlayment goes over the whole roof.'],
  ['Flashing, drip edge and vents', 'New flashing, drip edge and vents go in. These details are where many leaks start, so they matter as much as the shingles.'],
  ['Shingles and ridge', 'The new shingles go on, then the ridge.'],
  ['Cleanup', 'We do a magnet sweep for nails and haul off the old roofing.'],
  ['Walkthrough', 'We walk the finished roof with you, and we register the manufacturer warranty in your name.'],
];

const faqs = [
  {
    q: 'What happens on roof replacement day?',
    a: 'The crew tears the old roof off down to the deck, checks and repairs the decking, then installs leak barrier, underlayment, flashing, drip edge, vents, shingles and ridge. After that comes a magnet sweep for nails, haul-off, and a walkthrough with you.',
  },
  {
    q: 'Do you tear off the old roof or go over it?',
    a: 'We tear off to the deck as standard. A roof that already has two layers has to come off under the residential code rather than be covered again.',
  },
  {
    q: 'What if you find bad decking?',
    a: 'Soft or damaged decking found after tear-off is replaced before the new roof goes on, and we show you first.',
  },
  {
    q: 'How long does a roof replacement take?',
    a: 'It depends on roof size, pitch, decking and weather. We give you the schedule in writing before we start.',
  },
];

export default function BlogPostPage() {
  return (
    <>
      <BlogPostingSchema slug="roof-replacement-process-what-to-expect" post={post} />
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
              <strong>A roof replacement goes in a set order: tear-off to the deck, a check of the decking, leak barrier and underlayment, new flashing and vents, then shingles and ridge, cleanup and a walkthrough with you.</strong>{' '}
              Knowing that order makes it easier to follow what the crew is doing and to compare written proposals.
            </p>
            <p>
              iRoofer Contractors is a family-owned crew in Dallas, GA, serving homeowners since 2019. For the service itself, see{' '}
              <Link href="/roof-replacement-dallas-ga/" style={A}>roof replacement in Dallas, GA</Link>.
              Call <a href={`tel:${brand.phone}`}>{brand.phone}</a> or{' '}
              <Link href="/contact/" style={A}>request an inspection</Link>.
            </p>

            <h2>Before replacement day</h2>
            <p>
              The job starts before the crew arrives. After the inspection and measuring, you get a written proposal, choose the material, and get the schedule in writing.
              If you are still deciding between a repair and a new roof, read{' '}
              <Link href="/blog/when-to-replace-vs-repair-a-roof/" style={A}>when to replace vs. repair a roof</Link>.
            </p>

            <h2>The roof replacement process, step by step</h2>
            <ol>
              {steps.map(([b, t]) => (
                <li key={b}><strong>{b}.</strong> {t}</li>
              ))}
            </ol>

            <h2>New roof installation: what to check at the walkthrough</h2>
            <ul>
              <li>Ask to see photos of the decking, especially any spots that were replaced.</li>
              <li>Look at the flashing around chimneys, walls and vents, and the drip edge at the gutters.</li>
              <li>Check the yard, driveway and flower beds for nails and leftover debris.</li>
              <li>Keep your written proposal and paperwork for the manufacturer warranty registration.</li>
            </ul>

            <h2>Permits in Paulding County</h2>
            <p>
              Paulding permitting applies when sheathing or framing is replaced. In that case we file through the county Building &amp; Permitting Division and hand you the inspection sign-off.
            </p>

            <h2>Common questions</h2>
            {faqs.map((f) => (
              <p key={f.q}><strong>{f.q}</strong><br />{f.a}</p>
            ))}

            <p style={{ marginTop: 24 }}>
              Related:{' '}
              <Link href="/roof-replacement-dallas-ga/" style={A}>Roof replacement in Dallas, GA</Link>
              {' · '}
              <Link href="/blog/roof-replacement-cost-dallas-ga/" style={A}>Roof replacement cost factors</Link>
              {' · '}
              <Link href="/service-areas/" style={A}>Service areas</Link>
            </p>
            <p>
              <Link href="/contact/" className="btn btn-solid">Request a roof replacement inspection →</Link>
              {' '}
              <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
            </p>
            <RelatedPosts slug="roof-replacement-process-what-to-expect" />
          </div>
        </div>
      </article>
      <FaqSchema faq={faqs} />
    </>
  );
}
