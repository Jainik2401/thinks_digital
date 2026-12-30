import ContactForm from "@/components/ContactForm";
import Effects from "@/components/Effects";
import Journey from "@/components/Journey";
import Nav from "@/components/Nav";
import LineArt from "@/components/LineArt";
import Intro from "@/components/Intro";
import Fx from "@/components/Fx";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Intro />
      <Nav />
      {/* shared gradient for every line drawing */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <linearGradient id="ink" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2f8cff" />
          <stop offset=".5" stopColor="#ff4f8b" />
          <stop offset="1" stopColor="#ff8a1f" />
        </linearGradient>
      </svg>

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
              <img className="fallback" src="/logo.png" alt="" />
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

        <section className="section" id="world">
          <span className="blob b1" aria-hidden="true"></span>
          <div className="wrap world">
            <div className="reveal">
              <p className="eyebrow">Your digital world</p>
              <h2>One island. <span className="grad">Every channel.</span></h2>
              <p className="lead">Website, search, social, ads and email work best when they are planned as one place your customers love to visit.</p>
              <p className="hint">↔ Drag the island to spin it</p>
            </div>
            <canvas className="island" role="img" aria-label="3D floating island with buildings, trees, a billboard, a car, a rocket and clouds"></canvas>
          </div>
        </section>

        <section className="section" id="services">
          <canvas className="net" aria-hidden="true"></canvas>
          <LineArt name="megaphone" className="doodle left" />
          <LineArt name="chart" className="doodle right" />
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">What we do</p>
              <h2>Everything your brand needs to grow online</h2>
              <svg className="squiggle draw" viewBox="0 0 300 20" aria-hidden="true">
                <path pathLength="1" d="M4 12C40 2 62 18 98 10s60-10 96 0 60 8 102-6" />
              </svg>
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

        <section className="section tint" id="funnel">
          <span className="blob b2" aria-hidden="true"></span>
          <div className="wrap world flip">
            <canvas className="funnel" role="img" aria-label="3D marketing funnel with visitors spiralling down and coins coming out"></canvas>
            <div>
              <header className="head left reveal">
                <p className="eyebrow">The growth funnel</p>
                <h2>From stranger to <span className="grad">customer</span></h2>
              </header>
              <ul className="stages">
                <li className="reveal"><h3>Awareness</h3><p>Social, content and ads introduce your brand to the right people.</p></li>
                <li className="reveal"><h3>Interest</h3><p>Search pages, email and your website answer their questions.</p></li>
                <li className="reveal"><h3>Action</h3><p>Clear offers and landing pages make the next step easy.</p></li>
              </ul>
            </div>
          </div>
        </section>

        <div className="bigwords" aria-hidden="true">
          <div className="track"><span>Imagine</span><span>Create</span><span>Launch</span><span>Grow</span><span>Imagine</span><span>Create</span><span>Launch</span><span>Grow</span><span>Imagine</span><span>Create</span><span>Launch</span><span>Grow</span><span>Imagine</span><span>Create</span><span>Launch</span><span>Grow</span></div>
        </div>

        <section className="section" id="process">
          <LineArt name="plane" className="doodle left" />
          <LineArt name="bulb" className="doodle right" />
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">How we work</p>
              <h2>From first idea to <span className="grad">lift-off</span></h2>
              <svg className="squiggle draw" viewBox="0 0 300 20" aria-hidden="true">
                <path pathLength="1" d="M4 12C40 2 62 18 98 10s60-10 96 0 60 8 102-6" />
              </svg>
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
              <svg className="squiggle draw" viewBox="0 0 300 20" aria-hidden="true">
                <path pathLength="1" d="M4 12C40 2 62 18 98 10s60-10 96 0 60 8 102-6" />
              </svg>
            </header>
            <div className="why">
              <div className="reveal"><LineArt name="chart" /><h3>Plain-language reports</h3><p>See what was spent, what it brought in and what happens next.</p></div>
              <div className="reveal"><LineArt name="megaphone" /><h3>One team, one plan</h3><p>Strategy, design and ads work together, so your message stays consistent.</p></div>
              <div className="reveal"><LineArt name="bulb" /><h3>Your accounts stay yours</h3><p>You keep ownership of your ad accounts, pages and data.</p></div>
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <span className="blob b3" aria-hidden="true"></span>
          <div className="wrap">
            <header className="head reveal">
              <p className="eyebrow">What we aim for</p>
              <h2>Attract, deliver, <span className="grad">celebrate</span></h2>
            </header>
            <div className="trio">
              <figure className="reveal" data-tilt><canvas className="art" data-art="magnet" aria-hidden="true"></canvas><figcaption><h3>Attract</h3><p>Pull the right audience towards you.</p></figcaption></figure>
              <figure className="reveal" data-tilt><canvas className="art" data-art="plane" aria-hidden="true"></canvas><figcaption><h3>Deliver</h3><p>Send the right message at the right time.</p></figcaption></figure>
              <figure className="reveal" data-tilt><canvas className="art" data-art="trophy" aria-hidden="true"></canvas><figcaption><h3>Celebrate</h3><p>Mark the goals you set and reach.</p></figcaption></figure>
            </div>
          </div>
        </section>

        <section className="horizon" aria-label="Growth">
          <canvas className="terrain" aria-hidden="true"></canvas>
          <h2 className="reveal">Small ideas. <span className="grad">Big horizons.</span></h2>
        </section>

        <section className="section" id="faq">
          <canvas className="net" aria-hidden="true"></canvas>
          <LineArt name="plane" className="doodle right" />
          <div className="wrap narrow">
            <header className="head reveal">
              <p className="eyebrow">FAQ</p>
              <h2>Common questions</h2>
              <svg className="squiggle draw" viewBox="0 0 300 20" aria-hidden="true">
                <path pathLength="1" d="M4 12C40 2 62 18 98 10s60-10 96 0 60 8 102-6" />
              </svg>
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
          <span><img src="/logo.png" alt="Thinks Digital" /></span>
          <nav><a href="#services">Services</a><a href="#process">Process</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
          <p>&copy; {new Date().getFullYear()} Thinks Digital. All rights reserved.</p>
        </div>
      </footer>

      <Effects />
      <Fx />
    </>
  );
}
