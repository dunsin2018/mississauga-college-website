import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, ChevronDown, ChevronRight, Clock3, GraduationCap, HeartPulse, Mail, MapPin, Menu, Monitor, Phone, Search, ShieldCheck, Users, X } from 'lucide-react';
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
        <span className="wordmark">Mississauga College<span>of Technology</span></span>
    </a>;
}
function Header({route}: {route: string}) {
    const [open, setOpen] = useState(false);
    const active = route.split(/[/?]/)[0];
    useEffect(() => { setOpen(false); }, [route]);
    return <>
        <div className="utility"><div className="container utility-inner">
            <span>Mississauga, Ontario · Est. 2012</span>
            <div><a href="#student-services">Testing Centre</a><a href="tel:+19052328626">+1 (905) 232-8626</a></div>
        </div></div>
        <header className="header">
            <div className="container nav-inner">
                <Brand/>
                <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
                <nav aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
                    {links.map(([label, path]) => <a key={path} href={'#' + path} onClick={() => setOpen(false)} className={active === path || path === 'programs' && active === 'program' ? 'nav-active' : ''}>{label}</a>)}
                    <a className="btn btn-gold nav-cta" href="#admissions" onClick={() => setOpen(false)}>Request information</a>
                </nav>
            </div>
        </header>
    </>;
}
function Footer() {
    return <footer className="footer">
        <div className="container footer-grid">
            <div className="footer-intro"><Brand footer/><p>A certified Ontario Career College in the heart of Mississauga, Ontario, preparing students for purposeful work in technology, healthcare, and academic upgrading since 2012.</p><p className="footer-badges">Pearson VUE · IELTS Centre · Ministry of Education · Est. 2012</p><p>Registered as a career college under the Ontario Career Colleges Act, 2005.</p></div>
            <div><h3>Pages</h3><a href="#home">Home</a><a href="#programs">Programs</a><a href="#admissions">Admissions</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#policies">Policies</a></div>
            <div><h3>Programs</h3><a href="#program/big-data-etl-testing">Big Data Testing</a><a href="#program/psw-nacc-prep">PSW · NACC Prep</a><a href="#program/ged-math-prep">GED Mathematics</a><a href="#programs">All 15 programs</a><h3>Information</h3><a href="#student-services">Student services</a><a href="#partnerships">Partnerships</a><a href="#policies">College Policies</a><a href="#policy/sexual-violence-and-harassment">Sexual Violence & Harassment</a></div>
            <div><h3>Contact</h3><span>Visit: Mississauga, Ontario, Greater Toronto Area</span><a href="tel:+19052328626">+1 (905) 232-8626</a><a href="mailto:info@mississaugacollege.com"><Mail size={15}/> info@mississaugacollege.com</a><a href="#contact">Contact information <ArrowRight size={15}/></a></div>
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
    const featured = [programs[1], programs[2], programs[3]];
    const psw = programs[0];
    return <>
        <section className="hero">
            <div className="hero-visual">
                <Photo src={photos.campus} alt="Illustrative brick college building with students on the entrance steps in warm afternoon light" lazy={false}/>
                <div className="image-caption">Illustrative photography</div>
            </div>
            <div className="hero-content">
                <div className="hero-text">
                    <h1>Career-focused education in Mississauga.</h1>
                    <p>Explore healthcare, technology, business and academic upgrading programs. Mississauga College of Technology is registered as a career college under the Ontario Career Colleges Act, 2005, serving the Greater Toronto Area for more than a decade.</p>
                    <div className="hero-actions"><a className="btn btn-ivory" href="#programs">Explore programs <ArrowRight size={18}/></a><a className="btn btn-outline-light" href="#admissions">Request information</a></div>
                </div>
            </div>
        </section>
        <section className="recognition" aria-label="Institutional information">
            <div className="container recognition-grid">
                <div><span><strong>Ontario Career Colleges Act, 2005</strong><small>Registered as a career college</small></span></div>
                <div><span><strong>Ministry of Education</strong><small>Certified Ontario Career College</small></span></div>
                <div><span><strong>Pearson VUE · IELTS</strong><small>Authorised Testing Centre · Accredited Examination Site</small></span></div>
                <div><span><strong>NACC</strong><small>Curriculum Partner, PSW</small></span></div>
            </div>
        </section>
        <section className="section pathways">
            <div className="container">
                <div className="finder-head"><div><Eyebrow>Academic program finder</Eyebrow><h2>Find your program</h2></div><SearchForm/></div>
                <nav className="finder-rows" aria-label="Programs by field">
                    {areas.map((area, i) => {const count = programs.filter(p=>p.area===area).length; return <a href={catalogueHref(area)} key={area} className="finder-row"><span className="finder-no">{String(i+1).padStart(2,'0')}</span><span className="finder-name">{area}</span><span className="finder-copy">{categoryCopy[area]}</span><span className="finder-count">{count} {count===1?'program':'programs'}</span><ArrowRight size={20}/></a>;})}
                </nav>
                <p className="finder-all"><a className="text-link" href="#programs">The Full Catalogue · 15 Programs <ArrowRight size={17}/></a></p>
            </div>
        </section>
        <section className="section feature-section">
            <div className="container split-feature">
                <figure className="feature-figure">
                    <Photo src={photos.psw} alt="Illustrative personal support worker skills training in a clinical environment"/>
                    <figcaption>Illustrative photography</figcaption>
                </figure>
                <div className="feature-copy"><Eyebrow>Flagship vocational program · V-01</Eyebrow><h2>Personal Support Worker</h2>
                    <p className="feature-hours"><em>700 contact hours</em> (Theory · Lab · Clinical)</p>
                    <p>{psw.description}</p>
                    <div className="mini-facts"><div><strong>{money(psw.tuition)}</strong><span>Tuition, CAD</span></div><div><strong>18 seats</strong><span>Per cohort, every 8 weeks</span></div><div><strong>Weekday and weekend</strong><span>In-person cohorts, Mississauga campus</span></div></div>
                    <p className="credential-line"><strong>Credential:</strong> {psw.credential}</p>
                    <ul className="distinction-list">{psw.highlights.map(h=><li key={h}>{h}</li>)}</ul>
                    <a href={programHref(psw)} className="text-link feature-link">View program <ArrowRight size={17}/></a>
                </div>
            </div>
        </section>
        <section className="section cream">
            <div className="container">
                <SectionHead kicker="Academic & Professional Programmes" title="Technology, language, and academic upgrading." action={<a href="#programs" className="btn btn-outline">View all 15 programs <ArrowRight size={18}/></a>}>Beyond our flagship PSW programme, Mississauga College offers technology, language, and academic upgrading pathways for adult learners at every stage of their career.</SectionHead>
                <div className="program-grid">{featured.map(p => <ProgramCard key={p.slug} program={p}/>)}</div>
            </div>
        </section>
        <section className="section navy-section">
            <div className="container">
                <SectionHead kicker="The College's Distinction" title="Four convictions.">Four convictions that shape the way we admit, teach, and graduate our students.</SectionHead>
                <div className="value-grid">
                    {[
                        ['I','Practitioner Faculty','Every instructor is a working professional: registered nurses, senior data engineers, veteran adult-education mathematicians.'],
                        ['II','Small, Serious Cohorts','Cohorts are capped by design. Every student is known by name and every piece of work is reviewed individually.'],
                        ['III','Embedded in Mississauga','We are connected to local hospitals, long-term care operators, and technology employers across the Peel region.'],
                        ['IV','On-Site Examinations','As an authorised Pearson VUE and IELTS testing centre, students prepare and sit their examinations at one trusted site.'],
                    ].map(([no, title, copy]) => <article key={no} className="value"><span className="value-no">{no}</span><h3>{title}</h3><p>{copy}</p></article>)}
                </div>
                <div className="figures-block">
                    <div><Eyebrow>A Decade of Service</Eyebrow><h2>The College, in figures.</h2>
                    <div className="stat-grid stat-grid-dark">{[['3,779+','Students Enrolled'],['153','Five-Star Reviews'],['37','Courses Taught'],['2012','Years in Mississauga, established']].map(([num,label])=><div key={label}><strong>{num}</strong><span>{label}</span></div>)}</div></div>
                    <figure className="leadership-quote"><blockquote>We keep our cohorts small, our instructors working practitioners, and our promises modest. The rest, the pride, the employment, the quiet confidence of a student who finally belongs in a professional room, follows from that.</blockquote><figcaption>The Faculty · Mississauga College</figcaption></figure>
                </div>
            </div>
        </section>
        <section className="section">
            <div className="container admission-callout">
                <figure className="callout-figure"><Photo src={photos.learners} alt="Illustrative adult learners working together at a table with laptops" lazy={false}/><figcaption>Illustrative photography</figcaption></figure>
                <div><Eyebrow>Admissions</Eyebrow><h2>Begin a conversation with the College.</h2><p>A brief enquiry is the quickest way to find out whether Mississauga College is the right place for your next chapter of study. We read every message personally.</p><p className="callout-contact"><a href="tel:+19052328626">+1 (905) 232-8626</a> · <a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a></p><div className="button-row"><a href="#admissions" className="btn btn-navy">Request information <ArrowRight size={18}/></a><a href="#contact" className="text-link">Arrange a visit <ArrowRight size={18}/></a></div></div>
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
    return <><PageHero kicker="Catalogue · Phase I · 2026" title="Programmes of Study">The first phase of our renewed catalogue presents three non-vocational programmes, certificate and examination-preparation courses, taught with depth by working practitioners. Additional vocational programmes will be announced with the next admissions cycle. The full catalogue below lists all 15 programs.</PageHero>
        <section className="section category-intro"><div className="container category-columns">
            <div><Eyebrow>Category</Eyebrow><h2>Vocational</h2><p>Full-length certificate programs for licensed careers, currently led by our flagship Personal Support Worker (PSW) program, delivered in alignment with the National Association of Career Colleges curriculum.</p></div>
            <div><Eyebrow>Category</Eyebrow><h2>Non-Vocational</h2><p>Certificate and examination-preparation programs across professional and technology disciplines: short-format, employer-recognised credentials and academic upgrading.</p></div>
        </div></section>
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
                <section><Eyebrow>Program overview</Eyebrow><h2>What you will learn</h2><p>{p.description}</p><div className="highlight-list">{p.highlights.map(item=><div key={item}><span>{item}</span></div>)}</div></section>
                <section className="curriculum-section"><div className="row-title"><h2>Curriculum outline</h2><button className="text-link" onClick={()=>setExpanded(!expanded)}>{expanded?'Show less':'Expand curriculum'} <ChevronDown size={17}/></button></div><div className="modules">{(expanded?p.curriculum:p.curriculum.slice(0,4)).map((item,i)=><div key={item}><span>{String(i+1).padStart(2,'0')}</span>{item}</div>)}</div>{!expanded&&p.curriculum.length>4&&<p className="subtle">Showing 4 of {p.curriculum.length} modules.</p>}{p.curriculum.length<=4&&<p className="subtle">Full published curriculum summary.</p>}</section>
                <section><h2>Who this is for</h2><p>{p.audience}</p><h2>Learning outcomes</h2><p>{p.outcomes}</p></section>
                <section><h2>Admissions & fees</h2><p>Contact the admissions office to confirm current requirements, intakes, available seats and total program cost. No employment, certificate, examination or financial assistance outcome is guaranteed.</p>{p.caveat&& <div className="inform-note"><ShieldCheck size={22}/><p>{p.caveat}</p></div>}<a className="text-link" href={admissionHref(p)}>Speak to admissions about this program <ArrowRight size={17}/></a></section>
            </div>
            <aside className="facts-panel"><span className="label">Program at a glance</span><strong className="fact-price">{money(p.tuition)} <small>CAD</small></strong><span className="subtle">Currently listed tuition</span><dl><dt><Clock3 size={18}/> Contact hours</dt><dd>{p.hours} hours</dd><dt><MapPin size={18}/> Delivery</dt><dd>{p.format}</dd><dt><GraduationCap size={18}/> Credential / preparation</dt><dd>{p.credential}</dd><dt><CalendarDays size={18}/> Listed intake</dt><dd>{p.intake}</dd></dl><p>{p.feeNote}</p><a className="btn btn-gold full" href={admissionHref(p)}>Enquire about this program <ArrowRight size={18}/></a><small>Contact admissions for current availability and requirements.</small></aside>
        </div>
        <section className="section cream"><div className="container"><SectionHead kicker="More options" title="Explore related programs." action={<a href="#programs" className="btn btn-outline">All programs <ArrowRight size={17}/></a>}/><div className="program-grid">{[...programs.filter(q=>q.slug!==p.slug&&q.area===p.area),...programs.filter(q=>q.slug!==p.slug&&q.area!==p.area)].slice(0,3).map(q=><ProgramCard key={q.slug} program={q}/>)}</div></div></section>
    </>;
}

