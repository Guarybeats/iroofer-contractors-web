import { OG_IMAGE } from '@/lib/seo';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import BlogPostingSchema from '@/components/BlogPostingSchema';
import { FaqSchema } from '@/components/LocalSeo';
import { brand } from '@/lib/brand';

// SEO autopilot Dec 2026, topic #3. Target: "small roof repairs near me".
// No prices, minimums, counts or invented stats.

const URL = 'https://iroofercontractors.com/blog/small-roof-repairs/';

export const metadata = {
  twitter: { card: 'summary_large_image', images: [OG_IMAGE] },
  alternates: { canonical: URL },
  openGraph: {
    type: 'website',
    siteName: 'iRoofer Contractors',
    locale: 'en_US',
    images: [{ url: OG_IMAGE, alt: 'New roof on a home by iRoofer Contractors', width: 1200, height: 630 }],
    url: URL,
  },
  title: 'Small Roof Repairs: What We Fix | Dallas, GA | iRoofer',
  description:
    'Small roof repairs we handle around Dallas, GA: pipe boots, a few shingles, flashing, vents, nail pops. And when a small job is bigger. Free inspection.',
};

const post = {
  slug: 'small-roof-repairs',
  title: "Small Roof Repairs We Handle (and When Small Isn't Small)",
  date: 'December 2026',
  readTime: '5 min read',
  category: 'Repairs',
};

const small = [
  { t: 'Cracked pipe boot', d: 'The rubber collar around a plumbing vent dries out and splits in the sun. It is one of the most common leak sources we find.' },
  { t: 'A few missing or lifted shingles', d: 'Wind tears off or unseals a handful of shingles. We replace or reseal them and match the color as closely as the product allows.' },
  { t: 'Loose or lifted flashing', d: 'Metal at a wall, chimney or skylight that has pulled away or lost its sealant. We reset or replace that run.' },
  { t: 'Ridge cap pieces', d: 'Cracked or blown-off caps along the peak, often after a windy storm.' },
  { t: 'Nail pops and exposed nails', d: 'Nails that back out push up the shingle above them and open a small hole for water.' },
  { t: 'Cracked vent housings', d: 'Plastic roof vents get brittle and crack, or take a hit from hail or a falling limb.' },
  { t: 'Drip edge and roof-edge trouble', d: 'Bent or missing drip edge lets water run behind the gutter and into the fascia.' },
];

const faqs = [
  {
    q: 'Will you come out for just a few shingles or one pipe boot?',
    a: 'Yes. Small repairs are a regular part of our work. A cracked boot or a few blown-off shingles is worth fixing before the next storm turns it into wet decking.',
  },
  {
    q: 'How much does a small roof repair cost?',
    a: 'It depends on what failed, how easy the spot is to reach, and what we find under it. We don’t quote before we look. The inspection is free and you get a written price before any work starts. The factors are in our roof repair cost guide.',
  },
  {
    q: 'Can I fix a small roof problem myself?',
    a: 'We don’t recommend getting on the roof. Falls are the real risk, and sealant smeared over a problem usually hides it instead of fixing it. Take photos from the ground and call us.',
  },
  {
    q: 'When does a small repair turn into a bigger job?',
    a: 'When the wood under the problem is soft, when the same kind of damage shows up on several slopes, or when the shingles around the spot are too worn to take a clean repair. We show you photos and tell you before doing more.',
  },
  {
    q: 'Do you do small roof repairs near me?',
    a: 'We are based in Dallas, GA and do small roof repairs across Paulding County, including Dallas and Hiram, and in nearby Powder Springs, Douglasville and Acworth. Call (470) 236-1410.',
  },
];

