'use client';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="siteHeader" id="top">
      <div className="container navWrap">
        <a className="brand" href="#top" onClick={close}><span className="brandMark">G</span><span>Girlies Grab &amp; Go</span></a>
        <button className="menuButton" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="main-nav" className={`mainNav ${open ? 'open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={close}>About</a><a href="#products" onClick={close}>Products</a><a href="#partners" onClick={close}>For partners</a><a href="#journey" onClick={close}>How it works</a><a href="#contact" className="navCta" onClick={close}>Enquire now</a>
        </nav>
      </div>
    </header>
  );
}
