import { OG_IMAGE } from '@/lib/seo';
import Link from 'next/link';
import RelatedPosts from '@/components/RelatedPosts';
import BlogPostingSchema from '@/components/BlogPostingSchema';
import { FaqSchema } from '@/components/LocalSeo';
import { brand } from '@/lib/brand';

// SEO autopilot Dec 2026, topic #1. Target: "reroofing near me" / "reroofing contractor".
// Code facts are kept to the base residential code text (IRC R908, re-covering) and the
// City of Powder Springs "2024 IRC Residential Re-Roof" homeowner guide. No local permit
// rules asserted. No prices, counts or invented stats.

const URL = 'https://iroofercontractors.com/blog/reroofing-vs-tear-off/';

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
  title: 'Reroofing vs. Tear-Off: What It Means | Dallas, GA | iRoofer',
  description:
    'Reroofing vs. a full tear-off: what each means, when a roof-over is not allowed, and why we strip to the deck. Free inspection in Dallas, GA.',
};

const post = {
  slug: 'reroofing-vs-tear-off',
  title: "Reroofing vs. Full Tear-Off: What It Means and When It's Allowed",
  date: 'December 2026',
  readTime: '6 min read',
  category: 'Homeowner Guide',
};

const faqs = [
  {
    q: 'Can you put new shingles over old ones?',
    a: 'Sometimes the code allows it, but only over a single sound layer and only when the shingle maker’s instructions allow it. It is not allowed over a wet or deteriorated roof, over slate or tile, or over a roof that already has two or more layers. Even when it is allowed, a tear-off lets us see and fix the decking, so it is usually the better roof.',
  },
  {
    q: 'How many layers of shingles can a roof have?',
    a: 'Under the residential building code, a new layer cannot go over a roof that already has two or more layers. Powder Springs’ re-roof guide for homeowners puts it simply: no more than two layers when the job is done. Your local building department has the final word on your house.',
  },
  {
    q: 'Is a roof-over cheaper than a tear-off?',
    a: 'A roof-over skips the removal and disposal of the old shingles, so the up-front job is smaller. The trade-off is that nobody sees the decking, problems under the old layer stay there, and the next replacement has two layers to remove. We put any option in writing after an inspection so you can compare.',
  },
  {
    q: 'Does reroofing need a permit?',
    a: 'Permit rules are set by your city or county, and they differ. Ask the local building department, or ask us to check before work starts.',
  },
  {
    q: 'Do you do reroofing near me?',
    a: 'We are based in Dallas, GA and replace roofs across Paulding County, including Dallas and Hiram, and in nearby Powder Springs, Douglasville and Acworth. Call (470) 236-1410 to book a free inspection.',
  },
];

const td = { padding: '6px', verticalAlign: 'top' };

