/** Plain top-of-page block for inner pages: small label, the page's one h1, intro. */
export default function PageHero({ kicker, title, intro, children }: { kicker?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-soft pb-16 pt-36 md:pb-20 md:pt-44">
      <div className="wrap max-w-4xl">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
