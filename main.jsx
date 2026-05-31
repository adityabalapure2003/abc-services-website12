import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Building2, Factory, Gauge, Layers3, Mail, MapPin, Phone, ShieldCheck, Users, Wrench, CheckCircle2, CircleDotDashed, Cpu, MoveUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './style.css';

const services = [
  ['Pipe Stress Analysis', Gauge, 'Stress analysis and flexibility studies for critical process piping systems under sustained, thermal, occasional and operating loads.'],
  ['Pipe Support Engineering', Wrench, 'Support selection, spring support design, support optimization and practical support solutions for plant piping systems.'],
  ['Piping Engineering', Layers3, 'Piping layout review, design verification, routing support, isometric review and engineering support for process plants.'],
  ['Plant Design Support', Factory, 'Engineering assistance for 3D plant design, interdisciplinary coordination, model review and project documentation.'],
  ['Project Engineering Support', Building2, 'Technical coordination, engineering review, design support and project execution assistance for industrial clients.'],
  ['Specialist Technical Consulting', ShieldCheck, 'Independent technical consultancy for process piping systems, design checks, troubleshooting and engineering decision support.'],
];
const industries = ['Oil & Gas','Refineries','Petrochemical','Chemical Plants','Power','Energy','Process Industries','Industrial Manufacturing'];
const capabilities = ['Process piping systems','Critical line stress evaluation','Equipment nozzle load review','Thermal expansion analysis','Pipe support optimization','Brownfield modification support','Engineering documentation','Interdisciplinary design coordination'];
const projects = [
  ['Chemical Manufacturing Facility','Specialist consultancy support for pipe stress analysis and support of process piping systems.'],
  ['Process Piping Systems','Engineering review and technical consulting for piping flexibility, support requirements and critical line evaluation.'],
  ['Brownfield Plant Modifications','Support for plant piping modifications, layout review and engineering decision support in existing industrial facilities.'],
];
const software = ['CAESAR II','AutoPIPE','PDMS','E3D','SP3D','Navisworks','AutoCAD','MS Office'];
const stats = [['30+','Years of industry experience'],['6+','Core engineering service areas'],['8+','Industries and process sectors']];
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .6 } } };

function Logo(){return <div className="logo"><span>ABC</span><i /></div>}
function SectionTitle({eyebrow,title,subtitle,light}){return <div className="section-title"><p>{eyebrow}</p><h2 className={light?'light':''}>{title}</h2>{subtitle&&<span className={light?'muted-light':'muted'}>{subtitle}</span>}</div>}

