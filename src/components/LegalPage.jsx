import { ShieldCheck } from 'lucide-react';

const privacy = {
  title: 'Privacy Policy',
  effectiveDate: '18 December 2026',
  intro: 'This Privacy Policy explains how Edrisync Limited (“EdriSync”, “we”, “us”, or “our”) collects, uses, and protects personal information when you visit our website at www.edrisync.com or contact us through it.',
  sections: [
    ['1. Who we are', [
      'Edrisync Limited is a Nigerian company providing cybersecurity, governance, risk and compliance (GRC), Microsoft enablement, and digital transformation services.',
      'Contact details',
      'Email: info@edrisync.com',
      'Phone: +234 803 943 8517',
      'If you have any questions about this policy or how we handle your personal data, please contact us at the email address above.',
    ]],
    ['2. Information we collect', [
      'Information you provide to us',
      'When you use our consultation or contact form, or email us, we collect the information you choose to submit. This typically includes:',
      ['Full name', 'Organisation / company name', 'Business email address', 'Phone number', 'Service interest', 'Message / description of your enquiry', 'Preferred contact method'],
      'Technical information',
      'When you visit the website we may automatically collect limited technical data that is necessary to operate and secure the site. This can include:',
      ['IP address', 'Browser type and version', 'Device type', 'Pages visited and time spent', 'Referring URL', 'Date and time of access'],
      'We do not use this technical data to identify you personally, and we do not combine it with the information you submit in forms for profiling or marketing purposes.',
    ]],
    ['3. How we use your information', [
      'We use the information we collect only for the following purposes:',
      ['To respond to your enquiry or request for consultation', 'To provide the services you have requested', 'To operate, maintain, and secure this website', 'To meet our legal and regulatory obligations'],
      'We do not sell, rent, or trade your personal information.',
    ]],
    ['4. Lawful basis for processing', [
      'Under the Nigeria Data Protection Act 2023, we process your personal data on the following lawful bases:',
      ['Legitimate interests — responding to business enquiries, operating and securing our website, and maintaining appropriate business records.', 'Contractual necessity — where processing is required to take steps at your request before entering into a contract, or to perform a contract with you.', 'Legal obligation — where we are required by law to retain or disclose certain information.'],
    ]],
    ['5. Cookies and similar technologies', [
      'We use only technical measures that are strictly necessary for the website to function and remain secure.',
      'We do not currently use analytics cookies, advertising cookies, social media tracking pixels, or any other non-essential cookies or tracking technologies.',
      'If this changes in the future, we will update this Privacy Policy and, where required by applicable law, obtain your consent before setting non-essential cookies.',
    ]],
    ['6. Sharing of information', [
      'We share personal information only in the following limited circumstances:',
      ['With service providers who help us operate our business (for example, website hosting, email delivery, or IT support), under appropriate contractual safeguards', 'When required by law or by a competent authority', 'With your explicit permission'],
      'We do not share your information with third parties for their own marketing purposes.',
    ]],
    ['7. How long we keep your information', [
      'We retain enquiry and contact information only for as long as necessary to respond to your request and for our legitimate record-keeping needs.',
      'In most cases, we will delete or anonymise enquiry data within 24 months of the last meaningful contact, unless a longer retention period is required by law or for the establishment, exercise, or defence of legal claims.',
      'Technical logs are retained only for the short period needed for security and operational purposes.',
    ]],
    ['8. Your rights', [
      'Under the Nigeria Data Protection Act 2023, you have the right to:',
      ['Request access to the personal data we hold about you', 'Request correction of inaccurate or incomplete data', 'Request deletion of your personal data (subject to legal exceptions)', 'Object to certain types of processing', 'Request restriction of processing in certain circumstances', 'Lodge a complaint with the Nigeria Data Protection Commission (NDPC)'],
      'To exercise any of these rights, please email us at info@edrisync.com. We may need to verify your identity before responding. We will respond within the timeframes required by law.',
    ]],
    ['9. Security', [
      'We take reasonable technical and organisational measures to protect personal information against unauthorised access, loss, or alteration.',
      'No method of transmission over the internet or electronic storage is completely secure. We therefore ask that you avoid sending highly sensitive information (such as passwords or financial credentials) through the website contact form.',
    ]],
    ['10. International transfers', [
      'If any of our service providers process data outside Nigeria, we will ensure that appropriate safeguards are in place in accordance with the Nigeria Data Protection Act 2023.',
    ]],
    ['11. Children’s data', [
      'Our website and services are directed at businesses and professionals. We do not knowingly collect personal data from individuals under the age of 18.',
    ]],
    ['12. Changes to this policy', [
      'We may update this Privacy Policy from time to time. The current version will always be published on this page with an updated effective date. Material changes will be reflected here.',
    ]],
    ['13. Contact us', [
      'For any privacy-related questions or requests, please contact:',
      'Edrisync Limited',
      'Email: info@edrisync.com',
      'Phone: +234 803 943 8517',
    ]],
  ],
};

