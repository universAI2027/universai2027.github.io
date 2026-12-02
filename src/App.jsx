import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, Chip, Collapse, Container, Drawer, IconButton, Menu, MenuItem, Stack } from '@mui/material';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import MenuRounded from '@mui/icons-material/MenuRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import KeyboardArrowUpRounded from '@mui/icons-material/KeyboardArrowUpRounded';
import { conference, navigation, pages, themes, communityGroups } from './content';
import OrbitGraphic from './OrbitGraphic';
import VenueDetails from './VenueDetails';
import CreteDetails from './CreteDetails';

const href = (path) => `#${path}`;
const sectionHref = (id) => id === 'home' ? '#/' : `#/?section=${id}`;
const primaryItems = [...navigation.filter(item => item.path !== '/registration'), navigation.find(item => item.path === '/registration')];
const sectionId = (item) => item.path === '/' ? 'home' : item.path.slice(1);
const getLocation = () => {
  const [rawPath, query] = window.location.hash.slice(1).split('?');
  const requested = new URLSearchParams(query).get('section');
  return { path: rawPath?.replace(/\/$/, '') || '/', section: primaryItems.some(item => sectionId(item) === requested) ? requested : 'home' };
};

function ConferenceName() {
  return conference.name.endsWith('AI')
    ? <>{conference.name.slice(0, -2)}<span className="brand-ai">AI</span></>
    : conference.name;
}

function Brand({ image = false }) {
  return <a className="brand" href="#/" aria-label={`${conference.name} ${conference.year} home`}>
    {image ? <img className="brand-image" src={`${import.meta.env.BASE_URL}logo.png`} alt={`${conference.name} ${conference.year}`} width="1672" height="941" /> : <>
      <span className="brand-mark" aria-hidden="true">✳</span>
      <span><ConferenceName /><span className="brand-year">{conference.year}</span></span>
    </>}
  </a>;
}

function NavItem({ item, path, activeSection }) {
  const [anchor, setAnchor] = useState(null);
  const active = path === '/' ? activeSection === sectionId(item) : path.startsWith(item.path) && item.path !== '/';
  return <div className={`nav-item ${active ? 'active' : ''} ${item.path === '/registration' ? 'nav-registration' : ''}`}>
    <a href={sectionHref(sectionId(item))} aria-current={active ? (path === '/' ? 'location' : 'page') : undefined}>{item.label}</a>
    {item.children && <>
      <IconButton size="small" aria-label={`Open ${item.label} menu`} aria-expanded={Boolean(anchor)} aria-controls={anchor ? `menu-${item.path.slice(1)}` : undefined} aria-haspopup="menu" onClick={(event) => setAnchor(event.currentTarget)}>
        <KeyboardArrowDownRounded fontSize="small" />
      </IconButton>
      <Menu id={`menu-${item.path.slice(1)}`} anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)} transitionDuration={180} slotProps={{ paper: { className: 'conference-menu' } }}>
        {item.children.map((child) => <MenuItem key={child.path} component="a" href={href(child.path)} selected={path === child.path} aria-current={path === child.path ? 'page' : undefined} onClick={() => setAnchor(null)}>{child.label}</MenuItem>)}
      </Menu>
    </>}
  </div>;
}

