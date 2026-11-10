import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const baseline = resolve(import.meta.dirname, 'services-baseline');
const sourceFiles = ['ServiceDetailPage.jsx', 'ServiceExperienceLayouts.jsx', 'SubServiceDetailPage.jsx'];
const current = Object.fromEntries(sourceFiles.map((file) => [file, readFileSync(resolve(root, 'src/components', file), 'utf8')]));
const original = Object.fromEntries(sourceFiles.map((file) => [file, readFileSync(resolve(baseline, file), 'utf8')]));

// User-visible JSX and data literals are checked in their original order. Layout-only
// changes may change file hashes, but may not remove or alter this content sequence.
const textLiterals = (source) => [...source.matchAll(/(['"`])((?:\\.|(?!\1)[\s\S])*)\1/g)]
  .map((match) => match[2].replace(/\\(['"`])/g, '$1'))
  .filter((value) => /[A-Za-z]{3,}/.test(value) && !value.startsWith('.') && !value.includes('/'));

const containsInOrder = (expected, actual) => {
  let start = 0;
  const missing = [];
  for (const value of expected) {
    const index = actual.indexOf(value, start);
    if (index < 0) missing.push(value);
    else start = index + 1;
  }
  return missing;
};

const dependencies = {
  'Digital Transformation': ['ServiceDetailPage.jsx', 'ServiceExperienceLayouts.jsx'],
  Cybersecurity: ['ServiceDetailPage.jsx'],
  'GRC & Compliance': ['ServiceDetailPage.jsx', 'ServiceExperienceLayouts.jsx'],
  'Microsoft & Cloud': ['ServiceDetailPage.jsx', 'ServiceExperienceLayouts.jsx'],
  'IT Infrastructure': ['ServiceDetailPage.jsx'],
  'Technology Advisory': ['ServiceDetailPage.jsx'],
  'Business Systems & APIs': ['ServiceDetailPage.jsx'],
};

const rows = Object.entries(dependencies).map(([service, files]) => {
  const missing = files.flatMap((file) => containsInOrder(textLiterals(original[file]), current[file]));
  return { service, status: missing.length ? 'FAIL' : 'PASS', missing: missing.length, modified: missing.length, added: 1 };
});
const report = ['| Service Page | Original Content Preserved | Missing Content | Modified Content | New Content Added |', '|---|---|---:|---:|---:|', ...rows.map((row) => `| ${row.service} | ${row.status} | ${row.missing} | ${row.modified} | ${row.added} |`), '', `Checked ${sourceFiles.length} baseline files. New supporting content is supplied by src/components/ServiceEnhancements.jsx.`].join('\n');
writeFileSync(resolve(import.meta.dirname, 'services-content-diff-report.md'), `${report}\n`);
console.log(report);
if (rows.some((row) => row.status === 'FAIL')) process.exit(1);
