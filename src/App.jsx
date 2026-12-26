import React, { useState } from 'react';
import {
  ArrowUpRight, Sun, Menu, X, Zap, House, Building2, PanelsTopLeft,
  ShieldCheck, Leaf, CircleCheck, Phone, Mail, MapPin, ChevronRight,
  MoveUpRight, BatteryCharging, Wrench, BadgeCheck
} from 'lucide-react';

const phone = '6304952956';
const email = 'pothulachiranjeevi143@gmail.com';

const services = [
  { icon: House, title: 'Residential Solar', desc: 'Explore rooftop solar options designed around your home and everyday energy needs.' },
  { icon: Building2, title: 'Commercial Solar', desc: 'Discover solar possibilities for offices, shops and commercial spaces.' },
  { icon: BatteryCharging, title: 'Solar & Backup', desc: 'Understand panel and backup options to plan a more resilient energy setup.' },
  { icon: Wrench, title: 'Installation Support', desc: 'Talk with our team about site requirements, installation and after-sales support.' }
];

const products = [
  { no: '01', title: 'Solar Panels', desc: 'Explore solar panel options for residential and commercial applications.', tag: 'SOLAR GENERATION', icon: PanelsTopLeft },
  { no: '02', title: 'Solar Inverters', desc: 'Find an inverter solution that suits your system requirements.', tag: 'POWER CONVERSION', icon: Zap },
  { no: '03', title: 'Solar Batteries', desc: 'Explore energy storage options for backup and power management.', tag: 'ENERGY STORAGE', icon: BatteryCharging }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', interest: 'Residential Solar', message: '' });
  const [sent, setSent] = useState(false);

  const waMessage = encodeURIComponent('Hello Infinity Solar Solutions, I would like to know more about your solar solutions.');
  const waLink = `https://wa.me/${phone}?text=${waMessage}`;

  function submit(e) {
    e.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nInterested in: ${form.interest}\nMessage: ${form.message}`
    );
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Website enquiry - Infinity Solar Solutions')}&body=${body}`;
    setSent(true);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="topline"><span><span className="pulse-dot" /> CLEAN ENERGY. SMARTER TOMORROWS.</span><span className="top-contact">Talk to our team <a href={`tel:${phone}`}>+91 63049 52956 <ArrowUpRight size={13}/></a></span></div>
      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Infinity Solar Solutions home">
          <span className="brand-mark"><Sun size={24}/><span className="infinity">∞</span></span>
          <span className="brand-copy"><b>INFINITY</b><small>SOLAR SOLUTIONS</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Home', 'About', 'Solutions', 'Products', 'Contact'].map((item, i) =>
            <a key={item} className={i === 0 ? 'active' : ''} href={`#${['home','about','solutions','products','contact'][i]}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Get a consultation <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid"></div>
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line"/> POWERING POSSIBILITIES <span className="eyebrow-line"/></div>
            <h1>Make the switch.<br/><em>Own your energy.</em></h1>
            <p className="hero-desc">A brighter way to power your home and business starts with the sun. Explore solar solutions built around your energy needs.</p>
            <div className="hero-actions">
              <a className="btn btn-yellow" href="#contact">Explore solar solutions <ArrowUpRight size={18}/></a>
              <a className="text-link" href="#about">Discover Infinity <span><ChevronRight size={16}/></span></a>
            </div>
            <div className="hero-proof"><div className="proof-icon"><Sun size={17}/></div><div><b>Energy from a better source.</b><small>Let's find the right solar solution for you.</small></div></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of solar panels under sunlight">
            <div className="sun-disc"><Sun size={58} strokeWidth={1.1}/></div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="solar-scene">
              <div className="panel panel-back"></div><div className="panel panel-front"></div>
              <div className="panel-shine"></div>
              <div className="ground"></div>
              <div className="scene-label"><span className="scene-label-icon"><Zap size={16}/></span><span><b>POWER YOUR FUTURE</b><small>Solar starts here</small></span><ArrowUpRight size={17}/></div>
            </div>
            <div className="floating-tag tag-top"><span className="tag-sun"><Sun size={16}/></span><span><b>THE POWER OF SUN</b><small>Clean energy potential</small></span></div>
            <div className="floating-tag tag-bottom"><span className="tag-leaf"><Leaf size={18}/></span><span><b>THINK SUSTAINABLE</b><small>Choose a brighter tomorrow</small></span></div>
          </div>
          <div className="hero-bottom"><span>01 / 04</span><span className="bottom-rule"></span><span>ENERGY THAT MOVES YOU</span></div>
        </section>

        <section className="ticker"><div className="ticker-track">{['SOLAR FOR EVERYDAY','POWER WITH PURPOSE','A BRIGHTER TOMORROW','SOLAR FOR EVERYDAY','POWER WITH PURPOSE'].map((t,i)=><span key={i}>{t}<Sun size={17}/></span>)}</div></section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 — ABOUT INFINITY</div>
          <div className="intro-grid">
            <h2>Good energy.<br/><span>Better tomorrow.</span></h2>
            <div className="intro-copy"><p className="lead">The future is full of energy. Let's make it solar.</p><p>Infinity Solar Solutions helps you explore solar energy options for your home or business. From understanding your requirements to choosing a suitable solution, start your solar journey with a conversation.</p><a className="under-link" href="#contact">Get to know us <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="value-strip">
            <div><span className="value-icon"><Sun/></span><b>Harness sunlight</b><small>Explore renewable energy</small></div>
            <div><span className="value-icon"><ShieldCheck/></span><b>Plan with clarity</b><small>Solutions around your needs</small></div>
            <div><span className="value-icon"><Leaf/></span><b>Think long term</b><small>A more sustainable choice</small></div>
          </div>
        </section>

        <section className="solutions section-pad" id="solutions">
          <div className="section-head"><div><div className="section-kicker">02 — WHAT WE DO</div><h2>Solar solutions<br/><span>for real life.</span></h2></div><p>Whether you're planning for your home or your business, let's explore an energy solution that fits.</p></div>
          <div className="service-grid">{services.map(({icon:Icon,title,desc},i)=><article className="service-card" key={title}><div className="service-top"><span>0{i+1}</span><Icon size={25}/></div><h3>{title}</h3><p>{desc}</p><a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={18}/></a></article>)}</div>
        </section>

        <section className="products section-pad" id="products">
          <div className="products-heading"><div><div className="section-kicker">03 — EXPLORE THE POSSIBILITIES</div><h2>Built around<br/><span>the power of sun.</span></h2></div><p>Have a specific requirement in mind? Tell us what you need and we'll help you explore the options.</p></div>
          <div className="product-grid">{products.map(({no,title,desc,tag,icon:Icon})=><article className="product-card" key={title}><div className="product-art"><div className="product-orb"></div><Icon size={66} strokeWidth={1.15}/><span>{tag}</span></div><div className="product-info"><span className="product-no">{no} / PRODUCT CATEGORY</span><h3>{title}</h3><p>{desc}</p><a href="#contact">Enquire now <ArrowUpRight size={15}/></a></div></article>)}</div>
          <div className="note-line"><BadgeCheck size={16}/> Product models and specifications can be added after confirmation from the business.</div>
        </section>

        <section className="cta-band">
          <div className="cta-sun"><Sun size={86} strokeWidth={1}/></div>
          <div><div className="section-kicker">YOUR SOLAR JOURNEY STARTS HERE</div><h2>Ready for a brighter<br/><em>kind of power?</em></h2></div>
          <a className="btn btn-dark" href="#contact">Let's talk solar <ArrowUpRight size={18}/></a>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-left"><div className="section-kicker">04 — GET IN TOUCH</div><h2>Let's talk about<br/><span>your energy needs.</span></h2><p>Share a few details and the Infinity Solar Solutions team can get in touch with you.</p>
            <div className="contact-details"><a href={`tel:${phone}`}><span><Phone size={18}/></span><div><small>CALL US</small><b>+91 63049 52956</b></div></a><a href={`mailto:${email}`}><span><Mail size={18}/></span><div><small>EMAIL US</small><b>{email}</b></div></a><div><span><MapPin size={18}/></span><div><small>LOCATION</small><b>Contact us for our business location</b></div></div></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-title"><b>Send an enquiry</b><span>WE'RE HERE TO HELP</span></div>
            <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label>
            <label>Phone number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Enter your phone number"/></label>
            <label>I'm interested in<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option>Residential Solar</option><option>Commercial Solar</option><option>Solar Panels</option><option>Solar Inverters</option><option>Solar Batteries</option><option>Other enquiry</option></select></label>
            <label>Message<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us a little about your requirement"/></label>
            <button className="btn btn-yellow form-submit" type="submit">Submit enquiry <ArrowUpRight size={18}/></button>
            {sent && <small className="form-hint">Your email app should open with the enquiry details.</small>}
            <small className="form-hint">Demo form: submission opens your email app; connect a backend to store enquiries online.</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main"><a href="#home" className="brand footer-brand"><span className="brand-mark"><Sun size={24}/><span className="infinity">∞</span></span><span className="brand-copy"><b>INFINITY</b><small>SOLAR SOLUTIONS</small></span></a><p>Make the switch. Own your energy.</p><a className="footer-top" href="#home">BACK TO TOP <MoveUpRight size={15}/></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Infinity Solar Solutions. All rights reserved.</span><span>POWERING POSSIBILITIES <Sun size={14}/></span></div>
      </footer>
      <a className="whatsapp-float" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Phone size={21}/><span>Chat with us</span></a>
      <div className="demo-ribbon">WEBSITE CONCEPT DEMO</div>
    </div>
  );
}

export default App;