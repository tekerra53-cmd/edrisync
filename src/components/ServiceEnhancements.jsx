import { motion } from 'framer-motion';
import { CheckCircle2, CircleHelp, Layers3, Route } from 'lucide-react';

const content = {
  'Digital Transformation': {
    challenges: ['Manual or inconsistent workflows', 'Information that is difficult to find or share', 'Repeated administrative work and approval delays'],
    supportTitle: 'Understanding digital transformation',
    support: 'Digital transformation is the practical improvement of how work moves through an organisation. It can involve refining a process before digitising it, connecting information between teams, or introducing automation where it reduces avoidable effort. The right starting point depends on the people, process and technology already in place.',
    technologies: ['Business process mapping', 'Microsoft Power Automate', 'Digital records management', 'Microsoft 365 collaboration'],
    approach: ['Understand current ways of working', 'Prioritise practical improvement opportunities', 'Implement and document agreed changes', 'Review adoption and refine the solution'],
    faqs: [['Where should digital transformation begin?', 'Start with a business process that creates unnecessary delay, duplication or poor visibility. A focused improvement can provide a useful foundation for wider change.'], ['Can existing systems be part of the solution?', 'Yes. The aim is to make better use of suitable existing technology before considering additional tools or system changes.']],
  },
  Cybersecurity: {
    challenges: ['Phishing, compromised accounts and suspicious logins', 'Limited visibility across identity, endpoints and email', 'Unclear priorities for security remediation and response'],
    supportTitle: 'Cybersecurity for modern businesses',
    support: 'Cybersecurity supports business continuity, information protection and customer confidence. Effective security connects protective technology with clear ownership, routine review and response arrangements that fit the organisation’s operating priorities.',
    technologies: ['Identity and access controls', 'Endpoint and email protection', 'Security monitoring and alert triage', 'Cloud security configuration'],
    approach: ['Assess the environment and relevant risks', 'Prioritise practical control improvements', 'Support implementation and response readiness', 'Review findings and improve over time'],
    faqs: [['What is the value of a security assessment?', 'It provides a structured view of the controls in place, the gaps that need attention and the order in which improvements may be considered.'], ['Does cybersecurity only involve technology?', 'No. Security also relies on clear processes, access responsibilities, user awareness and an agreed approach to handling incidents.']],
  },
  'GRC & Compliance': {
    challenges: ['Unclear control ownership and responsibilities', 'Risk information held in disconnected documents', 'Difficulty organising evidence for audits or reviews'],
    supportTitle: 'Practical governance, risk and compliance',
    support: 'Governance and compliance work best when they are connected to everyday business decisions. Clear roles, workable policies, visible risks and well-organised evidence help organisations manage obligations without creating unnecessary process.',
    technologies: ['Risk registers and treatment plans', 'Control and evidence mapping', 'Information classification', 'Business continuity documentation'],
    approach: ['Clarify responsibilities and applicable requirements', 'Assess risks, controls and evidence needs', 'Document agreed improvements and ownership', 'Track remediation and review effectiveness'],
    faqs: [['Does GRC work guarantee certification?', 'No. Advisory and implementation support can help improve readiness and control effectiveness; formal certification is determined independently.'], ['Why is data governance important?', 'It helps organisations understand how information is classified, accessed, retained and handled across business processes and technology services.']],
  },
  'Microsoft & Digital Workplace': {
    challenges: ['Microsoft capabilities that are underused or inconsistently configured', 'Collaboration and information sharing that lacks structure', 'Identity, email and endpoint controls that need strengthening'],
    supportTitle: 'A connected Microsoft cloud environment',
    support: 'Microsoft 365, Exchange, Entra ID, Defender, Sentinel, SharePoint and Teams can support productivity and security when they are configured around the way people work. A considered environment connects collaboration, identity, information handling and operational administration.',
    technologies: ['Microsoft 365 and Exchange Online', 'Microsoft Entra ID and Conditional Access', 'Microsoft Defender and Sentinel', 'SharePoint, Teams and Power Platform'],
    approach: ['Review the current tenant and business requirements', 'Set priorities for configuration, security and adoption', 'Implement agreed improvements with documentation', 'Support administration, review and optimisation'],
    faqs: [['Can Microsoft 365 be improved without a full migration?', 'Often, yes. Configuration, identity, collaboration and security improvements can be prioritised around the current tenant and licensing position.'], ['What does Microsoft environment optimisation involve?', 'It may involve reviewing administration, collaboration structures, access controls, security settings, adoption needs and the way services are used.']],
  },
  'IT Infrastructure': {
    challenges: ['Network or connectivity issues that affect day-to-day work', 'Inconsistent device, server or asset management', 'Unclear backup, recovery and support arrangements'],
    supportTitle: 'Modern IT infrastructure',
    support: 'Reliable infrastructure is the foundation for secure and consistent business operations. Networks, servers, endpoints, backup arrangements and support processes should be managed as connected parts of the organisation’s technology environment.',
    technologies: ['Network and wireless infrastructure', 'Server and Active Directory administration', 'Endpoint management and Intune', 'Backup, recovery and documentation'],
    approach: ['Review infrastructure, dependencies and current issues', 'Prioritise reliability, security and continuity needs', 'Coordinate agreed changes and documentation', 'Support maintenance and ongoing improvement'],
    faqs: [['What is an infrastructure review?', 'It is a structured review of relevant network, systems, endpoint, backup and support arrangements to identify practical improvement priorities.'], ['Does infrastructure work include business continuity?', 'It can include planning for backup, recovery and technology disruption so that responsibilities and recovery procedures are clearer.']],
  },
  'Technology Advisory': {
    challenges: ['Technology investments without a clear business case', 'Uncertain priorities across systems, infrastructure and risk', 'Difficulty comparing solutions, vendors or implementation options'],
    supportTitle: 'Strategic technology planning',
    support: 'Technology advisory helps organisations make decisions with a clear view of business priorities, current capability and operational constraints. It brings requirements, risk, cost and implementation considerations together before investment decisions are made.',
    technologies: ['Current-state assessments', 'Technology roadmaps', 'Requirements and solution evaluation', 'IT service and risk improvement planning'],
    approach: ['Understand business objectives and the current environment', 'Assess options, dependencies and relevant risks', 'Recommend a prioritised improvement path', 'Support planning, vendor coordination or implementation as agreed'],
    faqs: [['Can advisory support a procurement process?', 'Yes. It can help define requirements, review specifications, compare suitable options and support coordination without replacing the client’s approval process.'], ['What is a technology roadmap?', 'It is a prioritised view of improvement initiatives, dependencies and practical sequencing aligned to business objectives.']],
  },
  'Business Systems & APIs': {
    challenges: ['Business applications that do not exchange information reliably', 'Manual handoffs between systems and teams', 'Unclear responsibilities when onboarding a new system or API service'],
    supportTitle: 'Connected business systems',
    support: 'Connected systems can improve how information moves through business operations. EDRISYNC helps clients clarify use cases, coordinate adoption and document integration requirements so that providers, technical teams and business users have a shared understanding of the required outcome.',
    technologies: ['Business application configuration', 'API service onboarding', 'Workflow and data requirement documentation', 'Provider coordination and first-line support'],
    approach: ['Define the business use case and information needs', 'Clarify scope, stakeholders and provider responsibilities', 'Coordinate onboarding and agreed implementation activities', 'Document issues and support escalation where required'],
    faqs: [['Does this service include custom API development?', 'Core API development and custom integration are not included in the standard reseller and first-line support offering; such work requires an appropriately qualified implementation partner or client technical team.'], ['How does API adoption help a business?', 'It can support more predictable information exchange between systems when the use case, responsibilities, access and support arrangements are clearly defined.']],
  },
};

