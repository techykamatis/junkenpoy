const NS = window.JunkEnPoyDesignSystem_03f858;
const { PhoneButton } = NS;
const A = '../../assets';
const R = () => window.__resources || {};
window.KIT = window.KIT || {};

/* Hero = the flyer's layout: JUNK EN POY logo, the three hands, the quote — stacked over the truck+mountains photo. */
function Hero() {
  return (
    <section id="top" style={{position:'relative',background:'var(--ink-900)',overflow:'hidden'}}>
      <img src={R().heroTruckMtn || `${A}/hero-truck-mountains.jpg`} alt="Junk En Poy truck and loaded trailer in front of the Summit County mountains"
        style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'center 72%'}}/>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(16,17,16,.72) 0%,rgba(16,17,16,.38) 30%,rgba(16,17,16,.18) 55%,rgba(16,17,16,.72) 100%)'}}></div>
      <div style={{position:'relative',maxWidth:'var(--container)',margin:'0 auto',padding:'calc(66px + clamp(1.5rem,4vw,3rem)) var(--gutter) clamp(3rem,7vw,5.5rem)',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center'}}>
        <img src={R().logoTitle || `${A}/logo-title.png`} alt="Junk En Poy"
          style={{width:'min(520px,86%)',height:'auto',filter:'drop-shadow(0 4px 14px rgba(0,0,0,.55))'}}/>
        <div style={{display:'flex',alignItems:'center',gap:'clamp(1.5rem,5vw,3rem)',marginTop:'1.1rem'}} aria-label="Rock, paper, scissors">
          <img src={R().handRock || `${A}/hand-rock.png`} alt="" style={{height:'clamp(38px,6vw,54px)',width:'auto'}}/>
          <img src={R().handPaper || `${A}/hand-paper.png`} alt="" style={{height:'clamp(38px,6vw,54px)',width:'auto'}}/>
          <img src={R().handScissors || `${A}/hand-scissors.png`} alt="" style={{height:'clamp(38px,6vw,54px)',width:'auto'}}/>
        </div>
        <h1 style={{margin:'clamp(1.5rem,4vw,2.5rem) 0 0',maxWidth:'24ch',fontFamily:'var(--font-display)',fontWeight:400,
          fontSize:'clamp(1.7rem,4.2vw,3.1rem)',lineHeight:'var(--lh-tight)',color:'#fff',letterSpacing:'.01em',textWrap:'balance',
          textShadow:'0 2px 12px rgba(0,0,0,.75), 0 0 40px rgba(0,0,0,.5)'}}>
          A cleaner community starts with responsible disposal
        </h1>
        <p style={{maxWidth:'46ch',margin:'.9rem 0 0',fontSize:'var(--fs-lead)',lineHeight:'var(--lh-body)',color:'rgba(255,255,255,.95)',textWrap:'balance',
          textShadow:'0 1px 8px rgba(0,0,0,.8)'}}>
          Locally-owned junk removal service proudly serving Summit County
        </p>
        <div className="jep-hero-cta" style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'1rem',marginTop:'clamp(9rem,26vw,15rem)',width:'100%',maxWidth:720}}>
          <div style={{flex:'1 1 300px',minWidth:280,maxWidth:380}}><PhoneButton mode="call"/></div>
          <div style={{flex:'1 1 300px',minWidth:280,maxWidth:380}}><PhoneButton mode="text" variant="outline"/></div>
        </div>
      </div>
    </section>
  );
}
window.KIT.Hero = Hero;
