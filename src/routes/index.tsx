import { createFileRoute } from "@tanstack/react-router";
import pageCss from "../portfolio.css?url";

const title = "Larence Arroz | WordPress and WooCommerce developer";
const description =
  "WordPress and WooCommerce developer in Iloilo, Philippines. 4+ years working with clients in the UK, Canada, Australia and the Philippines.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "stylesheet", href: pageCss }],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <div className="bar"><nav className="wrap">
        <a className="brand" href="#top"><img src="/logo.png" alt="" width={48} height={48} />Larence Arroz</a>
        <a href="#work">Work</a>
        <a href="#reviews">Reviews</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav></div>

      <header className="wrap">
        <h1>WordPress sites and online stores, built and kept running.</h1>
        <p>
          I’m Larence, a web developer in Iloilo, Philippines. For over 4 years
          I’ve built websites, WooCommerce stores and custom plugins for clients
          in the UK, Canada, Australia and the Philippines.
        </p>
        <a className="btn" href="mailto:larencearroz@gmail.com">
          Email me about your site
        </a>
        <a href="#work">See my work</a>
      </header>

      <main className="wrap">
        <section>
          <h2>Problems I’ve solved</h2>
          <div className="grid wins">
            <div>
              <h3>A site with no sales since launch</h3>
              <p>
                It wasn’t working properly. I fixed and optimised it, and it
                started selling.
              </p>
            </div>
            <div>
              <h3>A costly flipbook subscription</h3>
              <p>
                I replaced a monthly PDF flipbook hosting fee with a one-time
                payment option.
              </p>
            </div>
            <div>
              <h3>Booking and scheduling</h3>
              <p>
                I’ve built custom appointment plugins in PHP and JavaScript,
                including a caregiver scheduling system (details under NDA).
              </p>
            </div>
          </div>
        </section>

        <section id="work">
          <h2>Client websites</h2>
          <h3 className="sub">Built or rebuilt</h3>
          <div className="grid">
            <a className="site" href="https://evolve-studio.co.uk/">
              <img
                src="/images/evolve-screenshot.jpg"
                alt="evolve homepage"
                loading="lazy"
              />
              <div>
                <h3>Evolve Studio</h3>
                <p>
                  Podcast studio and marketing agency. I handled all technical
                  work, including booking management.
                </p>
                <span>evolve-studio.co.uk</span>
              </div>
            </a>
            <a className="site" href="https://birdiebreaks.com/">
              <img
                src="/images/birdie-breaks-screenshot.jpg"
                alt="birdie breaks homepage"
                loading="lazy"
              />
              <div>
                <h3>Birdie Breaks</h3>
                <p>
                  Template customisation, content, features and HTML order
                  emails. Built with Evolve Studio.
                </p>
                <span>birdiebreaks.com</span>
              </div>
            </a>
            <a className="site" href="https://igniteservice.co.uk/">
              <img
                src="/images/ignite-screenshot.jpg"
                alt="ignite homepage"
                loading="lazy"
              />
              <div>
                <h3>Ignite Service</h3>
                <p>
                  Content and functionality on WordPress. Built with Evolve
                  Studio.
                </p>
                <span>igniteservice.co.uk</span>
              </div>
            </a>
            <a className="site" href="https://premierserviceltd.co.uk/">
              <img
                src="/images/premier-screenshot.jpg"
                alt="premier homepage"
                loading="lazy"
              />
              <div>
                <h3>Premier Service Ltd</h3>
                <p>
                  Content and functionality on WordPress. Built with Evolve
                  Studio.
                </p>
                <span>premierserviceltd.co.uk</span>
              </div>
            </a>
            <a className="site" href="https://www.mmslimited.co.uk/">
              <img
                src="/images/mms-screenshot.jpg"
                alt="mms homepage"
                loading="lazy"
              />
              <div>
                <h3>MMS Limited</h3>
                <p>Layout and content overhaul on Squarespace.</p>
                <span>mmslimited.co.uk</span>
              </div>
            </a>
          </div>
          <h3 className="sub">Online stores I maintain</h3>
          <p style={{ marginBottom: "1rem" }}>
            I handle updates, security and content changes for these.
          </p>
          <div className="grid">
            <a className="site" href="https://evbays.co.uk/">
              <img
                src="/images/evbays-screenshot.jpg"
                alt="EV Bays homepage"
                loading="lazy"
              />
              <div>
                <h3>EV Bays</h3>
                <span>evbays.co.uk</span>
              </div>
            </a>
            <a className="site" href="https://fun-play.co.uk/">
              <img
                src="/images/fun-play-screenshot.jpg"
                alt="Fun Play homepage"
                loading="lazy"
              />
              <div>
                <h3>Fun Play</h3>
                <span>fun-play.co.uk</span>
              </div>
            </a>
            <a className="site" href="https://sopm.co.uk/">
              <img
                src="/images/sopm-screenshot.jpg"
                alt="SOPM homepage"
                loading="lazy"
              />
              <div>
                <h3>SOPM</h3>
                <span>sopm.co.uk</span>
              </div>
            </a>
          </div>
          <h3 className="sub">Earlier work</h3>
          <p>These sites may have changed since I worked on them.</p>
          <ul>
            <li>chocdfull.com.au: WordPress site for a chocolate startup</li>
            <li>AIS Elevate AU: product data import and WooCommerce setup</li>
            <li>Premium Clean NZ: SEO and maintenance</li>
            <li>Effly: SEO, updates and maintenance</li>
            <li>bespokewebdesign.ca: HTML/CSS updates and SEO blog setup</li>
            <li>MPC: major website updates</li>
            <li>KMS: full site setup in HTML, CSS and JavaScript</li>
          </ul>
        </section>

        <section id="reviews">
          <h2>What clients say</h2>
          <div className="grid">
            <blockquote>
              <p>
                “I've had the pleasure of working with Larence on several
                website projects over the past year and wouldn't hesitate to
                recommend him. Larence is a highly capable web developer who
                consistently delivers excellent work. His communication is
                outstanding, keeping you updated throughout every project and
                proactively identifying potential issues with practical
                solutions before they become problems. He's professional,
                reliable and always delivers what he says he will. More
                importantly, he takes the time to understand the objectives
                behind the brief rather than simply building what's been asked.
                Larence is an absolute pleasure to work with and I'd happily
                recommend him to anyone looking for a talented, dependable web
                developer. I'd also work with him again without hesitation.”
              </p>
              <cite>Jess, Evolve Studio</cite>
            </blockquote>
            <blockquote>
              <p>
                “I highly recommend Larence as an expert web developer. He's
                worked with me on multiple projects for my web agency and
                continues to deliver quality results. He's reliable,
                communicates well, and consistently meets deadlines. Larence is
                skilled in HTML, CSS, JavaScript, responsive design, and version
                control with Git. I trust him completely with client work and
                look forward to working with him long-term.”
              </p>
              <cite>Charles, web agency client</cite>
            </blockquote>
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <details open>
            <summary>Freelance developer, October 2024 to now</summary>
            <ul>
              <li>Sole developer for a marketing agency for a year</li>
              <li>Custom caregiver appointment system in WordPress and PHP</li>
              <li>Building and maintaining client websites</li>
            </ul>
          </details>
          <details>
            <summary>
              Web developer and project manager, Project Zealous, July 2023 to
              October 2024
            </summary>
            <ul>
              <li>
                Landing pages, WooCommerce templates and grouped checkouts by
                brand
              </li>
              <li>
                Site migrations, Cloudflare, SMTP, analytics, speed and security
              </li>
              <li>
                Planning, task delegation and communication with UK clients
              </li>
            </ul>
          </details>
          <details>
            <summary>
              Marketing assistant, Hustle Partner, January to June 2023
            </summary>
            <ul>
              <li>Landing pages, logos and campaign graphics</li>
              <li>
                CRM integrations, email campaigns, SEO reports and conversion
                tests
              </li>
            </ul>
          </details>
          <details>
            <summary>
              Web developer, Virtuosomaster, March 2022 to January 2023
            </summary>
            <ul>
              <li>
                Landing pages, migrations, plugin changes and performance fixes
              </li>
              <li>Managed a team of developers</li>
            </ul>
          </details>
          <details>
            <summary>
              BS Computer Engineering, Western Institute of Technology, 2015 to
              2021
            </summary>
            <ul>
              <li>Dean’s Lister and student government member</li>
            </ul>
          </details>
        </section>

        <section>
          <h2>Tools I use</h2>
          <dl>
            <dt>Code</dt>
            <dd>HTML, CSS, JavaScript, PHP, MySQL, React, Ionic, Git</dd>
            <dt>Sites and stores</dt>
            <dd>
              WordPress, WooCommerce, Elementor, Squarespace, custom plugins and
              themes
            </dd>
            <dt>SEO and tracking</dt>
            <dd>
              On-page and technical SEO, AIOSEO, Search Console, Google
              Analytics, Microsoft Clarity
            </dd>
            <dt>Hosting and integrations</dt>
            <dd>
              cPanel, phpMyAdmin, Cloudflare, DNS, migrations, SMTP, Zapier,
              Amelia
            </dd>
          </dl>
        </section>
      </main>

      <footer className="wrap" id="contact">
        <h2>Need a site built or fixed?</h2>
        <p>Tell me what it should do and what’s going wrong now.</p>
        <p style={{ marginBlock: "1.5rem" }}>
          <a className="btn" href="mailto:larencearroz@gmail.com">
            larencearroz@gmail.com
          </a>
          <a href="tel:+639158189236">+63 915 818 9236</a>
        </p>
        <p>
          <a href="https://github.com/Larss30">GitHub</a>
        </p>
      </footer>
    </>
  );
}
