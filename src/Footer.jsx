const NS = window.JunkEnPoyDesignSystem_03f858;
const { Logo, Wordmark } = NS;
const AF = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

function Footer() {
  const social = [
    ['Facebook', 'https://www.facebook.com/share/1B4aPGw6PC', 'M13.5 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.3 1.4-1.3H16V5.6c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2.2H8.2V14h2.4v7h2.9Z'],
    ['Instagram', 'https://www.instagram.com/junk.en.poy', 'M12 8.9A3.1 3.1 0 1 0 12 15a3.1 3.1 0 0 0 0-6.1Zm0 5.1A2 2 0 1 1 12 10a2 2 0 0 1 0 4Zm3.2-5.2a.72.72 0 1 1-1.45 0 .72.72 0 0 1 1.45 0ZM17 8.9c0-1-.3-1.9-1-2.6-.7-.7-1.6-1-2.6-1-1 0-3.8-.1-4.8 0-1 0-1.9.3-2.6 1-.7.7-1 1.6-1 2.6 0 1-.1 3.8 0 4.8 0 1 .3 1.9 1 2.6.7.7 1.6 1 2.6 1 1 .1 3.8.1 4.8 0 1 0 1.9-.3 2.6-1 .7-.7 1-1.6 1-2.6.1-1 .1-3.8 0-4.8Zm-1.3 5.9c-.2.5-.6.9-1.1 1.1-.7.3-2.5.2-3.6.2s-2.8.1-3.6-.2c-.5-.2-.9-.6-1.1-1.1-.3-.8-.2-2.5-.2-3.6s-.1-2.8.2-3.6c.2-.5.6-.9 1.1-1.1.8-.3 2.5-.2 3.6-.2s2.8-.1 3.6.2c.5.2.9.6 1.1 1.1.3.8.2 2.5.2 3.6s.1 2.8-.2 3.6Z'],
  ];
  return (
    <footer style={{ background: 'var(--ink-900)', borderTop: '3px solid var(--green-500)', color: 'rgba(255,255,255,.75)' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '3rem var(--gutter)',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '2rem' }}>
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', color: '#fff', textTransform: 'uppercase', fontSize: '1.1rem', margin: '0 0 .75rem' }}>Contact</h4>
          <p style={{ margin: '.25rem 0' }}><a href="tel:9704858701" style={{ color: 'var(--green-400)', fontWeight: 700, fontSize: '1.25rem' }}>970-485-8701</a></p>
          <p style={{ margin: '.25rem 0' }}><a href="mailto:junkenpoy@gmail.com" style={{ color: '#fff' }}>junkenpoy@gmail.com</a></p>
          <p style={{ margin: '.75rem 0 0' }}>Serving Breckenridge, Frisco, Silverthorne, Dillon, Keystone & Blue River.</p>
        </div>
        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', color: '#fff', textTransform: 'uppercase', fontSize: '1.1rem', margin: '0 0 .75rem' }}>Follow</h4>
          <div style={{ display: 'flex', gap: '.75rem' }}>
            {social.map(([name, url, d]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} style={{
                display: 'grid', placeItems: 'center', width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,.08)', color: '#fff', border: '2px solid rgba(157,191,59,.4)',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d}></path></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '1.25rem var(--gutter)', textAlign: 'center', fontSize: '.9375rem' }}>
        © {new Date().getFullYear()} Junk En Poy LLC · Summit County, Colorado
      </div>
      <a id="jep-wiki-nav" href="wiki/" style={{ color: 'inherit', textDecoration: 'underline', marginLeft: 14 }}>Service Wiki</a>
    </footer>
  );
}
window.KIT.Footer = Footer;