const justify = 'text-[15px] leading-7 text-slate-600 [text-align:justify] [text-align-last:left]';

export default function ServiceEnhancements({ serviceKey }) {
  const item = content[serviceKey];
  if (!item) return null;
  return <section className="service-enhancements bg-[#f7f9fd] px-6 py-20 lg:py-24">
    <div className="mx-auto max-w-6xl space-y-20">
      <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start"><motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><p className="text-xs font-semibold uppercase tracking-[.28em] text-[#087fd1]">Business context</p><h2 className="mt-4 text-3xl font-light leading-tight sm:text-4xl">{item.supportTitle}</h2></motion.div><motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .08 }}><p className={justify}>{item.support}</p><h3 className="mt-8 text-lg font-semibold text-[#000741]">Common challenges we help organisations address</h3><ul className="mt-4 space-y-3">{item.challenges.map((challenge) => <li key={challenge} className="flex gap-3 text-sm leading-6 text-slate-600"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087fd1]" /> <span className="[text-align:justify]">{challenge}</span></li>)}</ul></motion.div></div>
      <div className="grid gap-6 lg:grid-cols-2"><article className="rounded-[1.5rem] bg-[#000741] p-8 text-white"><Layers3 className="h-7 w-7 text-[#B1B6CE]" /><h2 className="mt-6 text-2xl font-light">Technologies and solutions</h2><p className="mt-3 text-sm leading-6 text-slate-300 [text-align:justify] [text-align-last:left]">The appropriate tools and platforms are selected according to the agreed scope, existing environment and business requirements.</p><div className="mt-6 flex flex-wrap gap-2">{item.technologies.map((tech) => <span key={tech} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/85">{tech}</span>)}</div></article><article className="rounded-[1.5rem] border border-slate-950/[.07] bg-white p-8"><Route className="h-7 w-7 text-[#087fd1]" /><h2 className="mt-6 text-2xl font-light">Implementation approach</h2><ol className="mt-5 space-y-4">{item.approach.map((step, index) => <li key={step} className="flex gap-4"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#087fd1]/10 text-xs font-semibold text-[#087fd1]">{index + 1}</span><span className="pt-0.5 text-sm leading-6 text-slate-600 [text-align:justify]">{step}</span></li>)}</ol></article></div>
      <div><div className="mb-8 text-center"><CircleHelp className="mx-auto h-7 w-7 text-[#087fd1]" /><p className="mt-4 text-xs font-semibold uppercase tracking-[.28em] text-[#087fd1]">Frequently asked questions</p><h2 className="mt-3 text-3xl font-light">Helpful context before you begin.</h2></div><div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">{item.faqs.map(([question, answer]) => <article key={question} className="rounded-2xl border border-slate-950/[.07] bg-white p-7"><h3 className="text-lg font-semibold text-[#000741]">{question}</h3><p className={`mt-3 ${justify}`}>{answer}</p></article>)}</div></div>
    </div>
  </section>;
}
