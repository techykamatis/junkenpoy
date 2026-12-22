const NS = window.JunkEnPoyDesignSystem_03f858;
const { SectionHeading, ServiceCard, CheckItem, Badge, ServiceArea, BeforeAfter } = NS;
const A2 = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

const Ic = ({ n }) => <i data-lucide={n}></i>;
const Wrap = ({ children, bg, id }) => (
  <section id={id} style={{ background: bg || 'var(--white)' }}>
    <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: 'var(--section-y) var(--gutter)' }}>{children}</div>
  </section>
);

function Services() {
  // [lucide icon, title, description, photo resource id]
  // The photo id resolves against window.__resources; until a photo is added
  // the card falls back to its icon, so the grid is never broken mid-shoot.
  // [lucide icon, title, description, photo id, isBeforeAfter]
  const items = [
    ['bath', 'Hot Tubs', 'We break down and remove old hot tubs', 'svcHotTub', false],
    ['layers', 'Carpet Removal', 'Old carpet and padding pulled, cut, and hauled out', 'svcCarpet', false],
    ['construction', 'Construction Debris', 'Remodel leftovers, drywall, lumber, tile, and more', 'svcConstruction', true],
    ['trees', 'Yard Debris & Small Trees', 'Small tree cutting, branch removal, other yard debris and hauling', 'svcYard', false],
    ['warehouse', 'Garage & Household Junk', 'Clutter, boxes, and everything in between', 'svcGarage', true],
    ['bed-double', 'Mattresses', 'Old mattresses and box springs', 'svcMattress', false],
    ['container', 'Storage Unit Cleanouts', 'Emptied down to bare walls and swept out', 'svcStorage', true],
    ['sofa', 'Furniture Removal', 'Couches, dressers, tables — any room, any size', 'svcFurniture', false],
    ['washing-machine', 'Appliance Removal', 'Fridges, washers, dryers, water heaters, TVs', 'svcAppliance', false],
    ['building-2', 'Property Cleanouts', 'Apartment, rental, estate & eviction cleanouts', 'svcCleanout', true],
  ];
  return (
    <Wrap id="services" bg="var(--paper)">
      <SectionHeading eyebrow="What We Remove" title="If it's junk, we haul it" align="center"
        lead="Every photo is a real Summit County job. Send us a photo of yours and we'll do all the loading, hauling, and responsible disposal." />
      <ServiceDeck items={items} />
    </Wrap>
  );
}

// Timing lifted from the reference clip the owner picked (measured frame by
// frame): 500ms to move, then a hold. The hold is longer here than the
// reference's 2.5s because these cards carry a service name AND a line of copy
// to read, not just a name — the whole point is that it moves enough to draw
// the eye and stills enough to be read.
const DECK_MOVE_MS = 500;
const DECK_HOLD_MS = 3600;

