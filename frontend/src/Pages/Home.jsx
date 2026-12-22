import { FiExternalLink, FiGitPullRequest, FiMail, FiMessageCircle, FiPenTool } from 'react-icons/fi';
import { SiGithub, SiLinkedin } from 'react-icons/si';

const projects = [
  {
    name: 'InteraOne',
    icon: FiMessageCircle,
    description: 'An open-source customer support platform bringing website, WhatsApp, email, and Telegram conversations into one workflow. I work across its frontend, APIs, AI agent, workers, and embeddable widget.',
    tags: ['React', 'Node.js', 'AI agents', 'RAG'],
    links: [
      ['Live site', 'https://www.interaone.app/'],
      ['GitHub', 'https://github.com/InteraOne/InteraOne'],
    ],
  },
  {
    name: 'DrawBoard',
    icon: FiPenTool,
    description: 'A local-first whiteboard with an infinite canvas, drawing tools, nested boards, and PNG, SVG, and JSON exports. It also connects to AI clients through an MCP adapter.',
    tags: ['React', 'TypeScript', 'Konva', 'IndexedDB', 'MCP'],
    links: [['Open whiteboard', 'https://draw.abhishekkumbhar.dev']],
  },
];

const contributions = [
  { name: 'Apache Superset', detail: 'Fixed BigQuery project resolution so metadata requests use the project in the connection URI.', links: [['PR #41975', 'https://github.com/apache/superset/pull/41975']] },
  { name: 'Odysseus AI', detail: 'Added validation for API integrations and improved fallback behavior when an LLM stream is empty.', links: [['PR #5491', 'https://github.com/odysseus-dev/odysseus/pull/5491'], ['PR #3840', 'https://github.com/odysseus-dev/odysseus/pull/3840']] },
  { name: 'OpenWiki', detail: 'Co-authored multilingual documentation support with a language option and saved preferences.', links: [['PR #477', 'https://github.com/langchain-ai/openwiki/pull/477']] },
  { name: 'REA', detail: 'Added a GitHub Actions workflow for OpenSSF Scorecard security analysis and public results.', links: [['PR #4920', 'https://github.com/morluto/rea/pull/4920']] },
];

const skillGroups = [
  ['Languages', 'Python, JavaScript, TypeScript, Java, C, C++'],
  ['Web & APIs', 'React, Node.js, Express, FastAPI, REST APIs'],
  ['Data & cloud', 'PostgreSQL, MySQL, MongoDB, QdrantDB, AWS, Docker'],
  ['Applied AI', 'LLM integrations, LangChain, LangGraph, RAG, AI agents'],
];

function ExternalLink({ href, children }) {
  const Icon = href.includes('/pull/') ? FiGitPullRequest : href.includes('github.com') ? SiGithub : href.includes('linkedin.com') ? SiLinkedin : FiExternalLink;
  return <a className="icon-link" href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" />{children}</a>;
}

function Home() {
  return (
    <div className="site-shell" id="top">
      <main className="content">
        <section className="intro" aria-labelledby="intro-title">
          <h1 id="intro-title">Abhishek Kumbhar</h1>
          <p>Personal website & portfolio</p>
        </section>

        <section className="section about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About Me</h2>
          <div className="about-layout">
            <div className="about-copy">
              <p>I’m studying Artificial Intelligence and Data Science at PCET’s Nutan Maharashtra Institute of Engineering and Technology. I like building things end to end, from the interface to the API and the systems behind it.</p>
              <p>At InteraOne, I help turn product ideas into working customer support features. I also contribute fixes to open-source projects when I find a problem I can solve.</p>
              <p>Right now, I’m especially interested in backend engineering, distributed systems, and useful AI products. You can find me on <ExternalLink href="https://github.com/Abhiiishek44">GitHub</ExternalLink> and <ExternalLink href="https://www.linkedin.com/in/abhishekkumbhar4615">LinkedIn</ExternalLink>.</p>
            </div>
            <div className="portrait-frame"><img className="portrait" src="/me.jpeg" alt="Portrait of Abhishek Kumbhar" width="256" height="256" /></div>
          </div>
          <div className="timeline">
            <h3>Life so far</h3>
            <ul>
              <li><span>2023–25</span> Diploma in Computer Engineering, MM Polytechnic · 89.73%</li>
              <li><span>2025–28</span> B.E. in Artificial Intelligence & Data Science, NMIET Pune</li>
              <li><span>2025–now</span> Founding developer at <ExternalLink href="https://www.interaone.app/">InteraOne</ExternalLink></li>
            </ul>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Skills & Experience</h2>
          <p className="section-intro">A few tools and areas I use to take ideas from prototype to working product.</p>
          <div className="skill-list">{skillGroups.map(([label, skills]) => <div className="skill-item" key={label}><h3>{label}</h3><p>{skills}</p></div>)}</div>
          <div className="experience-note"><span className="note-date">July 2025 — Present</span><div><h3>Founding Developer · InteraOne</h3><p>Building an open-source customer support platform across AI behavior, backend APIs, CRM flows, background jobs, and customer-facing interfaces.</p></div></div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <p className="section-intro">Some things I’ve built and worked on.</p>
          <div className="project-list">{projects.map((project) => { const Icon = project.icon; return <article className="project" key={project.name}><h3><Icon className="project-icon" aria-hidden="true" />{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="text-links">{project.links.map(([label, href]) => <ExternalLink key={label} href={href}>{label}</ExternalLink>)}</div></article>; })}</div>
        </section>

        <section className="section" id="open-source" aria-labelledby="opensource-title">
          <h2 id="opensource-title">Open source</h2>
          <p className="section-intro">Five merged pull requests across four projects.</p>
          <div className="contribution-list">{contributions.map((item) => <article className="contribution" key={item.name}><div><h3>{item.name}</h3><p>{item.detail}</p></div><div className="text-links">{item.links.map(([label, href]) => <ExternalLink key={label} href={href}>{label}</ExternalLink>)}</div></article>)}</div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Get in touch</h2>
          <p>Have a project, an opportunity, or something interesting to talk about? Send me a note.</p>
          <a className="email icon-link" href="mailto:abhishekkumbhar2004@gmail.com"><FiMail aria-hidden="true" />abhishekkumbhar2004@gmail.com</a>
          <div className="text-links"><ExternalLink href="https://github.com/Abhiiishek44">GitHub</ExternalLink><ExternalLink href="https://www.linkedin.com/in/abhishekkumbhar4615">LinkedIn</ExternalLink></div>
        </section>
      </main>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Abhishek Kumbhar</span><a href="/Abhishek-Kumbhar-Resume.pdf" download>Download résumé</a><a href="#top">Back to top</a></footer>
    </div>
  );
}

export default Home;