export default function BlogPostPage() {
  return (
    <>
      <BlogPostingSchema slug="reroofing-vs-tear-off" post={post} />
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
              <strong>Short answer:</strong> “reroofing” can mean any roof replacement, or it can mean a roof-over, where new shingles go on top of the old layer. A full tear-off strips the old roof down to the wood deck first. The building code only allows a roof-over in limited cases, and even then a tear-off is usually the better roof because it lets you see and fix what is underneath.
            </p>
            <p>
              iRoofer Contractors is a family-owned roofing crew based in Dallas, GA. Call <a href={`tel:${brand.phone}`}>{brand.phone}</a> or <Link href="/contact/" style={{ color: 'var(--orange)', fontWeight: 700 }}>request a free inspection</Link>.
            </p>

            <h2>What “reroofing” means</h2>
            <p>
              You will hear the word used two ways. Some people use it for any new roof on an existing house. Others mean a <strong>roof-over</strong> (the code calls it a recover): a new layer of shingles nailed over the old one, without removing anything. When you get quotes from a reroofing contractor, ask which one they mean. The answer changes what you are paying for.
            </p>

            <h2>Tear-off vs. roof-over at a glance</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', margin: '16px 0' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '8px', textAlign: 'left' }}></th>
                  <th style={{ padding: '8px', textAlign: 'left' }}>Full tear-off</th>
                  <th style={{ padding: '8px', textAlign: 'left' }}>Roof-over (recover)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eee' }}><td style={td}>Old shingles</td><td style={td}>Removed to the deck</td><td style={td}>Left in place</td></tr>
                <tr style={{ borderBottom: '1px solid #eee' }}><td style={td}>Decking</td><td style={td}>Seen, and soft wood replaced as found</td><td style={td}>Hidden under the old layer</td></tr>
                <tr style={{ borderBottom: '1px solid #eee' }}><td style={td}>Underlayment and leak barrier</td><td style={td}>New, installed on the bare deck</td><td style={td}>Limited to what goes over the old shingles</td></tr>
                <tr style={{ borderBottom: '1px solid #eee' }}><td style={td}>Flashing and vents</td><td style={td}>Replaced or reset with the new roof</td><td style={td}>Often worked around</td></tr>
                <tr style={{ borderBottom: '1px solid #eee' }}><td style={td}>Weight on the framing</td><td style={td}>One layer</td><td style={td}>Two layers</td></tr>
                <tr><td style={td}>Next replacement</td><td style={td}>One layer to remove</td><td style={td}>Two layers to remove</td></tr>
              </tbody>
            </table>

            <h2>When a roof-over is not allowed</h2>
            <p>
              The residential building code (section R908 of the International Residential Code) says new roofing cannot go over the old roof, and everything has to come off first, when any of these is true:
            </p>
            <ul>
              <li>The existing roof is water-soaked or has deteriorated too much to be a solid base</li>
              <li>The existing roof is slate, clay tile, cement tile or asbestos-cement tile</li>
              <li>The roof already has two or more layers of any kind of roofing</li>
            </ul>
            <p>
              In plain terms, a single layer of sound asphalt shingles is the only common case where a roof-over is even on the table. The City of Powder Springs’ re-roof guide for homeowners says no more than two layers are allowed when the job is finished. The shingle maker’s installation instructions also have to allow it, and their warranty terms can treat a roof-over differently, so read those before deciding. Your city or county building department enforces the code and has the final word.
            </p>

            <h2>Why we tear off to the deck</h2>
            <p>
              The deck is the part of the roof you cannot see from the yard, and it is where problems hide: soft plywood at the eaves, old leaks around a chimney, nails that never hit a rafter. A tear-off puts all of that in front of us. We photograph it, replace bad wood as we find it, and then build the new roof on a clean deck. That is how we do roof replacements.
            </p>
            <p>
              A full replacement from us includes the tear-off, decking repair as found, new underlayment and leak barrier where the detail calls for it, flashing, ventilation, shingles, ridge and a magnet sweep for nails. More on how the job goes: <Link href="/roof-replacement-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof replacement in Dallas, GA</Link>.
            </p>

            <h2>How to tell if your roof already has two layers</h2>
            <ul>
              <li>Look closely at the roof edge above the gutter. Two stacked shingle edges are a giveaway. Do this from the ground with binoculars or a phone zoom, not from the roof.</li>
              <li>A second layer often looks lumpy or wavy, especially where it was laid over curled shingles.</li>
              <li>Check old paperwork from when you bought the house. Inspection reports often note the layer count.</li>
            </ul>
            <p>
              We count layers on every replacement inspection and put the number in the written scope, so you know what is coming off.
            </p>

            <h2>Is it time for a new roof at all?</h2>
            <p>
              Not every worn roof needs replacing yet. If the damage is in one place, a repair may be the right call. See <Link href="/blog/when-to-replace-vs-repair-a-roof/" style={{ color: 'var(--orange)', fontWeight: 700 }}>when to repair vs. replace a roof</Link>. For what moves the price of a replacement, see the <Link href="/blog/roof-replacement-cost-dallas-ga/" style={{ color: 'var(--orange)', fontWeight: 700 }}>roof replacement cost factors</Link> guide. We don’t publish prices; you get a written figure after an inspection.
            </p>

            <h2>Reroofing: common questions</h2>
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
            <RelatedPosts slug="reroofing-vs-tear-off" />
          </div>
        </div>
      </article>
      <FaqSchema faq={faqs} />
    </>
  );
}
