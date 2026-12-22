import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronDown, ChevronRight, Clock3, GraduationCap, HeartPulse, Mail, MapPin, Menu, Monitor, Phone, Search, ShieldCheck, Users, X } from 'lucide-react';
import { areas, asset, money, photos, programs, timeline, type Area, type Program } from './programs';
import policyHtml from './sexual-violence-policy.html?raw';

const links = [
    ['Home', 'home'], ['Programs', 'programs'], ['Admissions', 'admissions'],
    ['Student Services', 'student-services'], ['Partnerships', 'partnerships'], ['About', 'about'], ['Contact', 'contact'],
] as const;
const icons = { 'Healthcare': HeartPulse, 'Technology': Monitor, 'Business & Career': BriefcaseBusiness, 'Academic Upgrading': BookOpen };
const categoryCopy = {
    Healthcare: 'Practical care and clinical exam preparation.',
    Technology: 'Data, systems, coding and technology certificates.',
    'Business & Career': 'Workplace skills, leadership and productivity.',
    'Academic Upgrading': 'Strengthen foundational mathematics skills.',
};
const programHref = (p: Program) => '#program/' + p.slug;
const admissionHref = (p?: Program) => '#admissions' + (p ? '?program=' + encodeURIComponent(p.slug) : '');
const catalogueHref = (area?: Area, query?: string) => '#programs' + (area || query ? '?' + new URLSearchParams({ ...(area ? { area } : {}), ...(query ? { q: query } : {}) }).toString() : '');
const go = (hash: string) => { window.location.hash = hash; };
const readRoute = () => window.location.hash.replace(/^#/, '') || 'home';
function useRoute() {
    const [route, setRoute] = useState(readRoute);
    useEffect(() => {
        const handler = () => {
            setRoute(readRoute());
            window.scrollTo({ top: 0, behavior: 'instant' });
        };
        window.addEventListener('hashchange', handler);
        return () => window.removeEventListener('hashchange', handler);
    }, []);
    return route;
}
function Photo({ src, alt, className = '', lazy = true }: {src: string; alt: string; className?: string; lazy?: boolean}) {
    const [failed, setFailed] = useState(false);
    return <div className={'photo ' + className}>
        {!failed ? <img src={src} alt={alt} loading={lazy ? 'lazy' : 'eager'} onError={() => setFailed(true)} /> :
            <div className="photo-fallback"><GraduationCap size={40} /><span>{alt}</span></div>}
    </div>;
}
function Brand({footer = false}: {footer?: boolean}) {
    return <a className={'brand' + (footer ? ' brand-footer' : '')} href="#home" aria-label="Mississauga College of Technology home">
        <img className="college-crest" src={asset('college-crest.png')} alt="Mississauga College crest" width={72} height={72}/>
        <span className="wordmark">MISSISSAUGA COLLEGE<span>OF TECHNOLOGY</span></span>
    </a>;
}
function Header({route}: {route: string}) {
    const [open, setOpen] = useState(false);
    const active = route.split(/[/?]/)[0];
    useEffect(() => { setOpen(false); }, [route]);
    return <>
        <div className="utility"><div className="container utility-inner">
            <span><MapPin size={14}/> Mississauga, Ontario <i/> Established 2012</span>
            <div><a href="#student-services">Testing Centre</a><a href="tel:+19052328626"><Phone size={14}/> 905-232-8626</a></div>
        </div></div>
        <header className="header">
            <div className="container nav-inner">
                <Brand/>
                <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
                <nav aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
                    {links.map(([label, path]) => <a key={path} href={'#' + path} onClick={() => setOpen(false)} className={active === path || path === 'programs' && active === 'program' ? 'nav-active' : ''}>{label}</a>)}
                    <a className="btn btn-gold nav-cta" href="#admissions" onClick={() => setOpen(false)}>Apply / Enquire <ArrowRight size={15}/></a>
                </nav>
            </div>
        </header>
    </>;
}
function Footer() {
    return <footer className="footer">
        <div className="container footer-grid">
            <div className="footer-intro"><Brand footer/><p>Career-focused learning for adults in healthcare, technology and academic development in Mississauga, Ontario.</p></div>
            <div><h3>Explore</h3><a href="#programs">All programs</a><a href="#admissions">Admissions</a><a href="#about">About the College</a><a href="#student-services">Student services</a></div>
            <div><h3>Information</h3><a href="#partnerships">Partnerships</a><a href="#policies">College policies</a><a href="#policy/sexual-violence-and-harassment">Sexual violence & harassment policy</a></div>
            <div><h3>Contact</h3><span><MapPin size={15}/> Mississauga, Ontario</span><a href="tel:+19052328626"><Phone size={15}/> 905-232-8626</a><a href="mailto:info@mississaugacollege.com"><Mail size={15}/> info@mississaugacollege.com</a><a href="#contact">Contact information <ArrowRight size={15}/></a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Mississauga College of Technology. All rights reserved.</span><span>Mississauga, Ontario, Canada</span></div>
    </footer>;
}
function Eyebrow({children}: {children: ReactNode}) { return <div className="eyebrow"><span/>{children}</div>; }
function SectionHead({kicker, title, children, action}: {kicker: string; title: string; children?: ReactNode; action?: ReactNode}) {
    return <div className="section-head"><div><Eyebrow>{kicker}</Eyebrow><h2>{title}</h2>{children && <p>{children}</p>}</div>{action}</div>;
}
function ProgramCard({program}: {program: Program}) {
    const Icon = icons[program.area];
    return <article className="program-card">
        <a href={programHref(program)} className="program-photo-link" tabIndex={-1} aria-hidden="true"><Photo src={program.image} alt={program.area + ' training illustration'}/></a>
        <div className="program-body">
            <span className="category-label"><Icon size={15}/>{program.area} <span className="code">{program.code}</span></span>
            <h3><a href={programHref(program)}>{program.name}</a></h3>
            <p>{program.description}</p>
            <div className="card-facts"><span><Clock3 size={16}/>{program.hours} hours</span><span>{program.type}</span></div>
            <div className="card-end"><div><small>Listed tuition</small><strong>{money(program.tuition)}</strong></div><a className="text-link" href={programHref(program)} aria-label={'View ' + program.name}>View program <ArrowRight size={17}/></a></div>
        </div>
    </article>;
}
function SearchForm({className = ''}: {className?: string}) {
    const [query, setQuery] = useState('');
    return <form className={'hero-search ' + className} onSubmit={(e: FormEvent) => {e.preventDefault(); go(catalogueHref(undefined, query.trim()));}}>
        <Search size={22}/><label className="sr-only" htmlFor="hero-search">Find your program</label>
        <input id="hero-search" placeholder="Find your program" value={query} onChange={e => setQuery(e.target.value)} />
        <button type="submit">Search <ArrowRight size={17}/></button>
    </form>;
}
function Home() {
    const featured = [programs[0], programs[1], programs[2], programs[3]];
    return <>
        <section className="hero">
            <div className="hero-content">
                <div className="hero-text">
                    <Eyebrow>Career education in Mississauga</Eyebrow>
                    <h1>Build a future<br className="desktop-break"/> with <em>purpose.</em></h1>
                    <p>Practical education. Experienced instructors. Meaningful pathways in healthcare, technology and professional development.</p>
                    <SearchForm/>
                    <div className="hero-actions"><a className="btn btn-gold" href="#programs">Explore all programs <ArrowRight size={18}/></a><a className="btn btn-outline-light" href="#admissions">Speak to admissions <ChevronRight size={18}/></a></div>
                    <div className="hero-meta"><span><GraduationCap size={17}/> 15 programs</span><span><MapPin size={17}/> Mississauga, ON</span></div>
                </div>
            </div>
            <div className="hero-visual">
                <Photo src={photos.psw} alt="Illustrative personal support worker skills training in a clinical environment" lazy={false}/>
                <div className="image-caption">Illustrative program photography</div>
                <a className="hero-feature" href={programHref(programs[0])}><span className="hero-feature-icon"><HeartPulse size={29}/></span><div><span>Featured vocational program</span><strong>Personal Support Worker</strong><small>700 contact hours · Clinical training</small></div><ArrowUpRight size={22}/></a>
            </div>
        </section>
        <section className="recognition" aria-label="Institutional information">
            <div className="container recognition-grid">
                <div><ShieldCheck/><span><strong>Ontario career college</strong><small>Career-focused education</small></span></div>
                <div><GraduationCap/><span><strong>Established 2012</strong><small>Mississauga, Ontario</small></span></div>
                <div><CheckCircle2/><span><strong>Pearson VUE & IELTS</strong><small>Examination services</small></span></div>
                <div><HeartPulse/><span><strong>NACC-aligned PSW</strong><small>Clinical training & preparation</small></span></div>
            </div>
        </section>
        <section className="section pathways">
            <div className="container">
                <SectionHead kicker="Explore by field" title="Find your next step.">Choose a program that aligns with your goals, experience and career interests.</SectionHead>
                <div className="area-grid">
                    {areas.map(area => {const Icon = icons[area]; return <a href={catalogueHref(area)} key={area} className="area-tile"><span className="area-icon"><Icon size={27}/></span><h3>{area}</h3><p>{categoryCopy[area]}</p><span className="area-bottom"><span>{programs.filter(p=>p.area===area).length} programs</span><ArrowRight size={21}/></span></a>;})}
                </div>
            </div>
        </section>
        <section className="section cream">
            <div className="container">
                <SectionHead kicker="Featured programs" title="Make your next move." action={<a href="#programs" className="btn btn-outline">View all 15 programs <ArrowRight size={18}/></a>}>Discover our vocational and professional courses, from hands-on healthcare training to technical and academic skills.</SectionHead>
                <div className="program-grid home-programs">{featured.map(p => <ProgramCard key={p.slug} program={p}/>)}</div>
            </div>
        </section>
        <section className="section feature-section">
            <div className="container split-feature">
                <div className="feature-image">
                    <Photo src={photos.prep} alt="Illustrative clinical care training"/>
                    <div className="photo-stat"><HeartPulse size={27}/><div><strong>700</strong><span>contact hours</span></div></div>
                </div>
                <div className="feature-copy"><Eyebrow>Flagship vocational program</Eyebrow><h2>A career that makes a difference.</h2><p>Our Personal Support Worker program combines theoretical instruction, lab skills and supervised clinical learning, preparing learners for person-centred care settings.</p>
                    <div className="mini-facts"><div><strong>{money(6800)}</strong><span>Listed tuition</span></div><div><strong>In person</strong><span>Published delivery</span></div><div><strong>18 seats</strong><span>Listed cohort limit</span></div></div>
                    <ul className="check-list"><li><CheckCircle2/> NACC-aligned curriculum</li><li><CheckCircle2/> Clinical practice and simulation</li><li><CheckCircle2/> Support from practitioner instructors</li></ul>
                    <a href={programHref(programs[0])} className="btn btn-navy">Explore the PSW program <ArrowRight size={18}/></a>
                </div>
            </div>
        </section>
        <section className="section navy-section">
            <div className="container">
                <SectionHead kicker="The college experience" title="Small cohorts. Real-world skills.">Education designed with working adult learners in mind.</SectionHead>
                <div className="value-grid">
                    {[
                        [Users,'Practitioner-led instruction','Learn from professionals with subject-matter and workplace experience.'],
                        [BookOpen,'Personalised learning','Smaller cohorts and individual feedback support focused progression.'],
                        [BriefcaseBusiness,'Career preparation','Build practical skills through case work and portfolio-oriented learning.'],
                        [ShieldCheck,'Testing and preparation','Explore the examination services listed by the College.'],
                    ].map(([Icon, title, copy]) => {const ItemIcon = Icon as typeof Users; return <article key={String(title)} className="value"><ItemIcon size={30}/><h3>{String(title)}</h3><p>{String(copy)}</p></article>;})}
                </div>
            </div>
        </section>
        <section className="section">
            <div className="container admission-callout">
                <Photo src={photos.team} alt="Illustrative collaborative learning and conversation"/>
                <div><Eyebrow>Your next chapter</Eyebrow><h2>Let's find the right path for you.</h2><p>Explore admission requirements, program costs, study options and the next available cohort with an admissions advisor.</p><div className="button-row"><a href="#admissions" className="btn btn-gold">Request information <ArrowRight size={18}/></a><a href="#contact" className="text-link">Arrange a visit <ArrowRight size={18}/></a></div></div>
            </div>
        </section>
    </>;
}
function PageHero({title, kicker, children}: {title: string; kicker: string; children?: ReactNode}) {
    return <section className="page-hero"><div className="container"><a className="crumb" href="#home">Home <ChevronRight size={14}/></a><Eyebrow>{kicker}</Eyebrow><h1>{title}</h1>{children && <p>{children}</p>}</div></section>;
}
function Catalogue({params}: {params: URLSearchParams}) {
    const initialArea = params.get('area');
    const [area,setArea] = useState<Area | 'All programs'>(areas.includes(initialArea as Area) ? initialArea as Area : 'All programs');
    const [query,setQuery] = useState(params.get('q') || '');
    const [type,setType] = useState('All types');
    const results = programs.filter(p => (area === 'All programs' || p.area === area) && (type === 'All types' || p.type === type) &&
        (p.name + ' ' + p.description + ' ' + p.area + ' ' + p.code + ' ' + p.curriculum.join(' ')).toLowerCase().includes(query.toLowerCase().trim()));
    return <><PageHero kicker="Programs of study" title="Explore our 15 programs.">Find vocational and non-vocational courses in healthcare, technology, business and academic upgrading.</PageHero>
        <section className="section catalogue"><div className="container">
            <div className="filters"><div className="filter-search"><Search size={22}/><label htmlFor="program-search" className="sr-only">Search programs</label><input id="program-search" value={query} placeholder="Search by program or topic" onChange={e=>setQuery(e.target.value)}/>{query && <button aria-label="Clear search" onClick={()=>setQuery('')}><X size={19}/></button>}</div>
                <div className="select-wrap"><label className="sr-only" htmlFor="program-type">Program type</label><select id="program-type" value={type} onChange={e=>setType(e.target.value)}><option>All types</option><option>Vocational</option><option>Non-vocational</option></select><ChevronDown size={17}/></div></div>
            <div className="filter-chips" aria-label="Program field">{(['All programs', ...areas] as const).map(item=><button key={item} onClick={()=>setArea(item)} aria-pressed={area===item} className={area===item?'chip selected':'chip'}>{item}</button>)}</div>
            <div className="search-count"><strong>{results.length}</strong> {results.length===1?'program':'programs'} found <button onClick={()=>{setArea('All programs');setQuery('');setType('All types');}}>Reset filters</button></div>
            {results.length > 0 ? <div className="program-grid">{results.map(p=><ProgramCard key={p.slug} program={p}/>)}</div> :
                <div className="empty"><Search size={36}/><h2>No programs match your search.</h2><p>Try a different keyword or clear the filters.</p><button className="btn btn-navy" onClick={()=>{setArea('All programs');setQuery('');setType('All types');}}>Show all programs</button></div>}
            <div className="inform-note"><ShieldCheck size={20}/><p>Program descriptions, tuition and intake information reflect the College's catalogue. Ask admissions to confirm approved delivery, current admission requirements, fees and dates.</p></div>
        </div></section>
    </>;
}
function Detail({p}: {p: Program}) {
    const Icon = icons[p.area];
    const [expanded,setExpanded] = useState(false);
    return <>
        <section className="detail-hero">
            <div className="container detail-grid">
                <div className="detail-copy"><a className="crumb" href="#programs">All programs <ChevronRight size={16}/></a><Eyebrow>{p.type} · {p.code}</Eyebrow><h1>{p.name}</h1><p>{p.description}</p><span className="detail-area"><Icon size={18}/>{p.area}</span><div className="button-row"><a className="btn btn-gold" href={admissionHref(p)}>Request program information <ArrowRight size={19}/></a><a className="btn btn-outline-light" href="#programs">Compare programs</a></div></div>
                <Photo src={p.image} alt={p.area + ' program illustration'} lazy={false}/>
            </div>
        </section>
        <div className="container detail-main">
            <div className="content-col">
                <section><Eyebrow>Program overview</Eyebrow><h2>What you will learn</h2><p>{p.description}</p><div className="highlight-list">{p.highlights.map(item=><div key={item}><CheckCircle2 size={22}/><span>{item}</span></div>)}</div></section>
                <section className="curriculum-section"><div className="row-title"><h2>Curriculum outline</h2><button className="text-link" onClick={()=>setExpanded(!expanded)}>{expanded?'Show less':'Expand curriculum'} <ChevronDown size={17}/></button></div><div className="modules">{(expanded?p.curriculum:p.curriculum.slice(0,4)).map((item,i)=><div key={item}><span>{String(i+1).padStart(2,'0')}</span>{item}</div>)}</div>{!expanded&&p.curriculum.length>4&&<p className="subtle">Showing 4 of {p.curriculum.length} modules.</p>}{p.curriculum.length<=4&&<p className="subtle">Full published curriculum summary.</p>}</section>
                <section><h2>Who this is for</h2><p>{p.audience}</p><h2>Learning outcomes</h2><p>{p.outcomes}</p></section>
                <section><h2>Admissions & fees</h2><p>Contact the admissions team for current requirements, intakes, available seats and total program cost. No employment, certificate, examination or financial assistance outcome is guaranteed.</p>{p.caveat&& <div className="inform-note"><ShieldCheck size={22}/><p>{p.caveat}</p></div>}<a className="text-link" href={admissionHref(p)}>Speak to admissions about this program <ArrowRight size={17}/></a></section>
            </div>
            <aside className="facts-panel"><span className="label">Program at a glance</span><strong className="fact-price">{money(p.tuition)} <small>CAD</small></strong><span className="subtle">Currently listed tuition</span><dl><dt><Clock3 size={18}/> Contact hours</dt><dd>{p.hours} hours</dd><dt><MapPin size={18}/> Delivery</dt><dd>{p.format}</dd><dt><GraduationCap size={18}/> Credential / preparation</dt><dd>{p.credential}</dd><dt><CalendarDays size={18}/> Listed intake</dt><dd>{p.intake}</dd></dl><p>{p.feeNote}</p><a className="btn btn-gold full" href={admissionHref(p)}>Enquire about this program <ArrowRight size={18}/></a><small>Contact admissions for current availability and requirements.</small></aside>
        </div>
        <section className="section cream"><div className="container"><SectionHead kicker="More options" title="Explore related programs." action={<a href="#programs" className="btn btn-outline">All programs <ArrowRight size={17}/></a>}/><div className="program-grid">{[...programs.filter(q=>q.slug!==p.slug&&q.area===p.area),...programs.filter(q=>q.slug!==p.slug&&q.area!==p.area)].slice(0,3).map(q=><ProgramCard key={q.slug} program={q}/>)}</div></div></section>
    </>;
}
function Admissions({params}: {params: URLSearchParams}) {
    const initial = params.get('program') || '';
    const [interest, setInterest] = useState(programs.some(p=>p.slug===initial) ? initial : 'general');
    const chosen = programs.find(p=>p.slug===interest);
    const subject = chosen ? 'Admissions enquiry — ' + chosen.name : 'Admissions enquiry';
    const body = chosen ? 'Hello Admissions,\n\nI would like to learn more about '+chosen.name+', including admission requirements, available intakes and fees.\n\nThank you.' : 'Hello Admissions,\n\nI would like information about programs and admission requirements.\n\nThank you.';
    const emailHref = 'mailto:info@mississaugacollege.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    return <><PageHero kicker="Admissions" title="Your education starts here.">Explore your options, discuss your goals with our admissions team and take the next step towards your education.</PageHero>
        <section className="section"><div className="container admissions-layout"><div className="content-col"><Eyebrow>How to get started</Eyebrow><h2>Four steps to your next chapter.</h2><div className="steps">{[
            ['Explore your options','Review our catalogue and select a course that matches your goals.'],
            ['Speak to admissions','Confirm entry requirements, availability, delivery format and costs.'],
            ['Review funding and documents','Request a complete fee schedule and discuss any available financial assistance and required documents.'],
            ['Complete your application','Our admissions team will guide you through the application and enrollment process.'],
        ].map(([title,copy],i)=><article key={title}><span>{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div><a className="text-link" href="#programs">Browse program catalogue <ArrowRight size={18}/></a>
        <div className="inform-note"><ShieldCheck size={23}/><p>Financial assistance is subject to individual eligibility and applicable program requirements. Contact admissions to discuss the options available to you.</p></div>
        </div><div className="enquiry-box"><Eyebrow>Admissions enquiry</Eyebrow><h2>Request information</h2><p>Choose a program to prepare an email to our admissions team, or contact us by telephone.</p>
        <div className="enquiry-form">
            <label htmlFor="interest">Program of interest</label><select id="interest" value={interest} onChange={e=>setInterest(e.target.value)}><option value="general">General enquiry</option>{programs.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select>
            <a className="btn btn-gold full" href={emailHref}><Mail size={18}/> Email admissions <ArrowRight size={18}/></a>
            <a className="btn btn-navy full" href="tel:+19052328626"><Phone size={18}/> Call 905-232-8626</a>
            <p className="subtle">The email button opens your email application with the selected program. You can edit your message and send it directly to <a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a>.</p>
        </div></div></div></section>
        <section className="section cream"><div className="container narrow"><SectionHead kicker="Frequently asked questions" title="Plan with confidence."/><FAQ items={[
            ['How do I confirm my eligibility?','Contact our admissions team. Requirements vary by program and must be confirmed before enrollment.'],
            ['What does tuition include?','The catalogue shows listed tuition. Ask for a written breakdown of fees, textbooks, examinations, equipment and any additional charges.'],
            ['Is financial aid guaranteed?','No. Grants, student loans, incentives and payment plans depend on program availability and individual eligibility. Discuss your options with admissions.'],
            ['Can I study remotely?','Program delivery varies. The PSW program is listed as in person; confirm available schedules and delivery with admissions.'],
            ['How can I apply?','Select your program and email or call admissions. Our team will confirm the requirements and guide you through the application process.'],
        ]}/></div></section>
    </>;
}
function FAQ({items}: {items: [string,string][]}) {
    return <div className="faq">{items.map(([title,copy])=><details key={title}><summary>{title}<ChevronDown size={20}/></summary><p>{copy}</p></details>)}</div>;
}
function About() {
    return <><PageHero kicker="About us" title="Education with a practical purpose.">Mississauga College of Technology was established in 2012 and serves adult learners across Peel and the Greater Toronto Area.</PageHero>
        <section className="section"><div className="container split-feature"><Photo src={photos.campus} alt="College-published illustrative campus imagery" lazy={false}/><div className="feature-copy"><Eyebrow>Our approach</Eyebrow><h2>Adult learners, supported as professionals.</h2><p>Our philosophy emphasises small classes, current industry knowledge, individual feedback and career preparation. Courses span healthcare, data and technology, business and academic upgrading.</p><p>Students are encouraged to discuss their learning goals and choose the pathway that meets their needs.</p><a href="#programs" className="btn btn-navy">Explore our programs <ArrowRight size={18}/></a></div></div></section>
        <section className="section cream"><div className="container"><SectionHead kicker="Our history" title="A timeline of learning."/><div className="timeline">{timeline.map(([year,title,copy])=><article key={year}><strong>{year}</strong><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
        <section className="section"><div className="container"><SectionHead kicker="Institutional recognition" title="Credentials and testing."/><div className="area-grid">{[['Ontario career college','Registration and approved programs can be checked in the Ontario career-college registry.'],['Pearson VUE','Contact the College about Pearson VUE examination services.'],['IELTS','Contact the College for IELTS examination availability.'],['NACC','PSW curriculum alignment and examination preparation.']].map(([t,c])=><article className="area-tile" key={t}><ShieldCheck size={28}/><h3>{t}</h3><p>{c}</p></article>)}</div><div className="inform-note"><ShieldCheck size={22}/><p>Find registration and approved program information in the <a href="https://www.ontario.ca/page/search-career-college-ontario" target="_blank" rel="noreferrer">Ontario career-college registry</a>.</p></div></div></section>
        <section className="section cream"><div className="container"><SectionHead kicker="The College in numbers" title="Experience and reach.">Institutional figures reported by the College.</SectionHead><div className="stat-grid">{[['3,779+','Students enrolled'],['153','Five-star reviews'],['37','Courses taught'],['2012','Established']].map(([num,label])=><div key={label}><strong>{num}</strong><span>{label}</span></div>)}</div></div></section>
        <section className="section"><div className="container cta-band"><h2>Come and see the College.</h2><p>Visits are arranged by appointment. Contact admissions to ask about available campus tours.</p><a href="#contact" className="btn btn-gold">Contact the College <ArrowRight size={18}/></a></div></section>
    </>;
}
function Services() {
    return <><PageHero kicker="Student services" title="Support beyond the classroom.">Explore learning, examination and career support available through the College.</PageHero><section className="section"><div className="container service-grid">
        {[[GraduationCap,'Examination services','We offer information about Pearson VUE and IELTS testing services. Contact the College or examination provider to confirm scheduling, eligibility and site availability.'],[BriefcaseBusiness,'Career preparation','Program activities include résumé guidance, practice interviews and portfolio-building where applicable. No job outcome is guaranteed.'],[Users,'Learning support','Small cohorts, individual feedback and practitioner-led instruction are central to our approach.'],[HeartPulse,'Clinical learning','The PSW program includes supervised clinical learning and simulation. Verify placement arrangements and requirements directly.']].map(([I,t,c])=>{const Icon=I as typeof Users;return <article key={String(t)} className="service-card"><Icon size={30}/><h2>{String(t)}</h2><p>{String(c)}</p><a href="#contact" className="text-link">Ask for details <ArrowRight size={18}/></a></article>;})}
        </div></section><section className="section cream"><div className="container narrow"><SectionHead kicker="Policies" title="A safe and respectful learning environment."/><p>Read the official College policies and procedures, including its sexual violence and harassment policy.</p><a href="#policies" className="btn btn-navy">View campus policies <ArrowRight size={18}/></a></div></section></>;
}
function Partnerships() {
    return <><PageHero kicker="Community and employers" title="Build stronger learning pathways.">Connect with us about opportunities for community organizations, employers and clinical training hosts.</PageHero><section className="section"><div className="container split-feature"><Photo src={photos.workplace} alt="Illustrative professional team discussing a collaborative project"/><div className="feature-copy"><Eyebrow>Work with us</Eyebrow><h2>Connect education with opportunity.</h2><p>Explore potential collaborations in workforce development, work-integrated learning and community referrals. Any formal relationship, financial arrangement or placement opportunity is subject to written approval and due diligence.</p><a href="#contact" className="btn btn-navy">Discuss a partnership <ArrowRight size={18}/></a></div></div></section><section className="section cream"><div className="container area-grid">{[['Community organizations','Explore potential referrals and pathways to programs.'],['Employers','Discuss relevant training needs and career development.'],['Clinical hosts','Explore supervised learning opportunities in approved settings.'],['Educational collaborations','Consider shared projects, course pathways and outreach.']].map(([t,c])=><article className="area-tile" key={t}><Users size={30}/><h3>{t}</h3><p>{c}</p></article>)}</div></section></>;
}
function Policies() {
    return <><PageHero kicker="Institutional policies" title="College policies and procedures.">Our policies govern the conduct, rights and responsibilities of members of the College community.</PageHero>
      <section className="section"><div className="container narrow">
        <article className="service-card"><ShieldCheck size={32}/><h2>Sexual violence and harassment policy</h2><p>Learn about the College's commitment to a safe learning environment, reporting procedures, supports and accommodations.</p><a href="#policy/sexual-violence-and-harassment" className="btn btn-navy">Read the policy <ArrowRight size={18}/></a></article>
        <div className="inform-note"><BookOpen size={22}/><p>For questions about College policies, contact the Student Services Administrator at <a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a>.</p></div>
      </div></section>
    </>;
}
function SexualViolencePolicy() {
    return <><PageHero kicker="Institutional policies" title="Sexual Violence and Harassment Policy.">Safety, respect and support for our College community.</PageHero>
      <section className="section"><div className="container narrow">
        <div className="policy-actions"><a className="text-link" href="#policies">All college policies <ArrowRight size={18}/></a><button onClick={()=>window.print()} className="btn btn-navy">Print policy</button></div>
        <article className="policy-document" dangerouslySetInnerHTML={{__html:policyHtml}}/>
      </div></section>
    </>;
}
function Contact() {
    return <><PageHero kicker="Contact the College" title="Let's start a conversation.">Get in touch for program information, enrollment, examination services or a campus visit.</PageHero>
      <section className="section"><div className="container split-feature">
        <div className="contact-card"><Eyebrow>Reach us</Eyebrow><h2>Mississauga College of Technology</h2>
          <div><MapPin/><span><strong>Campus</strong><br/>Mississauga, Ontario · Greater Toronto Area</span></div>
          <div><Phone/><span><strong>Telephone</strong><br/><a href="tel:+19052328626">905-232-8626</a></span></div>
          <div><Mail/><span><strong>Email</strong><br/><a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a></span></div>
          <div><Clock3/><span><strong>Office hours</strong><br/>Monday–Friday, 9:00 AM–6:00 PM<br/>Saturday by appointment</span></div>
          <a className="btn btn-navy" href="mailto:info@mississaugacollege.com?subject=College%20enquiry">Email the College <ArrowRight size={18}/></a>
        </div>
        <div className="feature-copy"><Photo src={photos.campus} alt="Illustrative college campus photography"/><h2>Plan a visit or ask a question.</h2><p>Our team can help you explore programs, admissions requirements and available study options. Contact us to arrange a visit by appointment.</p><a className="btn btn-gold" href="#admissions">Request information <ArrowRight size={18}/></a></div>
      </div></section>
    </>;
}
export default function College() {
    const route = useRoute();
    const [path, rawParams] = route.split('?');
    const params = new URLSearchParams(rawParams || '');
    let content: ReactNode;
    if(path==='home') content=<Home/>;
    else if(path==='programs') content=<Catalogue key={route} params={params}/>;
    else if(path.startsWith('program/')) {
        const p=programs.find(item=>item.slug===path.split('/')[1]);
        content=p?<Detail key={p.slug} p={p}/>:<PageHero kicker="Programs" title="Program not found."><a href="#programs">Return to the catalogue</a></PageHero>;
    }
    else if(path==='admissions') content=<Admissions key={route} params={params}/>;
    else if(path==='about') content=<About/>;
    else if(path==='student-services') content=<Services/>;
    else if(path==='partnerships') content=<Partnerships/>;
    else if(path==='policies') content=<Policies/>;
    else if(path==='policy/sexual-violence-and-harassment') content=<SexualViolencePolicy/>;
    else if(path==='contact') content=<Contact/>;
    else content=<PageHero kicker="Navigation" title="This page is not available."><a href="#home">Return to homepage</a></PageHero>;
    useEffect(()=> {
        const page = path==='home'?'':path.startsWith('program/')?(programs.find(p=>p.slug===path.split('/')[1])?.name||'Program')+' | ':path.replace(/-/g,' ').replace(/^\w/,c=>c.toUpperCase())+' | ';
        document.title=page+'Mississauga College of Technology';
    },[path]);
    return <><a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus();}}>Skip to main content</a><Header route={route}/><main id="main-content" tabIndex={-1}>{content}</main><Footer/></>;
}