function ServiceDeck({ items }) {
  const n = items.length;
  const [zoomed, setZoomed] = React.useState(null);
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [narrow, setNarrow] = React.useState(
    typeof window !== 'undefined' && window.matchMedia('(max-width:820px)').matches);
  // Someone who asked their OS for less motion gets a still deck they can
  // still drive by hand — never an animation they did not consent to.
  const [still, setStill] = React.useState(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion:reduce)').matches);

  React.useEffect(() => {
    const mqN = window.matchMedia('(max-width:820px)');
    const mqM = window.matchMedia('(prefers-reduced-motion:reduce)');
    const onN = e => setNarrow(e.matches), onM = e => setStill(e.matches);
    mqN.addEventListener('change', onN); mqM.addEventListener('change', onM);
    return () => { mqN.removeEventListener('change', onN); mqM.removeEventListener('change', onM); };
  }, []);

  React.useEffect(() => {
    if (paused || still || zoomed !== null) return;
    const t = setTimeout(() => setActive(v => (v + 1) % n), DECK_HOLD_MS);
    return () => clearTimeout(t);
  }, [active, paused, still, zoomed, n]);

  // Signed distance from the active card, wrapping the short way round so the
  // deck never rewinds across the whole list to reach a neighbour.
  const rel = idx => {
    let d = idx - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const go = d => { setActive(v => (v + d + n) % n); };

  // Finger-tracking drag: the deck follows the thumb and rubber-bands, rather
  // than only firing on a flick. Without the live offset a swipe feels like a
  // gesture you either trigger or miss, with no sense of holding the thing.
  const drag = React.useRef({ x: 0, active: false, moved: 0 });
  const [dragX, setDragX] = React.useState(0);
  const DRAG_COMMIT = 60;   // px past which release advances a card

  const onDragStart = x => { drag.current = { x, active: true, moved: 0 }; setPaused(true); };
  const onDragMove = x => {
    if (!drag.current.active) return;
    const dx = x - drag.current.x;
    drag.current.moved = Math.abs(dx);
    setDragX(dx * 0.55);    // damped so the deck resists rather than flies
  };
  const onDragEnd = () => {
    if (!drag.current.active) return;
    const dx = dragX / 0.55;
    drag.current.active = false;
    setDragX(0);
    if (Math.abs(dx) > DRAG_COMMIT) go(dx < 0 ? 1 : -1);
    setPaused(false);
  };

  // Fullscreen view — the whole reason this is worth building: on a phone each
  // half of a before/after composite is ~135px wide in the deck, too small to
  // see the actual work.
  React.useEffect(() => {
    if (zoomed === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => {
      if (e.key === 'Escape') setZoomed(null);
      if (e.key === 'ArrowRight') setZoomed(v => (v + 1) % n);
      if (e.key === 'ArrowLeft') setZoomed(v => (v - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [zoomed, n]);

  const slot = d => {
    const far = Math.abs(d) > 2;
    const step = narrow ? 40 : 30;           // % of card width per slot
    const lift = narrow ? 0.13 : 0.14;       // how much each slot shrinks
    return {
      transform: `translate(-50%,0) translateX(calc(${d * step}% + ${dragX}px)) scale(${1 - Math.min(Math.abs(d), 3) * lift}) rotate(${d * 6}deg)`,
      opacity: far ? 0 : (d === 0 ? 1 : Math.abs(d) === 1 ? 0.7 : 0.3),
      zIndex: 30 - Math.abs(d),
      filter: d === 0 ? 'none' : 'saturate(.85)',
      pointerEvents: far ? 'none' : 'auto',
      transition: (still || drag.current.active) ? 'none'
        : `transform ${DECK_MOVE_MS}ms cubic-bezier(.22,.68,.32,1.02), opacity ${DECK_MOVE_MS}ms ease, filter ${DECK_MOVE_MS}ms ease`,
    };
  };

  const [, activeTitle, activeDesc] = items[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={e => onDragStart(e.touches[0].clientX)}
      onTouchMove={e => onDragMove(e.touches[0].clientX)}
      onTouchEnd={onDragEnd}
      onPointerDown={e => { if (e.pointerType === 'mouse') onDragStart(e.clientX); }}
      onPointerMove={e => { if (e.pointerType === 'mouse') onDragMove(e.clientX); }}
      onPointerUp={e => { if (e.pointerType === 'mouse') onDragEnd(); }}
      style={{ marginTop: '2.5rem' }}
    >
      <div style={{ position: 'relative', aspectRatio: narrow ? '100 / 44' : '100 / 26', maxHeight: '340px' }}>
        {items.map(([ic, title, desc, pid], idx) => {
          const d = rel(idx);
          return (
            <button key={title} type="button"
              aria-label={d === 0 ? `View ${title} full screen` : `Show ${title}`}
              aria-current={d === 0 ? 'true' : undefined}
              tabIndex={Math.abs(d) > 2 ? -1 : 0}
              onClick={() => {
                if (drag.current.moved > 8) return;   // a drag is not a tap
                d === 0 ? setZoomed(idx) : setActive(idx);
              }}
              style={{
                position: 'absolute', left: '50%', top: 0,
                width: narrow ? '72%' : '44%', aspectRatio: '2 / 1',
                padding: 0, border: 0, background: 'none',
                cursor: d === 0 ? 'zoom-in' : 'pointer',
                borderRadius: 'var(--radius-lg)',
                ...slot(d),
              }}>
              <div style={{
                position: 'relative', width: '100%', height: '100%',
                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                background: 'var(--gray-100)',
                border: 'var(--border-w) solid ' + (d === 0 ? 'var(--green-400)' : 'var(--border)'),
                boxShadow: d === 0 ? 'var(--shadow-lg)' : 'var(--shadow-md)',
              }}>
                {R()[pid]
                  ? <img src={R()[pid]} alt={`${title} — a real Junk En Poy job in Summit County, Colorado`}
                      loading="lazy" decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  : <span style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%', fontSize: '2rem', color: 'var(--green-700)' }}><Ic n={ic} /></span>}
                {/* Name plate, like the reference: readable over any photo */}
                <span style={{
                  position: 'absolute', left: 0, right: 0, bottom: 0,
                  padding: '1.6rem .9rem .7rem',
                  background: 'linear-gradient(to top,rgba(0,0,0,.78),rgba(0,0,0,0))',
                  color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 400,
                  fontSize: narrow ? '1rem' : '1.15rem', textTransform: 'uppercase',
                  letterSpacing: '.01em', textAlign: 'left', lineHeight: 1.15,
                }}>{title}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Copy sits below the deck so it never fights the photo for attention */}
      <p aria-live="polite" style={{
        margin: '1.4rem auto 0', maxWidth: '38ch', textAlign: 'center',
        fontSize: 'var(--fs-body)', color: 'var(--text-body)', minHeight: '3.2em',
      }}>{activeDesc}</p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '.6rem' }}>
        <DeckArrow dir={-1} onClick={() => go(-1)} />
        <div style={{ display: 'flex', gap: '.45rem' }}>
          {items.map(([, title], idx) => (
            <button key={title} type="button" aria-label={`Go to ${title}`}
              onClick={() => setActive(idx)}
              style={{
                width: idx === active ? 22 : 8, height: 8, padding: 0, border: 0,
                borderRadius: 'var(--radius-pill)', cursor: 'pointer',
                background: idx === active ? 'var(--green-500)' : 'var(--gray-200)',
                transition: still ? 'none' : 'width .3s var(--ease), background .3s var(--ease)',
              }} />
          ))}
        </div>
        <DeckArrow dir={1} onClick={() => go(1)} />
      </div>

      {zoomed !== null && (
        <DeckLightbox items={items} index={zoomed} narrow={narrow}
          onClose={() => setZoomed(null)}
          onStep={d => setZoomed(v => (v + d + n) % n)} />
      )}
    </div>
  );
}

function DeckLightbox({ items, index, narrow, onClose, onStep }) {
  const [, title, desc, pid, isBA] = items[index];
  const src = R()[pid];
  const start = React.useRef(null);

  // A before/after composite is one 2:1 image, before on the left, after on
  // the right. Shown whole on a phone it is a 375x187 strip — worse than the
  // deck. So split it: the SAME file rendered twice, cropped to each half, so
  // each shot gets the full screen width. No second set of assets needed.
  // No caption chip: these photos already carry their own BEFORE/AFTER, and a
  // second set of labels just argues with the picture. The half still gets a
  // spoken label through alt text, where it is the only way to convey order.
  const Half = ({ side, label }) => (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1',
                  borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#111' }}>
      <img src={src} alt={`${title} — ${label.toLowerCase()}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover',
                 objectPosition: side === 'before' ? 'left center' : 'right center' }} />
    </div>
  );

  return (
    <div role="dialog" aria-modal="true" aria-label={`${title}, full screen`}
      onClick={onClose}
      onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) onStep(dx > 0 ? 1 : -1);
      }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,.94)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: '.75rem', padding: '3.25rem 1rem 1rem',
        overflowY: 'auto',
      }}>
      <button type="button" onClick={onClose} aria-label="Close full screen"
        style={{
          position: 'absolute', top: '.9rem', right: '.9rem', width: 44, height: 44,
          display: 'grid', placeItems: 'center', borderRadius: 'var(--radius-pill)',
          border: 0, background: 'rgba(255,255,255,.14)', color: '#fff',
          fontSize: '1.4rem', lineHeight: 1, cursor: 'pointer',
        }}>×</button>

      <div onClick={e => e.stopPropagation()} style={{
        display: 'grid', gap: '.6rem', width: '100%',
        maxWidth: isBA ? (narrow ? '30rem' : '58rem') : '62rem',
        gridTemplateColumns: isBA && !narrow ? '1fr 1fr' : '1fr',
      }}>
        {isBA
          ? <React.Fragment><Half side="before" label="BEFORE" /><Half side="after" label="AFTER" /></React.Fragment>
          : <img src={src} alt={`${title} — a real Junk En Poy job in Summit County, Colorado`}
              style={{ width: '100%', height: 'auto', display: 'block',
                       borderRadius: 'var(--radius-md)', background: '#111' }} />}
      </div>

      <div onClick={e => e.stopPropagation()} style={{ textAlign: 'center', color: '#fff', maxWidth: '36ch' }}>
        <h3 style={{ margin: '.4rem 0 .2rem', fontFamily: 'var(--font-display)', fontWeight: 400,
                     fontSize: '1.3rem', textTransform: 'uppercase' }}>{title}</h3>
        <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(255,255,255,.8)' }}>{desc}</p>
      </div>

      <div onClick={e => e.stopPropagation()}
           style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginTop: '.2rem' }}>
        <DeckArrow dir={-1} onClick={() => onStep(-1)} />
        <span style={{ color: 'rgba(255,255,255,.65)', fontSize: '.9rem' }}>
          {index + 1} / {items.length}
        </span>
        <DeckArrow dir={1} onClick={() => onStep(1)} />
      </div>
    </div>
  );
}

function DeckArrow({ dir, onClick }) {
  return (
    <button type="button" onClick={onClick}
      aria-label={dir < 0 ? 'Previous service' : 'Next service'}
      style={{
        display: 'grid', placeItems: 'center', width: 40, height: 40, flex: 'none',
        borderRadius: 'var(--radius-pill)', cursor: 'pointer',
        background: 'var(--white)', border: 'var(--border-w) solid var(--border)',
        color: 'var(--ink-900)', fontSize: '1.1rem', lineHeight: 1,
      }}>{dir < 0 ? '‹' : '›'}</button>
  );
}

function WhyUs() {
  const points = [
    'Locally-owned & operated', 'Free estimates', 'Fast & reliable service',
    'We do all the loading', 'Fully insured', 'Fair, up-front pricing',
  ];
  return (
    <Wrap id="why" bg="var(--ink-900)">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '2.5rem', alignItems: 'center' }}>
        <SectionHeading onDark eyebrow="Why Choose Us" title="Neighbors you can count on"
          lead="A cleaner community starts with responsible disposal. We keep Summit County's mountains and neighborhoods clean." />
        <div style={{ display: 'grid', gap: '1rem' }}>
          {points.map(p => (
            <div key={p} style={{ display: 'flex', alignItems: 'center', gap: '.7em' }}>
              <CheckItem size="lg"><span style={{ color: '#fff' }}>{p}</span></CheckItem>
            </div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}

function Results() {
  return (
    <Wrap id="results">
      <SectionHeading eyebrow="Before & After" title="See the difference" align="center"
        lead="Real jobs completed, usually same week." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
        <BeforeAfter before={R().baGarageB || `${A2}/before-after-garage-before.jpg`} after={R().baGarageA || `${A2}/before-after-garage-after.jpg`} />
        <BeforeAfter before={R().baYardB || `${A2}/before-after-yard-before.jpg`} after={R().baYardA || `${A2}/before-after-yard-after.jpg`} />
      </div>
    </Wrap>
  );
}

function Areas() {
  const towns = ['Breckenridge', 'Frisco', 'Silverthorne', 'Dillon', 'Keystone', 'Blue River'];
  return (
    <Wrap id="areas" bg="var(--paper)">
      <SectionHeading eyebrow="Proudly Serving" title="Summit County, Colorado as well as neighboring counties" align="center" />
      <div style={{display:'flex',justifyContent:'center',alignItems:'flex-end',gap:'1.5rem',margin:'1.25rem 0 0.25rem'}} aria-hidden="true">
        {[['handRock','hand-rock.png','#3A3A38'],['handPaper','hand-paper.png','#3A3A38'],['handScissors','hand-scissors.png','#3A3A38']].map(([id,file,color])=>{
          const url = R()[id] || `${A2}/${file}`;
          return <span key={id} style={{display:'block',width:52,height:52,background:color,WebkitMaskImage:`url(${url})`,maskImage:`url(${url})`,WebkitMaskRepeat:'no-repeat',maskRepeat:'no-repeat',WebkitMaskPosition:'center',maskPosition:'center',WebkitMaskSize:'contain',maskSize:'contain'}}/>;
        })}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'center', marginTop: '2rem' }}>
        {towns.map(t => <ServiceArea key={t}>{t}</ServiceArea>)}
      </div>
    </Wrap>
  );
}

const GOOGLE_REVIEWS_URL = 'https://maps.google.com/?cid=9830987560467174868';

function GoogleReviewsLink() {
  const [hover, setHover] = React.useState(false);
  return (
    <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '.6rem', flexWrap: 'wrap',
        marginTop: 'var(--sp-5)', padding: '.7rem 1.1rem',
        background: 'var(--white)',
        border: 'var(--border-w) solid ' + (hover ? 'var(--green-500)' : 'var(--border)'),
        borderRadius: 'var(--radius-pill)', textDecoration: 'none',
        color: 'var(--text-strong)', fontFamily: 'var(--font-body)',
        fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-small)',
        boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hover ? 'translateY(-1px)' : 'none',
        transition: 'all var(--dur) var(--ease)',
      }}>
      <span aria-hidden="true" style={{ color: '#F4B400', letterSpacing: '.06em', fontSize: '1.05rem' }}>★★★★★</span>
      <span>Read our reviews on Google</span>
      <span aria-hidden="true" style={{ transform: hover ? 'translateX(3px)' : 'none', transition: 'transform var(--dur) var(--ease)' }}>&rarr;</span>
    </a>
  );
}

function Owners() {
  const [zoom, setZoom] = React.useState(null);
  const photos = [
    ['ownerSunset', 'owner-trailer-sunset.jpg', 'On the job at sunset with a full load'],
    ['ownersSelfie', 'owners-selfie.jpg', 'The owners with the Junk En Poy truck'],
    ['truckSummit', 'truck-summit-county.jpg', 'Loaded trailer in front of the Summit County peaks'],
    ['ownersPortrait', 'owners-portrait.jpg', 'The owners of Junk En Poy standing by their truck and trailer in Summit County'],
  ];
  const src = ([id, file]) => R()[id] || `${A2}/${file}`;
  return (
    <Wrap id="owners">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '2.5rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.75rem' }}>
          {photos.map((p, i) => (
            <img key={p[0]} src={src(p)} alt={p[2]} loading="lazy" decoding="async" onClick={() => setZoom(p)}
              style={{ width: '100%', aspectRatio: i === 0 ? '16/9' : '1/1', objectFit: 'cover', objectPosition: i === 0 ? 'center 35%' : 'center',
                gridColumn: i === 0 ? '1/-1' : 'auto', borderRadius: 'var(--radius-md)', border: '2px solid var(--ink-900)', display: 'block', cursor: 'zoom-in' }} />
          ))}
        </div>
        <div>
          <SectionHeading eyebrow="Meet Your Local Haulers" title="Real neighbors, not a franchise"
            lead="We're a family-run team based right here in Summit County. When you call or text, you're talking to the same people who show up, do the heavy lifting, and haul it away — clean, friendly, and on time." />
          <GoogleReviewsLink />
        </div>
      </div>
      {zoom && (
        <div onClick={() => setZoom(null)} role="dialog" aria-label={zoom[2]}
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(16,17,16,.9)', display: 'grid', placeItems: 'center', cursor: 'zoom-out', padding: '2rem' }}>
          <img src={src(zoom)} alt={zoom[2]} style={{ maxWidth: '94vw', maxHeight: '90vh', borderRadius: 'var(--radius-md)', border: '3px solid var(--green-500)', boxShadow: '0 20px 60px rgba(0,0,0,.6)' }} />
        </div>
      )}
    </Wrap>
  );
}

Object.assign(window.KIT, { Services, WhyUs, Owners, Results, Areas });