function App(){
 return <div>
  <header><div className="nav"><a className="brand" href="#"><Logo/><div><b>ABC Services</b><small>Piping, Stress & Process Engineering Consultants</small></div></a><nav><a href="#services">Services</a><a href="#industries">Industries</a><a href="#projects">Projects</a><a href="#team">Team</a><a className="btn small" href="#contact">Contact</a></nav></div></header>
  <main>
   <section className="hero"><div className="mesh"></div><div className="grid-bg"></div><div className="hero-inner">
    <motion.div initial="hidden" animate="show" variants={fadeUp}><div className="pill"><span></span>Specialist Engineering Consulting</div><h1>Engineering confidence into every piping system.</h1><p>ABC Services provides specialist consulting in pipe stress analysis, pipe support engineering, piping engineering and project support for industrial and process plant projects.</p><div className="actions"><a className="btn" href="#contact">Request Consultation <ArrowRight size={18}/></a><a className="btn ghost" href="#services">Explore Capabilities</a></div><div className="chips"><span>Pipe Stress</span><span>Supports</span><span>Piping</span></div></motion.div>
    <motion.div className="console" initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{duration:.8}}><div className="console-head"><div><small>Engineering Console</small><b>Process Piping Review</b></div><CircleDotDashed className="spin"/></div><div className="pipe-visual"><div className="pipe a"></div><div className="pipe b"></div><em>Stress • Supports • Layout</em></div>{capabilities.slice(0,5).map(x=><div className="check" key={x}><CheckCircle2 size={18}/>{x}</div>)}</motion.div>
   </div></section>
   <section id="services" className="light-section"><div className="wrap"><SectionTitle eyebrow="Services" title="Specialized engineering services for process industries" subtitle="ABC Services supports clients with practical engineering solutions across piping, stress, support and project engineering requirements."/><div className="cards">{services.map(([t,Icon,txt])=><motion.div className="card" initial="hidden" whileInView="show" viewport={{once:true}} variants={fadeUp} key={t}><Icon/><h3>{t}</h3><p>{txt}</p></motion.div>)}</div></div></section>
   <section id="industries"><div className="wrap two"><SectionTitle eyebrow="Industries" title="Built for industrial and process plant environments" subtitle="The company is positioned to serve engineering requirements across sectors where piping reliability, safe operation and technical accuracy matter."/><div className="industry-grid">{industries.map(i=><div className="industry" key={i}>{i}<MoveUpRight size={18}/></div>)}</div></div></section>
   <section className="dark"><div className="wrap two"><SectionTitle light eyebrow="About ABC Services" title="A consulting firm focused on dependable engineering delivery"/><div className="copy"><p>ABC Services is an engineering consulting company providing specialized solutions in pipe stress analysis, pipe support engineering, piping engineering and process plant project support.</p><p>The company supports industrial clients with technical consulting, engineering review, design support and practical solutions for process piping systems used in demanding plant environments.</p></div></div></section>
   <section className="light-section"><div className="wrap stats">{stats.map(([v,l])=><div className="stat" key={l}><b>{v}</b><span>{l}</span></div>)}</div></section>
   <section id="projects" className="dark"><div className="wrap two"><SectionTitle light eyebrow="Project Experience" title="Specialist consulting for process piping systems" subtitle="ABC Services supports clients through technical consulting assignments involving pipe stress analysis, support engineering, piping flexibility review and process plant engineering support."/><div>{projects.map(([t,s])=><div className="project" key={t}><small>Selected Assignment</small><h3>{t}</h3><p>{s}</p></div>)}</div></div></section>
   <section><div className="wrap two"><SectionTitle eyebrow="Why ABC Services" title="Engineering support built around technical clarity and project reliability" subtitle="ABC Services is positioned as a specialist consulting partner for clients that need reliable piping, stress and support engineering inputs."/><div className="why">{['Specialized focus on piping stress and support engineering','Practical project-oriented engineering approach','Experience with industrial and process plant environments','Clear documentation and technical communication'].map(x=><div key={x}><CheckCircle2/> {x}</div>)}</div></div></section>
   <section className="light-section"><div className="wrap"><SectionTitle eyebrow="Software Exposure" title="Engineering software and technical tools" subtitle="ABC Services can support assignments involving commonly used engineering design, modelling, review and piping stress analysis tools."/><div className="software">{software.map(s=><div key={s}><Cpu size={22}/><b>{s}</b></div>)}</div></div></section>
   <section id="team" className="light-section"><div className="wrap"><SectionTitle eyebrow="Leadership Team" title="Meet the team behind ABC Services" subtitle="ABC Services is led by a team focused on building a professional engineering consulting company with strong technical capability and client-focused delivery."/><div className="team"><div><Users/><h3>Aditya Balapure</h3><p>Leadership Team</p></div><div><Users/><h3>Rajesh Balapure</h3><p>Leadership Team</p></div></div></div></section>
   <section id="contact"><div className="wrap"><div className="contact"><div><small>Contact</small><h2>Discuss your engineering requirement</h2><p>Contact ABC Services for piping stress analysis, pipe support engineering, piping design review or industrial project engineering support.</p></div><div className="contact-card"><p><Mail/> contact@abcservices.in</p><p><Phone/> +91 XXXXX XXXXX</p><p><MapPin/> Maharashtra, India</p><a className="btn" href="mailto:contact@abcservices.in">Send Enquiry <ArrowRight size={18}/></a></div></div></div></section>
  </main><footer>© {new Date().getFullYear()} ABC Services. All rights reserved.</footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
