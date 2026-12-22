const NS = window.JunkEnPoyDesignSystem_03f858;
const K = window.KIT;

function Site() {
  const onNav = (id) => {
    if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' });
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' });
  };
  React.useEffect(() => {
    const t = setTimeout(() => window.lucide && window.lucide.createIcons(), 60);
    return () => clearTimeout(t);
  });
  return (
    <div>
      <K.Header onNav={onNav} />
      <main>
        <K.Hero onNav={onNav} />
        <K.Services />
        <K.WhyUs />
        <K.Owners />
        {/* Before/After section retired 2026-09-21: every service card now
            carries its own real before/after photo, so a separate gallery
            repeated the same story. K.Results stays exported (index.html's
            mount guard waits on it) but is no longer rendered. */}
        <K.Areas />
        <K.Contact />
      </main>
      <K.Footer />
      {/* Sticky mobile bar — one tap to call or text */}
      <div className="jep-callbar" style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 90,
        display: 'none', borderTop: '3px solid var(--green-700)',
      }}>
        <a href="tel:+19704858701" style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
          padding: '14px', background: 'var(--green-500)', color: '#fff', textDecoration: 'none',
          fontFamily: 'var(--font-display)', fontSize: '1.35rem', textTransform: 'uppercase',
        }}><i data-lucide="phone"></i> Call</a>
        <a href={`sms:+19704858701?&body=${encodeURIComponent("Hi Junk En Poy! I'd like a free estimate. Here's what I need hauled away: ")}`} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem',
          padding: '14px', background: 'var(--ink-900)', color: '#fff', textDecoration: 'none',
          fontFamily: 'var(--font-display)', fontSize: '1.35rem', textTransform: 'uppercase',
          borderLeft: '2px solid var(--green-500)',
        }}><i data-lucide="message-square"></i> Text</a>
      </div>
    </div>
  );
}
window.KIT.Site = Site;
