import ContactForm from "@/components/ContactForm";
import Effects from "@/components/Effects";
import Journey from "@/components/Journey";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />

      <main id="main">
        <section className="hero" id="home">
          <canvas id="heroLines" className="lines" aria-hidden="true"></canvas>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Digital marketing agency</p>
              <h1><span>Bright ideas</span> <span className="hollow">that get your</span> <span>brand <em>noticed.</em></span></h1>
              <p className="lead">We plan, design and run campaigns that bring the right people to your business, then turn their clicks into customers.</p>
              <div className="actions">
                <a href="#contact" className="btn">Start your project</a>
                <a href="#services" className="btn btn-ghost">See our services</a>
              </div>
              <ul className="ticks">
                <li>Strategy first</li>
                <li>Clear monthly reports</li>
                <li>Creative in-house</li>
              </ul>
            </div>
            <div className="hero-art">
              <canvas id="hero3d" role="img" aria-label="3D illustration of a chat mascot linked by beams of light to a bulb, growth chart, target and megaphone inside a wireframe globe"></canvas>
              <img className="fallback" src="/logo-light.png" alt="" />
            </div>
          </div>
        </section>

        <div className="ribbons" aria-hidden="true">
          <div className="marquee one">
            <div className="track"><span>SEO</span><span>Social Media</span><span>Google Ads</span><span>Content</span><span>Email</span><span>Branding</span><span>Web Design</span><span>Analytics</span><span>SEO</span><span>Social Media</span><span>Google Ads</span><span>Content</span><span>Email</span><span>Branding</span><span>Web Design</span><span>Analytics</span></div>
          </div>
          <div className="marquee two">
            <div className="track back"><span>SEO</span><span>Social Media</span><span>Google Ads</span><span>Content</span><span>Email</span><span>Branding</span><span>Web Design</span><span>Analytics</span><span>SEO</span><span>Social Media</span><span>Google Ads</span><span>Content</span><span>Email</span><span>Branding</span><span>Web Design</span><span>Analytics</span></div>
          </div>
        </div>

        <section className="section" id="services">
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">What we do</p>
              <h2>Everything your brand needs to grow online</h2>
            </header>
            <div className="cards">
              <article className="card reveal" data-tilt><canvas className="art" data-art="seo" aria-hidden="true"></canvas>
                <h3>Search Engine Optimisation</h3>
                <p>Technical fixes, keyword research and useful pages so customers find you on Google.</p></article>
              <article className="card reveal" data-tilt><canvas className="art" data-art="social" aria-hidden="true"></canvas>
                <h3>Social Media Marketing</h3>
                <p>Content calendars, reels and community replies that keep your brand in the conversation.</p></article>
              <article className="card reveal" data-tilt><canvas className="art" data-art="ads" aria-hidden="true"></canvas>
                <h3>Paid Advertising</h3>
                <p>Google and Meta campaigns with tight targeting, tested creatives and tracked spend.</p></article>
              <article className="card reveal" data-tilt><canvas className="art" data-art="content" aria-hidden="true"></canvas>
                <h3>Content &amp; Branding</h3>
                <p>Copy, graphics and video with one recognisable voice across every channel.</p></article>
              <article className="card reveal" data-tilt><canvas className="art" data-art="email" aria-hidden="true"></canvas>
                <h3>Email Marketing</h3>
                <p>Welcome flows, offers and newsletters that bring past visitors back.</p></article>
              <article className="card reveal" data-tilt><canvas className="art" data-art="web" aria-hidden="true"></canvas>
                <h3>Website Design</h3>
                <p>Fast, mobile-friendly sites and landing pages built to turn visits into enquiries.</p></article>
            </div>
          </div>
        </section>

        <section className="section" id="process">
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">How we work</p>
              <h2>From first idea to <span className="grad">lift-off</span></h2>
            </header>
            <canvas className="art rocket" data-art="rocket" role="img" aria-label="3D rocket circled by rings of light"></canvas>
            <Journey />
          </div>
        </section>

        <section className="section" id="why">
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">Why Thinks Digital</p>
              <h2>Marketing you can actually follow</h2>
            </header>
            <div className="why">
              <div className="reveal"><b>01</b><h3>Plain-language reports</h3><p>See what was spent, what it brought in and what happens next.</p></div>
              <div className="reveal"><b>02</b><h3>One team, one plan</h3><p>Strategy, design and ads work together, so your message stays consistent.</p></div>
              <div className="reveal"><b>03</b><h3>Your accounts stay yours</h3><p>You keep ownership of your ad accounts, pages and data.</p></div>
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap narrow">
            <header className="head reveal">
              <p className="eyebrow">FAQ</p>
              <h2>Common questions</h2>
            </header>
            <details className="reveal"><summary>How soon will I see results?</summary><p>Paid ads can bring traffic within days. SEO and content usually take a few months to build up.</p></details>
            <details className="reveal"><summary>What budget do I need?</summary><p>It depends on your market and goals. We suggest a starting budget after the discovery call.</p></details>
            <details className="reveal"><summary>Can I pick just one service?</summary><p>Yes. Start with one channel and add others when you are ready.</p></details>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap">
            <div className="contact reveal">
              <canvas className="flow lines" aria-hidden="true"></canvas>
              <div>
                <p className="eyebrow">Let's talk</p>
                <h2>Have an idea? Let's make it shine.</h2>
                <p>Tell us about your business and what you want to achieve.</p>
                <canvas className="art mascot" data-art="mascot" aria-hidden="true"></canvas>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span><img src="/logo-light.png" alt="Thinks Digital" /></span>
          <nav><a href="#services">Services</a><a href="#process">Process</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
          <p>&copy; {new Date().getFullYear()} Thinks Digital. All rights reserved.</p>
        </div>
      </footer>

      <Effects />
    </>
  );
}
