export type Area = 'Healthcare' | 'Technology' | 'Business & Career' | 'Academic Upgrading';
export type Program = {
    code: string;
    slug: string;
    name: string;
    area: Area;
    type: 'Vocational' | 'Non-vocational';
    description: string;
    hours: number;
    format: string;
    credential: string;
    intake: string;
    tuition: number;
    feeNote: string;
    image: string;
    highlights: string[];
    curriculum: string[];
    audience: string;
    outcomes: string;
    caveat?: string;
};
export const collegeUrl = 'https://mississaugacollege.com';
export const asset = (file: string) => import.meta.env.BASE_URL + 'media/' + file;
export const photos = {
    campus: asset('college-hero-0.webp'),
    psw: asset('college-program-1.webp'),
    data: asset('college-course-2.webp'),
    prep: asset('college-course-3.webp'),
    math: asset('college-course-4.webp'),
    team: asset('photo-1521737711867-e3b97375f902.webp'),
    learners: asset('photo-1522202176988-66273c2fd55f.webp'),
    advising: asset('photo-1517245386807-bb43f82c33c4.webp'),
    workplace: asset('photo-1542744173-8e7e53415bb0.webp'),
};
export const areas: Area[] = ['Healthcare', 'Technology', 'Business & Career', 'Academic Upgrading'];
const completion = 'Certificate of Completion';
const baseFormat = 'In person · Mississauga';
const virtual = 'In person · Virtual lab access';
const recurring = 'Every 8 weeks';
const instalments = 'Ask admissions about instalment plans and total costs.';

