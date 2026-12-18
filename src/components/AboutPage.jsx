import { motion } from 'framer-motion';
import { ArrowRight, Cloud, Compass, Cpu, Eye, Handshake, Heart, Lightbulb, Lock, ShieldCheck, Target, Workflow } from 'lucide-react';
import teamworkImage from '../assests/img/Build, Innovate, Grow Teamwork.png';
import officeWorkspaceImage from '../assests/img/Collaborative Teamwork in a Modern Office.png';
import officeCollaborationImage from '../assests/img/Collaborative Tech Office in Action.png';

const IMG_SYSTEM = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80';
const IMG_TEAM = teamworkImage;
const IMG_DESK = officeWorkspaceImage;
const IMG_MEETING = officeCollaborationImage;
const accent = 'linear-gradient(135deg, #000741 0%, #2857b8 100%)';

const principles = [
  { icon: Eye, title: 'Our Vision', text: 'To be a trusted technology partner for organizations building secure, efficient and well-governed digital operations.' },
  { icon: Target, title: 'Our Mission', text: 'To help organizations solve business and technology challenges through practical implementation, clear advice and responsible management of technology and risk.' },
  { icon: Heart, title: 'Why EDRISYNC', text: 'Practical recommendations, clearly defined solutions and an approach that connects technology delivery with business needs, cybersecurity and governance.' },
];
const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We communicate honestly, give straightforward advice and stand by our commitments.' },
  { icon: Lightbulb, title: 'Practicality', text: 'We recommend solutions based on actual business needs, available resources and operational realities.' },
  { icon: Handshake, title: 'Accountability', text: 'We take responsibility for our work, communicate clearly and respect agreed scopes and expectations.' },
  { icon: Lock, title: 'Security and Responsibility', text: 'We consider the protection of information, systems and business operations in the solutions we deliver.' },
  { icon: Heart, title: 'Collaboration', text: 'We work with clients, their teams and trusted partners to achieve agreed outcomes.' },
  { icon: Compass, title: 'Continuous Improvement', text: 'We keep learning, reviewing and improving how we work and the solutions we provide.' },
];
const capabilities = [
  { icon: Workflow, title: 'Improve business operations', text: 'Digitize processes, reduce manual work and introduce automation.' },
  { icon: Lock, title: 'Strengthen cybersecurity', text: 'Assess security risks, protect systems and information, and improve threat detection and response.' },
  { icon: ShieldCheck, title: 'Improve governance and compliance', text: 'Establish appropriate IT controls, manage technology risks and support compliance requirements.' },
  { icon: Cloud, title: 'Get more from Microsoft and cloud', text: 'Deploy, configure, secure and manage Microsoft 365 and related cloud services.' },
  { icon: Cpu, title: 'Modernize IT infrastructure', text: 'Improve networks, systems, infrastructure reliability and ongoing IT operations.' },
  { icon: Compass, title: 'Make better technology decisions', text: 'Provide independent advice on technology choices, investments and implementation.' },
  { icon: Handshake, title: 'Connect business systems', text: 'Support the adoption of business applications, integrations and API-based services.' },
];
const process = [
  { number: '01', title: 'Understand', text: 'We learn about your business, existing technology, operational challenges and objectives.' },
  { number: '02', title: 'Recommend', text: 'We identify suitable solutions, explain the options and clarify the scope, risks and expected requirements.' },
  { number: '03', title: 'Implement', text: 'We deliver or coordinate the agreed work, including configuration, deployment, documentation and knowledge transfer where applicable.' },
  { number: '04', title: 'Support and Improve', text: 'We provide agreed support, review how solutions are performing and identify opportunities for improvement.' },
];
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.55, delay } });

function IntroCard({ item, index, dark = false }) {
  const Icon = item.icon;
  return <motion.article {...fade(index * 0.07)} className={`rounded-[1.5rem] p-7 ${dark ? 'border border-white/[.12] bg-white/[.08]' : 'border border-slate-950/[.07] bg-white shadow-[0_12px_30px_rgba(4,7,32,.04)]'}`}><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: accent }}><Icon className="h-6 w-6 text-white" /></div><h3 className={`text-xl font-semibold ${dark ? 'text-white' : ''}`}>{item.title}</h3><p className={`mt-3 leading-7 ${dark ? 'text-sm text-slate-300' : 'text-slate-600'}`}>{item.text}</p></motion.article>;
}

