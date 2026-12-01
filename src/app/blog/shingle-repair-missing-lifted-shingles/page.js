import { OG_IMAGE } from '@/lib/seo';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import BlogPostingSchema from '@/components/BlogPostingSchema';
import { FaqSchema } from '@/components/LocalSeo';
import { brand } from '@/lib/brand';

// SEO autopilot Dec 2026, topic #4. Target: "shingle roof repair (contractor)".
// "roof repair Dallas GA" stays owned by /roof-repair-dallas-ga/: this post links to it
// and does not target that phrase in its title, H1 or description.
// No prices, counts or invented stats.

const URL = 'https://iroofercontractors.com/blog/shingle-repair-missing-lifted-shingles/';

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
  title: 'Shingle Repair: Missing, Lifted & Creased Shingles | iRoofer',
  description:
    'Missing, lifted or creased shingles? When a shingle repair is enough, how we match and seal it, and when the roof needs more. Free inspection.',
};

const post = {
  slug: 'shingle-repair-missing-lifted-shingles',
  title: 'Shingle Roof Repair: Fixing Missing, Lifted and Creased Shingles',
  date: 'December 2026',
  readTime: '5 min read',
  category: 'Repairs',
};

const faqs = [
  {
    q: 'Can a few missing shingles be repaired, or do I need a new roof?',
    a: 'A few missing shingles on a roof that is otherwise in good shape is a repair. Replacement comes up when damaged shingles are spread across several slopes, the shingles are worn out, or the decking underneath is soft.',
  },
  {
    q: 'Can I glue down a lifted shingle myself?',
    a: 'We don’t recommend getting on the roof. A lifted shingle may also be creased, and a creased shingle needs to be replaced, not glued. Take photos from the ground and have it looked at.',
  },
  {
    q: 'Will the new shingles match my roof?',
    a: 'We match the brand, style and color as closely as the product allows. New shingles can look a little different from weathered ones at first, and some colors are discontinued. We tell you before the repair if a close match isn’t possible.',
  },
  {
    q: 'Can one missing shingle cause a leak?',
    a: 'Yes. A missing shingle exposes the underlayment and the nail holes from the shingle above, and water can work in from there. It is worth fixing before the next storm.',
  },
  {
    q: 'Does homeowners insurance pay for wind-damaged shingles?',
    a: 'It depends on your policy and the cause. Policies commonly cover sudden storm damage and not normal wear. We document the damage with photos either way. Your insurer decides coverage.',
  },
];

export default function BlogPostPage() {
  return (
    <>
      <BlogPostingSchema slug="shingle-repair-missing-lifted-shingles" post={post} />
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
              <strong>Short answer:</strong> a few missing, lifted or creased shingles on a roof that is otherwise sound is a repair, not a new roof. We replace the damaged shingles, nail and seal them the way the shingle maker’s instructions call for, and match them to your roof as closely as the product allows. It becomes a bigger job when the damage is spread across the roof or the wood underneath is soft.
            </p>
            <p>
              For our full repair service, see <Link href="/roof-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof repair in Dallas, GA</Link>. Call <a href={`tel:${brand.phone}`}>{brand.phone}</a> or <Link href="/contact/" style={{ color: 'var(--orange)', fontWeight: 700 }}>request a free inspection</Link>.
            </p>

            <h2>Missing shingles</h2>
            <p>
              Missing shingles are easy to spot: a gap in the pattern, a darker patch of underlayment, or pieces of shingle in the yard after a storm. The open spot exposes the underlayment and the nail holes from the row above. We replace the missing pieces and check the shingles around them, because wind that pulls off one shingle often loosens its neighbors.
            </p>

            <h2>Lifted shingles</h2>
            <p>
              Asphalt shingles are held down by nails and by a strip of sealant that bonds each shingle to the one below it. Wind can break that seal, and a shingle that has lifted once will flap in the next storm. From the ground it can look like a shingle edge sitting up or a slight shadow line. If the shingle is still flat and undamaged, it can often be resealed. If it lifted far enough to fold, it is probably creased.
            </p>

            <h2>Creased shingles</h2>
            <p>
              A crease is a straight line across the shingle where wind folded it back. The crease breaks the shingle’s mat, and it does not heal when the shingle lies back down. Sealant on top of a crease is a cover-up, not a fix. Creased shingles get replaced.
            </p>

            <h2>Cracked shingles and nail pops</h2>
            <p>
              Old, brittle shingles crack, and hail can crack them too. Nails that back out push up the shingle above and eventually poke through it. Both open small holes for water. A few are a repair. Cracking across the whole roof is a sign the shingles are near the end of their life.
            </p>

            <h2>How we repair shingles</h2>
            <ol>
              <li>Photograph the damage, and check the attic below if we can reach it.</li>
              <li>Carefully lift the shingles above the damaged one and remove the nails.</li>
              <li>Check the underlayment and decking under the opening.</li>
              <li>Slide in the new shingle, nail it in the right spot, and seal it down.</li>
              <li>Photograph the finished repair so you can see it without climbing up.</li>
            </ol>

            <h2>When it is more than a shingle repair</h2>
            <ul>
              <li>Damaged shingles on several slopes, not just one area</li>
              <li>Shingles that are brittle, curling or losing granules across the roof</li>
              <li>Soft or wet decking under the damage</li>
              <li>Repeated repairs in the same spot</li>
            </ul>
            <p>
              Then the honest conversation is repair now versus replacement. See <Link href="/blog/when-to-replace-vs-repair-a-roof/" style={{ color: 'var(--orange)', fontWeight: 700 }}>when to repair vs. replace a roof</Link>.
            </p>

            <h2>After a wind storm</h2>
            <p>
              Wind damage often shows up along the roof edges, ridge and the side facing the storm. Our <Link href="/blog/wind-damage-roof-repair-dallas/" style={{ color: 'var(--orange)', fontWeight: 700 }}>wind damage roof repair guide</Link> covers what to check, and our <Link href="/storm-damage-roof-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>storm damage roof repair</Link> page explains how we document storm damage for a claim.
            </p>

            <h2>Shingle repair: common questions</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}

            <p style={{ marginTop: 24 }}>
              Related:{' '}
              <Link href="/roof-repair-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>Roof repair in Dallas, GA</Link>
              {' · '}
              <Link href="/service-areas/" style={{ color: 'var(--orange)', fontWeight: 700 }}>Service areas</Link>
            </p>
            <p>
              <Link href="/contact/" className="btn btn-solid">Get a free shingle repair inspection →</Link>
              {' '}
              <a className="btn btn-ghost" href={`tel:${brand.phone}`} style={{ marginLeft: 8 }}>{brand.phone}</a>
            </p>
            <RelatedPosts slug="shingle-repair-missing-lifted-shingles" />
          </div>
        </div>
      </article>
      <FaqSchema faq={faqs} />
    </>
  );
}