export const programs: Program[] = [
    {
        code: 'V-01', slug: 'personal-support-worker', name: 'Personal Support Worker (PSW)', area: 'Healthcare', type: 'Vocational',
        description: 'The Personal Support Worker program is the College’s flagship vocational program, delivered in alignment with the National Association of Career Colleges (NACC) curriculum and the Ontario Personal Support Worker Training Standard (January 2022). Across fourteen modules of theory, supervised laboratory practice, and clinical placement, students prepare to provide compassionate, person-centred support to clients of all ages, including those experiencing cognitive impairment, physical disability, palliative needs, and complex mental health challenges. Graduates sit the NACC certification examination and prepare for employment across Ontario’s long-term care, home care, retirement, hospital, and community sectors.',
        hours: 700, format: 'In person · Weekday and weekend cohorts', credential: 'Personal Support Worker Certificate (NACC) · Ontario PSW Registry-eligible', intake: 'Every 8 weeks · 18 seats per cohort (listed)', tuition: 6800,
        feeNote: 'Listed tuition only. Ask about all fees, payment terms and eligibility; no funding is guaranteed.',
        image: photos.psw,
        highlights: ['NACC-Aligned Curriculum: fourteen modules built on the National Association of Career Colleges curriculum and the 2022 Ontario PSW Training Standard', 'Compassionate, Person-Centred: care for clients across the lifespan, including dementia, palliative, and complex mental health needs', 'Hospital-Grade Simulation Lab: practise transfers, vitals, and ADL care on clinical mannequins before placement', 'Cohorts Capped at Eighteen: one-to-one feedback during clinical skill checks and exam preparation'],
        curriculum: ['1. Support worker responsibilities, ethical practice and scope of work', '2. Canadian healthcare systems, care settings and accountability', '3. Core care concepts, inclusive practice and the lifespan', '4. Communication, professional boundaries and documentation', '5. Daily living support, hygiene, nutrition and dignity', '6. Household support, safe movement and infection control', '7. Family, caregiver and respite support', '8. Older adult care, mobility and aging', '9. Palliative support, comfort and loss', '10. Community-based care and home safety', '11. Long-term care and retirement settings', '12. Hospital and acute-care teamwork', '13. Dementia care and Gentle Persuasive Approaches', '14. Mental health, cognitive and behavioural conditions', 'Clinical: simulation assessments, supervised placement and NACC exam preparation'],
        audience: 'Career changers, recent school graduates, newcomers with caregiving experience and internationally educated healthcare workers exploring PSW training.',
        outcomes: 'Develop core caregiving, documentation, safety and communication competencies for long-term care, community, retirement and hospital contexts. Examination, registration and employment outcomes depend on meeting the applicable requirements.',
        caveat: 'Published format is in person. Confirm the approved program location, intake, placement terms and credential requirements with admissions before applying.',
    },
    {
        code: 'N-01', slug: 'big-data-etl-testing', name: 'Big Data & ETL Testing', area: 'Technology', type: 'Non-vocational',
        description: 'Explore data quality engineering from source-to-target checks and reconciliation to testing distributed and cloud pipelines. The listed course spans eight weeks.',
        hours: 35, format: baseFormat, credential: completion, intake: 'Every 6 weeks', tuition: 1980, feeNote: instalments, image: photos.data,
        highlights: ['Hands-on Hadoop, Hive, Spark and Azure lab concepts', 'Practice with SQL and automated data validation', 'Portfolio case studies and interview preparation'],
        curriculum: ['Data quality strategy, ETL and warehouse architecture', 'SQL reconciliation, transformation checks and schema testing', 'Hadoop, HDFS, Spark, Hive and Kafka pipeline testing', 'Python/Pytest automation, CI/CD, defects and delivery'],
        audience: 'QA practitioners, computing and statistics graduates, and newcomers seeking data-quality skills.',
        outcomes: 'Create an ETL test strategy, automated validation suite and reconciliation portfolio.',
    },
    {
        code: 'N-02', slug: 'psw-nacc-prep', name: 'PSW · NACC Exam Prep', area: 'Healthcare', type: 'Non-vocational',
        description: 'A review course for learners who have completed appropriate PSW training and are preparing for the NACC assessment. It is distinct from the full PSW vocational certificate.',
        hours: 35, format: baseFormat, credential: 'NACC Certification examination readiness', intake: 'Monthly', tuition: 1890, feeNote: 'Ask about the listed early-registration discount and payment plans.', image: photos.prep,
        highlights: ['Theory review and simulated care skills', 'Timed mock examinations with feedback', 'Exam strategy and individual readiness review'],
        curriculum: ['Scope of practice, ethics and care documentation', 'Mobility, daily living skills and infection prevention', 'Clinical practice refresh, palliative and dementia care', 'Mock assessments, error review and exam coaching'],
        audience: 'Appropriately qualified PSW graduates preparing to sit the examination.',
        outcomes: 'Refresh skills and improve preparedness for the exam; completion does not itself grant certification.',
    },
    {
        code: 'N-03', slug: 'ged-math-prep', name: 'GED Math Preparation', area: 'Academic Upgrading', type: 'Non-vocational',
        description: 'Strengthen mathematical reasoning through adult-focused instruction, starting with numeracy and progressing to algebra, geometry, data analysis and timed practice.',
        hours: 38, format: 'In person · Optional live virtual sessions', credential: 'GED Mathematical Reasoning readiness', intake: recurring, tuition: 880, feeNote: 'Ask about flexible payments and current exam arrangements.', image: photos.math,
        highlights: ['Diagnostic assessment and supportive learning', 'Arithmetic, algebra and data skills', 'Timed practice and test strategies'],
        curriculum: ['Fractions, percentages, ratios and word problems', 'Linear equations, functions, graphs and quadratics', 'Geometry, measurement, statistics and probability', 'Calculator use, pacing and practice assessments'],
        audience: 'Adult learners returning to education, newcomers and individuals strengthening foundational mathematics.',
        outcomes: 'Build confidence in foundational mathematics and assessment techniques.',
        caveat: 'This is the course name published by the College. Confirm which current Ontario high-school equivalency assessment the curriculum prepares students for and what examinations are actually available.',
    },
    {
        code: 'N-04', slug: 'career-fundamentals', name: 'Career Fundamentals', area: 'Business & Career', type: 'Non-vocational',
        description: 'Develop workplace communication, interviewing, résumé preparation and professional readiness for entry into the Canadian labour market.',
        hours: 32, format: 'In person · Optional hybrid', credential: completion, intake: 'Monthly', tuition: 480, feeNote: 'Evening classes and payment options listed.', image: photos.team,
        highlights: ['Résumé and LinkedIn development', 'Practice interviews and feedback', 'Personal career planning'],
        curriculum: ['Skills audit, GTA labour-market research and goals', 'Résumé writing, ATS awareness and LinkedIn', 'Behavioural interviewing and workplace communication', 'Mock interview panel and 30-60-90 day action plan'],
        audience: 'Newcomers, recent graduates and people returning to employment.',
        outcomes: 'Create a professional job-search profile and an actionable employment plan.',
    },
    {
        code: 'N-05', slug: 'comptia-a-plus', name: 'CompTIA A+ Certification', area: 'Technology', type: 'Non-vocational',
        description: 'Prepare for IT support work through practical hardware, networking, operating-system, security and troubleshooting instruction.',
        hours: 38, format: baseFormat, credential: 'CompTIA A+ examination readiness', intake: recurring, tuition: 1690, feeNote: 'Exam vouchers are extra.', image: asset('photo-1518770660439-4636190af475.webp'),
        highlights: ['Hands-on hardware labs', 'Preparation for the two core examinations', 'Testing-centre guidance'],
        curriculum: ['PC components, networks, mobile and cloud fundamentals', 'Hardware and network troubleshooting, printers and peripherals', 'Windows, macOS, Linux and mobile operating systems', 'Security, scripting and IT operations'],
        audience: 'Aspiring IT support technicians, help-desk professionals and career changers.',
        outcomes: 'Build practical technical troubleshooting skills and exam readiness.',
        caveat: 'Confirm the current CompTIA exam objectives and voucher requirements before enrollment; exam versions change.',
    },
    {
        code: 'N-06', slug: 'data-warehousing', name: 'Data Warehousing', area: 'Technology', type: 'Non-vocational',
        description: 'Study data architecture, dimensional modelling and implementation across modern cloud warehouse platforms.',
        hours: 35, format: virtual, credential: completion, intake: recurring, tuition: 1980, feeNote: instalments, image: asset('photo-1551288049-bebda4e38f71.webp'),
        highlights: ['Kimball and Inmon approaches', 'Snowflake, BigQuery and Redshift lab concepts', 'Source-to-dashboard mini-project'],
        curriculum: ['Warehouse, lake and lakehouse patterns; dimensional schemas', 'Slowly changing and conformed dimensions', 'Cloud warehouse architectures', 'Pipeline orchestration, quality checks and stewardship'],
        audience: 'Data and analytics engineers, BI developers and software practitioners.',
        outcomes: 'Design dimensional models and assemble a small end-to-end analytics project.',
    },
    {
        code: 'N-07', slug: 'itil-foundation', name: 'ITIL Foundation', area: 'Technology', type: 'Non-vocational',
        description: 'Learn how service management connects IT operations to business needs through case studies and assessment practice.',
        hours: 40, format: 'In person · Evening cohorts', credential: 'ITIL 4 Foundation examination readiness', intake: 'Every 6 weeks', tuition: 1290, feeNote: 'Exam voucher is extra.', image: asset('photo-1497366216548-37526070297c.webp'),
        highlights: ['Service management framework', 'Enterprise case studies', 'Timed practice papers'],
        curriculum: ['Service value, stakeholders and four dimensions', 'Value chain, governance and improvement', 'Incident, change and service request practices', 'Practice papers and examination readiness'],
        audience: 'IT support staff, business analysts, project managers and service desk leaders.',
        outcomes: 'Apply service management concepts and prepare for the listed foundation examination.',
        caveat: 'Confirm the current examination version with admissions.',
    },
    {
        code: 'N-08', slug: 'linux-unix', name: 'Linux / Unix Administration', area: 'Technology', type: 'Non-vocational',
        description: 'Gain practical command-line, systems administration, scripting and automation skills for cloud, DevOps and data roles.',
        hours: 40, format: virtual, credential: completion, intake: recurring, tuition: 1690, feeNote: instalments, image: asset('photo-1629654297299-c8506221ca97.webp'),
        highlights: ['Debian/Ubuntu and RHEL/CentOS conventions', 'Shell scripting and hands-on practice', 'Server administration capstone'],
        curriculum: ['Filesystems, permissions, processes and redirection', 'Users, package managers and systemd services', 'Network administration, SSH, disks and filesystems', 'Bash automation, scheduling and server-hardening project'],
        audience: 'Aspiring DevOps, cloud and data engineers and developers.',
        outcomes: 'Build confidence managing Linux environments and documenting automation tasks.',
    },
    {
        code: 'N-09', slug: 'management-essentials', name: 'Management Essentials', area: 'Business & Career', type: 'Non-vocational',
        description: 'Learn how to lead people, plan work, give feedback and manage team performance through role-play and cases.',
        hours: 40, format: 'In person · Evening cohorts', credential: completion, intake: 'Every 6 weeks', tuition: 980, feeNote: 'Group rates listed; confirm pricing.', image: asset('photo-1552581234-26160f608093.webp'),
        highlights: ['Practitioner-led case work', 'Feedback and performance conversations', 'First 90 days leadership plan'],
        curriculum: ['Manager mindset, delegation and trust', 'Feedback, coaching and difficult conversations', 'Goals, planning and productive meetings', 'Performance reviews and one-to-ones', 'Psychological safety, inclusion and conflict', 'Stakeholder map and 90-day action plan'],
        audience: 'New and aspiring managers and small-business leaders.',
        outcomes: 'Develop a practical team leadership toolkit and management action plan.',
    },
    {
        code: 'N-10', slug: 'microsoft-suite', name: 'Microsoft Office Productivity', area: 'Business & Career', type: 'Non-vocational',
        description: 'Use Microsoft 365 confidently to create spreadsheets, professional documents and presentations for the workplace.',
        hours: 40, format: 'In person · Optional live virtual sessions', credential: completion, intake: 'Every 4 weeks', tuition: 690, feeNote: 'Evening or weekend cohorts listed.', image: asset('photo-1496171367470-9ed9a91ea931.webp'),
        highlights: ['Excel analysis and Power Query introduction', 'Professional Word documents', 'Accessible presentation design'],
        curriculum: ['Excel formatting, references, formulas and tables', 'Lookup functions, PivotTables, charts and slicers', 'Conditional formatting, Power Query and workbook care', 'Word styles, page structure, mail merge and review', 'PowerPoint story, design, accessibility and rehearsal'],
        audience: 'Administrative professionals, newcomers and learners strengthening office software skills.',
        outcomes: 'Create useful workplace spreadsheets, documents and slide decks.',
    },
    {
        code: 'N-11', slug: 'oracle-database', name: 'Oracle Database Essentials', area: 'Technology', type: 'Non-vocational',
        description: 'Study Oracle SQL, PL/SQL and foundational database administration using practical Oracle XE labs.',
        hours: 40, format: virtual, credential: completion, intake: recurring, tuition: 1890, feeNote: instalments, image: asset('photo-1544383835-bda2bc66a55d.webp'),
        highlights: ['Oracle XE practice', 'SQL and PL/SQL', 'Database administration fundamentals'],
        curriculum: ['SQL selection, joins, aggregation and subqueries', 'Window functions, hierarchical queries and performance basics', 'PL/SQL procedures, packages, cursors and exceptions', 'Privileges, storage, backups and tuning fundamentals'],
        audience: 'Data analysts, aspiring data and QA engineers, and application developers.',
        outcomes: 'Write database queries and programs and understand operational database tasks.',
    },
    {
        code: 'N-12', slug: 'programming-languages', name: 'Programming Foundations', area: 'Technology', type: 'Non-vocational',
        description: 'Develop structured problem-solving in Python and Java, with practice in debugging, testing and building a final project.',
        hours: 40, format: virtual, credential: completion, intake: 'Every 10 weeks', tuition: 1990, feeNote: instalments, image: asset('photo-1515879218367-8466d910aaa4.webp'),
        highlights: ['Python and Java instruction', 'Pair programming', 'Career-relevant capstone'],
        curriculum: ['Variables, functions, control flow, debugging and testing', 'Python standard library, files, requests and JSON', 'Java objects, collections, streams and console applications', 'Choose a language for capstone design and presentation'],
        audience: 'Career changers, STEM graduates and self-taught programmers.',
        outcomes: 'Write, test and review small applications and produce a project for a portfolio.',
    },
    {
        code: 'N-13', slug: 'sap-essentials', name: 'SAP Essentials', area: 'Business & Career', type: 'Non-vocational',
        description: 'Explore business processes and navigation in SAP, including finance, controlling, sales and materials management.',
        hours: 35, format: 'In person · Sandbox access', credential: completion, intake: recurring, tuition: 1490, feeNote: instalments, image: asset('photo-1454165804606-c3d57bc86b40.webp'),
        highlights: ['Business-first SAP navigation', 'Sandbox exercises', 'FI, CO, MM and SD module overview'],
        curriculum: ['SAP interface, transactions, master data and reporting', 'Finance and controlling, AP/AR and cost centres', 'Procure-to-pay and order-to-cash', 'Cross-module workflows and reporting needs'],
        audience: 'Finance, operations, supply-chain and business analysis professionals.',
        outcomes: 'Understand SAP-supported business processes and common module interactions.',
    },
    {
        code: 'N-14', slug: 'system-analysis-design', name: 'Systems Analysis & Design', area: 'Technology', type: 'Non-vocational',
        description: 'Translate business needs into testable technical specifications through stakeholder discovery, modelling and requirements work.',
        hours: 35, format: 'In person · Evening cohorts', credential: completion, intake: recurring, tuition: 1490, feeNote: 'Group rates listed; confirm pricing.', image: photos.workplace,
        highlights: ['BPMN, ERDs and practical requirements', 'Group analysis capstone', 'Bridge between business and software'],
        curriculum: ['Stakeholder discovery, interviews and current-state analysis', 'BPMN, entity relationships and data dictionaries', 'Use cases, user stories and acceptance criteria', 'Group specification project and presentation'],
        audience: 'Aspiring business analysts, junior product managers, engineers and business owners.',
        outcomes: 'Produce a stakeholder map, process and data models, and a testable specification.',
    },
];

export const timeline = [
    ['2012', 'Founding', 'The College is established in Mississauga as a certified Ontario Career College by the Ontario Ministry of Education.'],
    ['2015', 'Pearson VUE Authorisation', 'We become an authorised Pearson VUE testing centre, hosting professional certification examinations on-site.'],
    ['2017', 'IELTS Partnership', 'Our premises are accredited as an IELTS testing centre, serving language-learners across Peel.'],
    ['2019', 'Big Data Programme Launch', 'We introduce our flagship ETL / Big Data Testing Training Programme, developed with industry practitioners.'],
    ['2024', 'PSW Programme Launch', 'Our NACC Personal Support Worker preparation programme joins the catalogue in response to regional demand.'],
    ['2026', 'Phase I Redesign', 'The College consolidates its offering into three flagship programmes and launches a renewed identity.'],
];
export const money = (amount: number) => new Intl.NumberFormat('en-CA', {style: 'currency', currency: 'CAD', maximumFractionDigits: 0}).format(amount);
