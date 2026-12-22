const { useState, useEffect } = React;
const NS = window.JunkEnPoyDesignSystem_03f858;
const { Button } = NS;
const ASSET = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

/* Transparent over the hero (which carries the big logo); solid + logo after scrolling. */
function Header({ onNav }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const links = [['Services','services'],['About','owners'],['Areas','areas'],['Contact','contact']];
  return (
    <header style={{position:'fixed',top:0,left:0,right:0,zIndex:50,
      background:scrolled?'var(--ink-900)':'transparent',
      borderBottom:scrolled?'3px solid var(--green-500)':'3px solid transparent',
      transition:'background .25s ease, border-color .25s ease'}}>
      <div style={{maxWidth:'var(--container)',margin:'0 auto',padding:'10px var(--gutter)',display:'flex',alignItems:'center',gap:'1rem',minHeight:56}}>
        <a href="#top" onClick={(e)=>{e.preventDefault();onNav('top');}} aria-label="Back to top"
          style={{textDecoration:'none',display:'flex',alignItems:'center',opacity:scrolled?1:0,pointerEvents:scrolled?'auto':'none',transition:'opacity .25s ease'}}>
          <img src={R().logoTitle || `${ASSET}/logo-title.png`} alt="Junk En Poy" style={{height:'clamp(34px,6vw,44px)',width:'auto',display:'block'}}/>
        </a>
        <nav style={{marginLeft:'auto',display:'flex',gap:'1.5rem',alignItems:'center'}} className="jep-nav">
          {links.map(([label,id])=>(
            <a key={id} href={`#${id}`} onClick={(e)=>{e.preventDefault();onNav(id);}}
              style={{color:'#fff',fontWeight:700,fontSize:'1.0625rem',textDecoration:'none',textTransform:'uppercase',letterSpacing:'.04em',textShadow:scrolled?'none':'0 1px 6px rgba(0,0,0,.6)'}}>{label}</a>
          ))}
        </nav>
        <div className="jep-header-cta">
          <Button size="md" onClick={()=>onNav('contact')}>Free Estimate</Button>
        </div>
      </div>
    </header>
  );
}
window.KIT.Header = Header;