const terms = {
  title: 'Terms & Conditions',
  intro: 'These terms govern your use of the Edrisync website. By using it, you agree to them.',
  sections: [
    ['Website use', 'Use this website lawfully and do not interfere with its operation, attempt unauthorised access, or submit harmful, misleading, or infringing material.'],
    ['Information on this site', 'The content is provided for general information and does not constitute cybersecurity, legal, compliance, or other professional advice. Engagement terms control any services we provide.'],
    ['Intellectual property', 'The website, its design, content, and branding are owned by Edrisync or its licensors. You may not reproduce or use them without prior written permission, except as permitted by law.'],
    ['Third-party links', 'External links are provided for convenience. Edrisync does not control or endorse third-party sites and is not responsible for their content or practices.'],
    ['Disclaimers and liability', 'To the extent permitted by law, this website is provided as available without warranties. Edrisync will not be liable for indirect, incidental, special, or consequential losses arising from use of the site.'],
    ['Governing law and contact', 'These terms are governed by the laws applicable to Edrisync Limited. For questions, contact info@edrisync.com.'],
  ],
};

const cookies = {
  title: 'Cookie Policy',
  intro: 'This policy explains the limited use of cookies and similar browser storage on the Edrisync website.',
  sections: [
    ['What we use', 'The public website does not use advertising cookies. If you sign in to the admin workspace, Supabase uses essential browser storage to maintain and refresh your secure sign-in session.'],
    ['Your control', 'You can clear or block browser storage through your browser settings. Doing so may sign you out of the admin workspace or prevent it from functioning correctly.'],
    ['Changes and contact', 'We will update this page before introducing non-essential analytics or marketing cookies. Contact info@edrisync.com with questions.'],
  ],
};

export default function LegalPage({ type = 'privacy', onHome }) {
  const page = type === 'terms' ? terms : type === 'cookies' ? cookies : privacy;
  const effectiveDate = page.effectiveDate || '18 September 2026';
  const subheadings = new Set(['Information you provide to us', 'Technical information', 'Contact details', 'We use the information we collect only for the following purposes:', 'Under the Nigeria Data Protection Act 2023, we process your personal data on the following lawful bases:', 'We share personal information only in the following limited circumstances:', 'Under the Nigeria Data Protection Act 2023, you have the right to:', 'For any privacy-related questions or requests, please contact:', 'Edrisync Limited']);
  return <main className="mx-auto max-w-3xl px-6 pb-24 pt-36 text-[#000741]"><div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-11"><ShieldCheck className="h-8 w-8 text-[#087fd1]" /><p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#087fd1]">Effective {effectiveDate}</p><h1 className="mt-3 text-4xl font-light tracking-tight sm:text-5xl">{page.title}</h1><p className="mt-6 text-base leading-7 text-slate-600">{page.intro}</p><div className="mt-10 space-y-8">{page.sections.map(([heading, body]) => <section key={heading}><h2 className="text-xl font-semibold">{heading}</h2>{Array.isArray(body) ? <div className="mt-3 space-y-3 text-base leading-7 text-slate-600">{body.map((item, index) => Array.isArray(item) ? <ul key={index} className="list-disc space-y-2 pl-5">{item.map((listItem) => <li key={listItem}>{listItem}</li>)}</ul> : subheadings.has(item) ? <p key={`${item}-${index}`} className="font-semibold text-[#000741]">{item}</p> : <p key={`${item}-${index}`}>{item}</p>)}</div> : <p className="mt-3 leading-7 text-slate-600">{body}</p>}</section>)}</div><button type="button" onClick={onHome} className="mt-12 text-sm font-semibold text-[#087fd1] hover:underline">← Return home</button></div></main>;
}
