import Image from 'next/image';
import Header from '../components/Header';
import EnquiryForm from '../components/EnquiryForm';
import Footer from '../components/Footer';

const products = [
  ['💄','Lip & beauty','Lip products, lashes, freshen-up items and practical beauty essentials.'],
  ['✨','Haircare','Hair products, protective essentials and useful items for appointments or everyday care.'],
  ['💅','Nails & accessories','Nail products and convenient accessories selected around customer demand.'],
  ['🥤','Snacks & refreshments','A carefully selected supporting range for customers and busy location teams.'],
];
const benefits = [
  ['01','Machine placement','A professionally presented machine planned around the partner environment.'],
  ['02','Stock management','Product mix, replenishment and performance reviews are handled by our team.'],
  ['03','Maintenance support','Structured monitoring and responsive support help keep the experience reliable.'],
  ['04','Partner promotion','Selected locations can feature in launch content, co-branded posts and campaigns.'],
];
const steps = [
  ['1','Discover','Customers find the machine in a trusted salon, beauty space or lifestyle location.'],
  ['2','Grab','They make a quick cashless purchase from a relevant, accessible product range.'],
  ['3','Connect','Branding and QR codes connect the physical machine to the wider online experience.'],
  ['4','Return','Customers can explore broader ranges, bundles, seasonal offers and online exclusives.'],
];

export default function Home() {
  return <>
    <a className="skipLink" href="#main">Skip to content</a><Header />
    <main id="main">
      <section className="hero"><Image src="/images/hero-vending.png" alt="Pink beauty vending machine in a modern salon" fill priority className="heroImage" /><div className="heroOverlay"/><div className="container heroContent"><p className="eyebrow">Beauty essentials. Zero detours.</p><h1>Beauty, haircare and little lifesavers, right when you need them.</h1><p className="heroCopy">Stylish cashless vending machines bringing premium but accessible essentials to salons, beauty spaces and high-footfall lifestyle locations.</p><div className="heroActions"><a className="button primary" href="#contact">Host a machine</a><a className="button secondary" href="#products">Explore the concept</a></div><div className="heroTags"><span>100% cashless</span><span>Location-led stock</span><span>Restocked & managed</span></div></div></section>
      <section className="section" id="about"><div className="container split"><div><p className="eyebrow dark">More than a vending machine</p><h2>A modern beauty and convenience experience.</h2></div><div className="introCopy"><p>Girlies Grab & Go places beautifully branded vending machines where customers already spend time. Each machine combines beauty and haircare essentials with selected snacks and refreshments.</p><p>Stock is shaped by customer surveys and live sales feedback, helping every location offer products that feel relevant rather than generic.</p></div></div></section>
      <section className="section soft" id="products"><div className="container"><div className="sectionHeading centred"><p className="eyebrow dark">What customers can grab</p><h2>Everyday essentials, curated for the location.</h2><p>Our core mix focuses on useful, convenient products that complement beauty-led environments.</p></div><div className="cardGrid">{products.map(([icon,title,text])=><article className="card" key={title}><span className="icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section"><div className="container showcaseGrid"><div className="machineFrame"><Image src="/images/hero-vending.png" width={1536} height={1024} alt="Proposed pink Girlies Grab and Go vending machine" /></div><div className="showcaseCopy"><p className="eyebrow dark">Designed to stand out</p><h2>Premium presentation that becomes part of the space.</h2><p>The pink, elegant and modern design is intended to suit beauty-led locations while creating a visible, shareable brand moment.</p><ul className="tickList"><li>Professionally presented machine</li><li>Cashless payment interface</li><li>Location-relevant product mix</li><li>QR-led path to wider online ranges</li></ul></div></div></section>
      <section className="section partnerSection" id="partners"><div className="container"><div className="sectionHeading centred light"><p className="eyebrow">For salons and beauty spaces</p><h2>Add convenience without adding work for your team.</h2><p>We manage the machine so your staff can stay focused on customers and appointments.</p></div><div className="benefitGrid">{benefits.map(([n,title,text])=><article key={title}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="partnerCta"><a className="button white" href="#contact">Discuss a partnership</a></div></div></section>
      <section className="section" id="journey"><div className="container"><div className="sectionHeading centred"><p className="eyebrow dark">The customer journey</p><h2>From discovery to repeat purchase.</h2></div><ol className="steps">{steps.map(([n,title,text])=><li key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></div></section>
      <section className="section locationStrip"><div className="container"><p className="eyebrow dark">Built for high-dwell locations</p><div className="locationList">{['Salons','Beauty spaces','Universities','Gyms','Wellness spaces','Events & pop-ups'].map(x=><span key={x}>{x}</span>)}</div></div></section>
      <section className="section contact" id="contact"><div className="container contactGrid"><div><p className="eyebrow dark">Let’s work together</p><h2>Could Girlies Grab & Go fit your location?</h2><p>Tell us about your business, customers and location. We’ll use the details to assess brand fit and placement potential.</p><div className="contactNote"><strong>Before publishing:</strong> replace the placeholder contact email in <code>components/EnquiryForm.js</code>.</div></div><EnquiryForm /></div></section>
    </main><Footer />
  </>;
}