function Header({ path, activeSection, scrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  useEffect(() => { setMobileOpen(false); }, [path]);
  return <>
    <header className={`site-header ${path === '/' ? 'header-home' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <Container maxWidth="lg" className="header-inner">
        <Brand image />
        <nav className="desktop-nav" aria-label="Main navigation">{primaryItems.map((item) => <NavItem key={item.path} item={item} path={path} activeSection={activeSection} />)}</nav>
        <IconButton className="mobile-toggle" aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls={mobileOpen ? 'mobile-navigation' : undefined} onClick={() => setMobileOpen(true)}><MenuRounded /></IconButton>
      </Container>
    </header>
    <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)} transitionDuration={220}>
      <Box id="mobile-navigation" className="mobile-panel" component="nav" aria-label="Mobile navigation">
        <div className="mobile-heading"><span onClick={() => setMobileOpen(false)}><Brand image /></span><IconButton aria-label="Close navigation" onClick={() => setMobileOpen(false)}><CloseRounded /></IconButton></div>
        {primaryItems.map((item) => {
          const active = path === '/' ? activeSection === sectionId(item) : path === item.path;
          const expanded = expandedGroup === item.path;
          return <div className={`mobile-group ${item.path === '/registration' ? 'mobile-registration' : ''}`} key={item.path}>
            <div className="mobile-row"><a href={sectionHref(sectionId(item))} aria-current={active ? 'location' : undefined} onClick={() => setMobileOpen(false)}>{item.label}</a>
              {item.children && <IconButton aria-label={`Expand ${item.label}`} aria-expanded={expanded} aria-controls={`mobile-${sectionId(item)}`} onClick={() => setExpandedGroup(expanded ? null : item.path)}><KeyboardArrowDownRounded className={expanded ? 'expanded-chevron' : ''} /></IconButton>}
            </div>
            {item.children && <Collapse in={expanded} id={`mobile-${sectionId(item)}`}>
              {item.children.map((child) => <a className="mobile-child" key={child.path} href={href(child.path)} aria-current={path === child.path ? 'page' : undefined} onClick={() => setMobileOpen(false)}>{child.label}</a>)}
            </Collapse>}
          </div>;
        })}
      </Box>
    </Drawer>
  </>;
}

function DatesPanel() {
  return <aside className="dates-panel" aria-labelledby="dates-heading">
    <div className="panel-heading"><CalendarTodayOutlined fontSize="small" /><h2 id="dates-heading">Important dates</h2></div>
    {[['Abstract submission', 'February 1 2027'], ['Notification of acceptance', 'March 15 2027'], ['Early registration deadline', 'April 15 2027']].map(([label, value]) => <div className="date-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}
    <a className="text-link" href={sectionHref('circulars')}>Follow the announcements <ArrowForwardRounded fontSize="small" /></a>
  </aside>;
}

function Home() {
  return <>
    <section className="hero" id="home" tabIndex={-1}>
      <Container maxWidth="lg" className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="small-line" /> A CONVERSATION ACROSS DISCIPLINES</p>
          <h1><ConferenceName /> <em>{conference.year}</em></h1>
          <h2>Exploring the universe.<br />Reimagining discovery.</h2>
          <p className="hero-description">Where astrophysics meets computer science.<br className="desktop-break" /> Bringing observations, theory, and learning together.</p>
          <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap" className="hero-actions">
            <Button variant="contained" color="secondary" size="large" href={sectionHref('abstract-submission')} endIcon={<ArrowForwardRounded />}>Explore the scientific scope</Button>
            <Button variant="outlined" size="large" href={sectionHref('program')} className="light-button">View program</Button>
          </Stack>
        </div>
        <OrbitGraphic />
      </Container>
      <div className="hero-meta"><Container maxWidth="lg"><span><CalendarTodayOutlined />{conference.dates}</span><span><PlaceOutlined />{conference.location}</span><span className="meta-topic"></span></Container></div>
    </section>
    <section className="welcome-section">
      <Container maxWidth="lg" className="welcome-inner">
        <div className="welcome-copy"><p className="eyebrow">WELCOME TO UNIVERSAI</p><h2>Scientific Rationale<br /></h2>
          <p>Since the beginning of computer science there has not been any other discipline more closely related to astrophysics and cosmology. Astrophysics has recently entered a new big-data multimessenger era. We are constantly acquiring more and more new astrophysics knowledge, but we are still using obsolete ways of processing and representing it. In the next few years the field of astrophysics will see a revolution across multiple messengers, which will only make things worse. Upcoming experiments will generate an immense amount of data that will likely remain largely unused if we do not find new and creative ways to handle, structure and represent them.</p>
         <a className="text-link" href={sectionHref('abstract-submission')}>Abstract submission <ArrowForwardRounded fontSize="small" /></a>
        </div>
        <DatesPanel />
      </Container>
    </section>
    <section className="themes-section" aria-labelledby="themes-heading">
      <Container maxWidth="lg">
       <div className="theme-grid">{themes.map((theme, i) => <article className="theme-card" key={theme.title}><div className="theme-top"><span className="theme-number">0{i + 1}</span><span>{theme.tag}</span></div><h3>{theme.title}</h3><p>{theme.text}</p></article>)}</div>
      </Container>
    </section>
    <section className="community-section">
      <Container maxWidth="lg">
        <div><p className="eyebrow">THE PEOPLE BEHIND THE SCIENCE</p><h2>A meeting of minds.</h2><p></p></div>
        <div className="community-details">{communityGroups.map(({ title, members, note }) => <div key={title}>
          <h3>{title}</h3>
          {members.length ? <ul className="community-members">{members.map(member => {
            const { name, affiliation } = typeof member === 'string' ? { name: member } : member;
            return <li key={name}>
              <strong className="community-member-name">{name}</strong>
              {affiliation && <small className="community-member-affiliation">{affiliation}</small>}
            </li>;
          })}</ul> : <span>To be announced</span>}
          {note && <span>{note}</span>}
        </div>)}</div>
      </Container>
    </section>
    <section className="announcement"><Container maxWidth="lg"><div><p className="eyebrow">STAY IN THE LOOP</p><h2>The next chapter is taking shape.</h2><p>Conference announcements and participation details will appear in our circulars.</p></div><Button variant="outlined" href={sectionHref('circulars')} endIcon={<ArrowForwardRounded />}>Conference circulars</Button></Container></section>
    {primaryItems.filter(item => item.path !== '/').map(item => <HomeConferenceSection key={item.path} item={item} />)}
  </>;
}

function HomeConferenceSection({ item }) {
  const page = pages[item.path];
  const id = sectionId(item);
  return <section id={id} className={`conference-section section-${id}`} tabIndex={-1} aria-labelledby={`${id}-heading`}>
    <Container maxWidth="lg">
      <div className="conference-section-heading"><p className="eyebrow">{page.eyebrow}</p><h2 id={`${id}-heading`}>{page.title}</h2><p>{page.intro}</p></div>
      <Alert severity="info" className="status-alert">{page.notice}</Alert>
      <div className="conference-section-grid">{page.sections.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      {item.children && <div className="section-page-links">{item.children.map(child => <a key={child.path} href={href(child.path)}>{child.label}<ArrowOutwardRounded fontSize="small" /></a>)}</div>}
      {item.path === '/program' && <Button variant="outlined" href="#/practical-information/talks-and-posters" endIcon={<ArrowForwardRounded />}>Information for presenters</Button>}
    </Container>
  </section>;
}

function ContentPage({ path, page }) {
  const group = navigation.find((item) => item.children && path.startsWith(item.path));
  return <>
    <section className="page-hero"><Container maxWidth="lg"><a className="breadcrumb" href="#/">Home</a><span className="breadcrumb-separator">/</span><span className="breadcrumb">{group?.label || page.title}</span><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p>{page.intro}</p></Container></section>
    <Container maxWidth="lg" className="page-layout">
      <div className="page-content">
        {page.notice && <Alert severity="info" className="status-alert">{page.notice}</Alert>}
        {path === '/practical-information/venue' && <VenueDetails />}
        {path === '/practical-information/information-about-crete' && <CreteDetails />}
        {page.sections.map(([title, text]) => <section className="content-section" key={title}><h2>{title}</h2><p>{Array.isArray(text) ? text.map((part, index) => typeof part === 'string' ? part : <a key={index} href={part.url} target="_blank" rel="noopener noreferrer">{part.label}</a>) : text}</p></section>)}
        {group?.path === path && <div className="directory-list">{group.children.map((item, i) => <a key={item.path} href={href(item.path)}><span className="directory-number">0{i + 1}</span><span>{item.label}{path === '/circulars' && <small>In preparation</small>}</span><ArrowOutwardRounded /></a>)}</div>}
        {path === '/program' && <Button variant="outlined" href="#/practical-information/talks-and-posters" endIcon={<ArrowForwardRounded />}>Information for presenters</Button>}
      </div>
      <aside className="page-sidebar"><p className="eyebrow">{group ? 'IN THIS SECTION' : 'PLAN YOUR PARTICIPATION'}</p>
        {(group ? [{ label: `${group.label} overview`, path: group.path }, ...group.children] : navigation.filter((item) => ['/registration', '/abstract-submission', '/program', '/practical-information'].includes(item.path))).map((item) => <a key={item.path} className={path === item.path ? 'selected' : ''} aria-current={path === item.path ? 'page' : undefined} href={href(item.path)}>{item.label}<ArrowForwardRounded fontSize="small" /></a>)}
        <div className="sidebar-note"><CalendarTodayOutlined /><h3>{conference.name} {conference.year}</h3><p>{conference.dates}<br />{conference.location}</p></div>
      </aside>
    </Container>
  </>;
}

export default function App() {
  const [{ path, section }, setLocation] = useState(getLocation);
  const [scrolled, setScrolled] = useState(window.scrollY > 30);
  const [activeSection, setActiveSection] = useState('home');
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  useEffect(() => {
    const update = () => setLocation(getLocation());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const scrollToSection = useCallback((id, smooth = true) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = window.innerWidth <= 900 ? 84 : 82;
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
    target.focus({ preventScroll: true });
    window.scrollTo({ top, behavior: smooth && !reducedMotion ? 'smooth' : 'instant' });
  }, []);
  useEffect(() => {
    document.title = `${pages[path]?.title || (path === '/' ? 'UniversAI 2.0' : 'Page not found')}`;
    const initial = firstRender.current;
    let cancelled = false;
    // Wait for local fonts before measuring a deep section's position.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      firstRender.current = false;
      if (path === '/') scrollToSection(section, !initial);
      else { mainRef.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); }
    });
    return () => { cancelled = true; };
  }, [path, section, scrollToSection]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 30);
      if (path !== '/') return;
      let current = 'home';
      for (const item of primaryItems) {
        const element = document.getElementById(sectionId(item));
        if (element && element.getBoundingClientRect().top <= 160) current = sectionId(item);
      }
      // The final section may be too short to reach the header before scroll ends.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sectionId(primaryItems.at(-1));
      setActiveSection(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame); };
  }, [path]);
  const handleSectionLink = (event) => {
    const link = event.target.closest('a');
    const target = link?.getAttribute('href');
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link?.target === '_blank') return;
    if (target !== '#/' && !target?.startsWith('#/?section=')) return;
    if (target === window.location.hash || (target === '#/' && !window.location.hash)) {
      event.preventDefault();
      scrollToSection(target === '#/' ? 'home' : new URLSearchParams(target.split('?')[1]).get('section'));
    }
  };
  return <div className={`app-shell ${path === '/' ? 'home-layout' : 'inner-layout'}`} onClick={handleSectionLink}>
    <a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); mainRef.current?.focus(); }}>Skip to content</a>
    <Header path={path} activeSection={activeSection} scrolled={scrolled} />
    <main id="main-content" tabIndex={-1} ref={mainRef}>
      {path === '/' ? <Home /> : pages[path] ? <ContentPage path={path} page={pages[path]} /> : <Container className="not-found"><p className="eyebrow">404</p><h1>Page not found</h1><p>That page is not part of the conference website.</p><Button variant="contained" href="#/">Return home</Button></Container>}
    </main>
    <IconButton className={`back-to-top ${scrolled ? 'is-visible' : ''}`} aria-label="Back to top" tabIndex={scrolled ? 0 : -1} onClick={() => { window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); mainRef.current?.focus({ preventScroll: true }); }}><KeyboardArrowUpRounded /></IconButton>
    <footer className="site-footer"><Container maxWidth="lg"><div className="footer-top"><div><Brand image /><p>{conference.title}</p></div><a href="#/practical-information/code-of-conduct">Code of conduct <ArrowOutwardRounded fontSize="small" /></a></div><div className="footer-bottom"><span></span><span> ©  UniversAI 2.0</span></div></Container></footer>
  </div>;
}