function EnquiryForm({initialProgram = ''}: {initialProgram?: string}) {
    const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [email,setEmail]=useState('');
    const [interest,setInterest]=useState(programs.some(p=>p.slug===initialProgram)?initialProgram:'general');
    const [message,setMessage]=useState('');
    const chosen=programs.find(p=>p.slug===interest);
    const subject=chosen?'Admissions enquiry: '+chosen.name:'General Enquiry';
    const body=['Full Name: '+name,'Telephone: '+phone,'Email Address: '+email,'Programme of Interest: '+(chosen?chosen.name:'General Enquiry'),'',message].join('\n');
    const href='mailto:info@mississaugacollege.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    const valid=name.trim()!=='' && /.+@.+\..+/.test(email);
    return <form className="enquiry-form" onSubmit={(e:FormEvent)=>{e.preventDefault(); if(valid) window.location.href=href;}}>
        <label htmlFor="enquiry-name">Full Name*</label>
        <input id="enquiry-name" name="name" autoComplete="name" required value={name} onChange={e=>setName(e.target.value)}/>
        <label htmlFor="enquiry-phone">Telephone</label>
        <input id="enquiry-phone" name="telephone" type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)}/>
        <label htmlFor="enquiry-email">Email Address*</label>
        <input id="enquiry-email" name="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/>
        <label htmlFor="enquiry-program">Programme of Interest</label>
        <select id="enquiry-program" name="program" value={interest} onChange={e=>setInterest(e.target.value)}>
            <option value="general">General Enquiry</option>
            {programs.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
        <label htmlFor="enquiry-message">Your Message</label>
        <textarea id="enquiry-message" name="message" rows={5} value={message} onChange={e=>setMessage(e.target.value)}/>
        <button type="submit" className="btn btn-navy full" disabled={!valid}>Send Enquiry <ArrowRight size={18}/></button>
        <p className="subtle">Send Enquiry opens your email application addressed to info@mississaugacollege.com with these details filled in. Nothing is sent until you press send in your email application. We reply within one business day, Monday through Friday.</p>
        <a className="btn btn-outline full" href="tel:+19052328626">Call +1 (905) 232-8626</a>
    </form>;
}
function Admissions({params}: {params: URLSearchParams}) {
    const initial = params.get('program') || '';
    return <><PageHero kicker="Admissions" title="Your education starts here.">We read every enquiry personally. If you are considering any of our programmes, or would like to arrange a visit, write to us or reach us directly by telephone. We reply within one business day, Monday through Friday.</PageHero>
        <section className="section"><div className="container admissions-layout"><div className="content-col"><Eyebrow>How to get started</Eyebrow><h2>Four steps to your next chapter.</h2><div className="steps">{[
            ['Explore your options','Review our catalogue and select a course that matches your goals.'],
            ['Speak to the admissions office','Confirm entry requirements, availability, delivery format and costs.'],
            ['Review fees and documents','Request a complete fee schedule and confirm the documents required for your program.'],
            ['Complete your application','The admissions office will confirm the application and enrollment process for your program.'],
        ].map(([title,copy],i)=><article key={title}><span>{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div><a className="text-link" href="#programs">Browse program catalogue <ArrowRight size={18}/></a>
        <div className="inform-note"><ShieldCheck size={23}/><p>Ask the admissions office for a written breakdown of tuition and any additional fees before you enrol.</p></div>
        </div><div className="enquiry-box"><Eyebrow>Admissions Office</Eyebrow><h2>Write to the College.</h2><p>We read every enquiry personally.</p><EnquiryForm initialProgram={initial}/></div></div></section>
        <section className="section cream"><div className="container narrow"><SectionHead kicker="Frequently asked questions" title="Plan with confidence."/><FAQ items={[
            ['How do I confirm my eligibility?','Contact the admissions office. Requirements vary by program and must be confirmed before enrollment.'],
            ['What does tuition include?','The catalogue shows listed tuition. Ask for a written breakdown of fees, textbooks, examinations, equipment and any additional charges.'],
            ['What payment options are listed?','Some programs list instalment plans, evening classes, group rates, or early-registration discounts. Confirm current pricing and payment terms with the admissions office.'],
            ['Can I study remotely?','Program delivery varies by program. The PSW program is in-person at the Mississauga campus, with weekday and weekend cohorts. Confirm schedules and delivery for other programs with the admissions office.'],
            ['How can I apply?','Select your program and email or call the admissions office. We reply within one business day, Monday through Friday.'],
        ]}/></div></section>
    </>;
}
function FAQ({items}: {items: [string,string][]}) {
    return <div className="faq">{items.map(([title,copy])=><details key={title}><summary>{title}<ChevronDown size={20}/></summary><p>{copy}</p></details>)}</div>;
}
function About() {
    return <><PageHero kicker="About the College" title="A small college, serious about work.">Mississauga College of Technology was established in 2012 as a certified Ontario Career College by the Ontario Ministry of Education. We are a Pearson VUE authorised testing centre and an IELTS testing site. For more than a decade we have served students from across the Peel region and beyond.</PageHero>
        <section className="section"><div className="container split-feature"><Photo src={photos.campus} alt="College-published illustrative campus imagery" lazy={false}/><div className="feature-copy"><Eyebrow>Our Promise</Eyebrow><h2>Adult learners, treated as colleagues.</h2><p>We treat adult learners as colleagues in training. That shapes every decision we make: the size of our cohorts, the people we hire to teach, the way we grade, and the hours we spend on each student’s career beyond graduation.</p><p>We offer certificate programmes in three directions where our instructors have deep, current, working expertise: data quality engineering, personal support in healthcare, and academic upgrading for adult learners. We do not chase trends and we do not admit more students than we can teach well.</p><a href="#programs" className="btn btn-navy">Explore our programs <ArrowRight size={18}/></a></div></div></section>
        <section className="section cream"><div className="container"><SectionHead kicker="A Decade of Service" title="A brief chronology of the College."/><div className="timeline">{timeline.map(([year,title,copy])=><article key={year}><strong>{year}</strong><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
        <section className="section"><div className="container"><SectionHead kicker="Accreditations & Recognition" title="Formally recognised in Ontario."/><div className="area-grid">{[['Ontario Ministry of Education','Certified Ontario Career College. Registered as a career college under the Ontario Career Colleges Act, 2005.'],['Pearson VUE','Authorised Testing Centre.'],['IELTS','Accredited Examination Site.'],['NACC','Preparation Partner. Curriculum Partner, PSW.']].map(([t,c])=><article className="area-tile" key={t}><ShieldCheck size={28}/><h3>{t}</h3><p>{c}</p></article>)}</div><div className="inform-note"><ShieldCheck size={22}/><p>Find registration and approved program information in the <a href="https://www.ontario.ca/page/search-career-college-ontario" target="_blank" rel="noreferrer">Ontario career-college registry</a>.</p></div></div></section>
        <section className="section cream"><div className="container"><SectionHead kicker="A Decade of Service" title="The College, in figures.">Institutional figures reported by the College.</SectionHead><div className="stat-grid">{[['3,779+','Students Enrolled'],['153','Five-Star Reviews'],['37','Courses Taught'],['2012','Years in Mississauga, established']].map(([num,label])=><div key={label}><strong>{num}</strong><span>{label}</span></div>)}</div></div></section>
        <section className="section"><div className="container cta-band"><h2>Come and see the College.</h2><p>Visits are arranged by appointment. Please contact the admissions office to arrange a tour at a time convenient for you.</p><p>+1 (905) 232-8626 · info@mississaugacollege.com</p><a href="#contact" className="btn btn-gold">Contact the College <ArrowRight size={18}/></a></div></section>
    </>;
}
function Services() {
    return <><PageHero kicker="Student services" title="Support beyond the classroom.">Explore learning, examination and career support available through the College.</PageHero><section className="section"><div className="container service-grid">
        {[[GraduationCap,'Examination services','As an authorised Pearson VUE and IELTS testing centre, students prepare and sit their examinations at one trusted site. Confirm scheduling and eligibility with the College.'],[BriefcaseBusiness,'Career preparation','Cohorts are capped by design, every piece of work is reviewed individually, and instructors are working practitioners. No job outcome is guaranteed.'],[Users,'Learning support','Adult learners are treated as colleagues in training, with small cohorts and individual feedback.'],[HeartPulse,'Clinical learning','The PSW program includes a hospital-grade simulation lab, supervised laboratory practice, and clinical placement across fourteen modules.']].map(([I,t,c])=>{const Icon=I as typeof Users;return <article key={String(t)} className="service-card"><Icon size={30}/><h2>{String(t)}</h2><p>{String(c)}</p><a href="#contact" className="text-link">Ask for details <ArrowRight size={18}/></a></article>;})}
        </div></section><section className="section cream"><div className="container narrow"><SectionHead kicker="Policies" title="A safe and respectful learning environment."/><p>Read the official College policies and procedures, including its sexual violence and harassment policy.</p><a href="#policies" className="btn btn-navy">View campus policies <ArrowRight size={18}/></a></div></section></>;
}
function Partnerships() {
    return <><PageHero kicker="Community and employers" title="Build stronger learning pathways.">Connect with us about opportunities for community organizations, employers and clinical training hosts.</PageHero><section className="section"><div className="container split-feature"><Photo src={photos.workplace} alt="Illustrative professional team discussing a collaborative project"/><div className="feature-copy"><Eyebrow>Work with us</Eyebrow><h2>Connect education with opportunity.</h2><p>Explore potential collaborations in workforce development, work-integrated learning and community referrals. Any formal relationship, financial arrangement or placement opportunity is subject to written approval and due diligence.</p><a href="#contact" className="btn btn-navy">Discuss a partnership <ArrowRight size={18}/></a></div></div></section><section className="section cream"><div className="container area-grid">{[['Community organizations','Explore potential referrals and pathways to programs.'],['Employers','Discuss relevant training needs and career development.'],['Clinical hosts','Explore supervised learning opportunities in approved settings.'],['Educational collaborations','Consider shared projects, course pathways and outreach.']].map(([t,c])=><article className="area-tile" key={t}><Users size={30}/><h3>{t}</h3><p>{c}</p></article>)}</div></section></>;
}
function Policies() {
    return <><PageHero kicker="Institutional policies" title="College policies and procedures.">Our policies govern the conduct, rights and responsibilities of members of the College community.</PageHero>
      <section className="section"><div className="container narrow">
        <article className="service-card"><ShieldCheck size={32}/><h2>Sexual violence and harassment policy</h2><p>Learn about the College's commitment to a safe learning environment, reporting procedures, supports and accommodations.</p><a href="#policy/sexual-violence-and-harassment" className="btn btn-navy">Read the policy <ArrowRight size={18}/></a></article>
        <div className="inform-note"><BookOpen size={22}/><p>Additional policies will be published here as they are adopted. For questions about College policies, contact the Student Services Administrator at <a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a>.</p></div>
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
    return <><PageHero kicker="Admissions Office" title="Write to the College.">We read every enquiry personally. If you are considering any of our programmes, or would like to arrange a visit, please write to us using the form below or reach us directly by telephone.</PageHero>
      <section className="section"><div className="container admissions-layout">
        <div className="enquiry-box"><Eyebrow>Admissions Office</Eyebrow><h2>Send an enquiry</h2><EnquiryForm/></div>
        <div>
          <div className="contact-card"><Eyebrow>Reach Us Directly</Eyebrow><h2>Mississauga College of Technology</h2>
            <div><span><strong>Telephone</strong><br/><a href="tel:+19052328626">+1 (905) 232-8626</a></span></div>
            <div><span><strong>Email</strong><br/><a href="mailto:info@mississaugacollege.com">info@mississaugacollege.com</a></span></div>
            <div><span><strong>Campus</strong><br/>Mississauga, Ontario, Greater Toronto Area</span></div>
            <div><span><strong>Office Hours</strong><br/>Monday to Friday · 9:00 am to 6:00 pm<br/>Saturday · by appointment</span></div>
            <div><span><strong>Accreditations</strong><br/>Certified Ontario Career College by the Ontario Ministry of Education. Authorised Pearson VUE and IELTS testing centre. Registered as a career college under the Ontario Career Colleges Act, 2005.</span></div>
          </div>
          <figure className="contact-figure"><Photo src={photos.advising} alt="Illustrative advising conversation beside a laptop and notebook" lazy={false}/><figcaption>Illustrative photography</figcaption></figure>
        </div>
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