export default function BlogPostPage() {
  return (
    <>
      <BlogPostingSchema slug="small-roof-repairs" post={post} />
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
              <strong>Short answer:</strong> yes, we take small roof repairs: a cracked pipe boot, a few missing shingles, a loose run of flashing, a cracked vent, nail pops. A small repair stops being small when the wood underneath is soft, the same damage shows up across the roof, or the shingles around it are too worn to hold a repair. We check for that and tell you before any work starts.
            </p>
            <p>
              iRoofer Contractors is a family-owned roofing crew based in Dallas, GA. Call <a href={`tel:${brand.phone}`}>{brand.phone}</a> or <Link href="/contact/" style={{ color: 'var(--orange)', fontWeight: 700 }}>request a free inspection</Link>.
            </p>

            <h2>Small roof repairs we handle</h2>
            <ul>
              {small.map((s) => (
                <li key={s.t}><strong>{s.t}.</strong> {s.d}</li>
              ))}
            </ul>

            <h2>Why small problems are worth fixing now</h2>
            <p>
              A small opening lets in a little water every time it rains. That water soaks the underlayment and decking long before you see a ceiling stain, and wet wood is what turns a simple fix into a bigger one. Fixing the boot or the shingles now is the cheapest version of this repair you will get.
            </p>

            <h2>When small isn’t small</h2>
            <ul>
              <li><strong>Soft decking.</strong> If the wood under the shingles gives when we press on it, that section has to be replaced before anything goes back on top.</li>
              <li><strong>The same damage on several slopes.</strong> One lifted shingle is a repair. Lifted shingles all over the roof point to a seal or age problem.</li>
              <li><strong>Worn-out shingles around the spot.</strong> Brittle, curling shingles crack when we lift them to make the repair, so the repair area grows.</li>
              <li><strong>A leak that keeps coming back.</strong> If the same spot has been patched before, the real source may be somewhere else, like a valley or a wall joint.</li>
              <li><strong>Shingles that can’t be matched.</strong> Discontinued colors can make a patch stand out, which matters more on the front of the house.</li>
            </ul>
            <p>
              When we find one of these, we stop, show you the photos, and give you the options in writing. For the bigger decision, see <Link href="/blog/when-to-replace-vs-repair-a-roof/" style={{ color: 'var(--orange)', fontWeight: 700 }}>when to repair vs. replace a roof</Link>.
            </p>

            <h2>How a small repair visit goes</h2>
            <ol>
              <li>You tell us what you’re seeing and send photos if you have them.</li>
              <li>We inspect the spot, and the attic below it if we can get to it. On roofs that aren’t safe to walk, we use a drone.</li>
              <li>You get photos of the problem and a written price before we start.</li>
              <li>We fix it, check the area around it, and send photos of the finished repair.</li>
            </ol>

            <h2>Before you call</h2>
            <ul>
              <li>Take photos from the ground and from inside (ceiling stains, attic drips).</li>
              <li>If water is coming in, set out a bucket and move belongings. For active leaks, see <Link href="/emergency-roof-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>emergency roof repair</Link>.</li>
              <li>Not sure if a stain is the roof? Read <Link href="/blog/water-stain-on-ceiling-roof-leak/" style={{ color: 'var(--orange)', fontWeight: 700 }}>water stain on your ceiling: is it a roof leak?</Link></li>
            </ul>
            <p>
              More on our repair work: <Link href="/roof-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof repair in Dallas, GA</Link> · <Link href="/roof-leak-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof leak repair</Link> · <Link href="/blog/roof-repair-cost-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof repair cost factors</Link>
            </p>

            <h2>Small roof repairs: common questions</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}

            <p style={{ marginTop: 24 }}>
              Related:{' '}
              <Link href="/" style={{ color: 'var(--orange)', fontWeight: 700 }}>Dallas GA roofing hub</Link>
              {' · '}
              <Link href="/service-areas/" style={{ color: 'var(--orange)', fontWeight: 700 }}>Service areas</Link>
            </p>
            <p>
              <Link href="/contact/" className="btn btn-solid">Get a free roof inspection →</Link>
              {' '}
              <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
            </p>
            <RelatedPosts slug="small-roof-repairs" />
          </div>
        </div>
      </article>
      <FaqSchema faq={faqs} />
    </>
  );
}