export default function AboutPage({ onCareers }) {
  return <div className="min-h-screen bg-[#f7f9fd] text-[#000741]">
    <header className="relative overflow-hidden bg-[#000741] px-6 pb-24 pt-32 lg:pb-32"><div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 70% 0%, rgba(177,182,206,.22), transparent 58%)' }} /><div className="relative grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20"><div className="text-center lg:text-left"><motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 text-[10px] font-semibold uppercase tracking-[.3em] text-[#B1B6CE]">About EDRISYNC</motion.p><motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 }} className="text-4xl font-light leading-[1.08] text-white sm:text-5xl lg:text-[4.25rem]">The pulse of <span className="text-[#B1B6CE]">digital evolution.</span></motion.h1><motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }} className="mx-auto mt-7 max-w-lg text-[15px] leading-7 text-slate-300 lg:mx-0">EDRISYNC is a business technology and advisory company helping organizations improve the way they operate, manage technology and protect their digital environments.</motion.p></div><motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .15 }} className="relative"><div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-3 shadow-[0_24px_60px_rgba(0,0,0,.32)]"><img src={IMG_SYSTEM} alt="Technology analytics dashboard" className="h-[22rem] w-full rounded-2xl object-cover sm:h-[30rem]" /></div><div className="absolute -bottom-8 -left-5 w-44 overflow-hidden rounded-2xl border-4 border-white/80 bg-white p-1 shadow-[0_16px_35px_rgba(0,0,0,.28)] sm:-left-10 sm:w-52"><img src={IMG_TEAM} alt="Team collaborating" className="h-28 w-full rounded-xl object-cover sm:h-36" /></div></motion.div></div></header>

    <section className="py-24"><div className="mx-auto w-full max-w-[1300px] px-6 sm:px-8 lg:px-10"><div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10"><motion.div {...fade()} className="lg:pr-10"><p className="text-xs font-medium uppercase tracking-[.3em] text-[#087fd1]">Who we are</p><div className="mb-6 mt-3 h-1 w-12 rounded-full" style={{ background: accent }} /><h2 className="text-3xl font-light leading-tight sm:text-4xl">Business technology that works in the real world.</h2><p className="mt-6 text-[15px] leading-7 text-slate-600">We work across digital transformation, cybersecurity, governance, Microsoft and cloud solutions, IT infrastructure, technology advisory and business systems.</p><p className="mt-4 text-[15px] leading-7 text-slate-600">Our focus is simple: understand the organization’s needs, identify what needs to improve and deliver practical technology solutions that make a measurable difference.</p></motion.div><motion.div {...fade(.12)} className="grid grid-cols-2 gap-4"><div className="overflow-hidden rounded-[1.5rem] shadow-[0_20px_48px_rgba(4,7,32,.16)]"><img src={IMG_DESK} alt="Technology-enabled workspace" className="h-[260px] w-full object-cover" /></div><div className="mt-10 overflow-hidden rounded-[1.5rem] shadow-[0_20px_48px_rgba(4,7,32,.16)]"><img src={IMG_MEETING} alt="Business meeting" className="h-[260px] w-full object-cover" /></div></motion.div></div></div></section>

    <section className="bg-white px-6 py-24"><div className="w-full"><div className="mb-14 max-w-2xl"><p className="text-xs font-medium uppercase tracking-[.3em] text-[#087fd1]">Purpose and perspective</p><h2 className="mt-3 text-3xl font-light leading-tight lg:text-4xl">Clear advice. Practical implementation. Responsible technology.</h2></div><div className="grid gap-6 md:grid-cols-3">{principles.map((item, index) => <IntroCard key={item.title} item={item} index={index} />)}</div></div></section>

    <section className="bg-[#000741] px-6 py-24"><div className="w-full"><div className="mb-14 text-center"><p className="text-xs font-medium uppercase tracking-[.3em] text-[#B1B6CE]">What drives us</p><h2 className="mt-3 text-3xl font-light text-white lg:text-4xl">Our core values</h2></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{values.map((item, index) => <IntroCard key={item.title} item={item} index={index} dark />)}</div></div></section>

    <section className="px-6 py-24"><div className="w-full"><div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div className="max-w-2xl"><p className="text-xs font-medium uppercase tracking-[.3em] text-[#087fd1]">What we do</p><h2 className="mt-3 text-3xl font-light lg:text-4xl">Technology support across your <span className="font-medium">digital operations.</span></h2></div><p className="max-w-sm text-sm leading-6 text-slate-500 lg:text-right">From advisory through implementation and ongoing improvement.</p></div><div className="grid gap-5 lg:grid-cols-2">{capabilities.map((item, index) => <IntroCard key={item.title} item={item} index={index} />)}</div></div></section>

    <section className="bg-white px-6 py-24"><div className="w-full"><div className="mb-14 text-center"><p className="text-xs font-medium uppercase tracking-[.3em] text-[#087fd1]">How we work</p><h2 className="mt-3 text-3xl font-light lg:text-4xl">A clear path from need to improvement.</h2></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{process.map((item, index) => <motion.article key={item.number} {...fade(index * .08)} className="rounded-[1.5rem] border border-slate-950/[.07] bg-[#f7f9fd] p-7"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></motion.article>)}</div></div></section>

    <section className="px-6 py-24"><div className="mx-auto w-full max-w-6xl"><motion.div {...fade(.1)} className="relative overflow-hidden rounded-[1.75rem] bg-[#000741] px-7 py-10 text-center shadow-[0_18px_44px_rgba(4,7,32,.16)] sm:px-10 lg:px-12 lg:py-12 lg:text-left"><div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(45% 100% at 100% 50%, rgba(8,127,209,.28), transparent 70%)' }} /><div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row"><div><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#87BEEA]">Careers at EdriSync</p><h3 className="mt-3 text-3xl font-light text-white sm:text-4xl">Ready to make an impact?</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Explore our open roles, learn what it is like to work with us, and apply for opportunities that match your skills.</p></div><button type="button" onClick={onCareers} className="inline-flex min-h-14 shrink-0 items-center gap-3 rounded-xl bg-[#087fd1] px-7 py-4 text-base font-semibold text-white shadow-[0_10px_24px_rgba(8,127,209,.28)] transition-colors hover:bg-[#2495df] focus:outline-none focus:ring-4 focus:ring-blue-300/40">Explore roles & apply <ArrowRight className="h-5 w-5" /></button></div></motion.div></div></section>

  </div>;
}
