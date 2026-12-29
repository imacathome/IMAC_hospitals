/**
 * Links from blog articles to the matching service pages.
 * Each entry links the first place where `text` appears in the article body, exactly as written.
 * If the article is edited and the words are gone, the link is simply not shown.
 */
const SERVICE_LINKS = {
  'icu-setup-at-home-complete-checklist': [
    { text: 'Home ICU', href: '/icu' },
    { text: 'ICU-trained nursing', href: '/nursing' },
    { text: 'Oxygen concentrator', href: '/equipment' },
  ],
  'patient-attendant-vs-nurse-difference': [
    { text: 'Patient Attendant', href: '/attendant' },
    { text: 'Home Nurse', href: '/nursing' },
  ],
  'medical-equipment-rental-guide-mumbai': [
    { text: 'electric hospital beds', href: '/equipment' },
  ],
  '7-essential-things-to-consider-when-hiring-a-home-healthcare-professional': [
    { text: 'registered GNM/B.Sc. nurse', href: '/nursing' },
    { text: 'trained geriatric caregiver', href: '/attendant' },
  ],
  'preventing-bedsores-elderly-care-guide': [
    { text: 'alternating-pressure ripple air mattress', href: '/equipment' },
    { text: 'sponge bath', href: '/attendant' },
  ],
  // Link "home physiotherapist" here once a physiotherapy page exists
  'physiotherapy-after-knee-replacement-recovery-plan': [
    { text: 'walker support', href: '/equipment' },
  ],
};

export function addServiceLinks(slug, sections = []) {
  const links = SERVICE_LINKS[slug];
  if (!links || !Array.isArray(sections)) return sections;

  // Skip a page that the article already links to in the CMS
  const pending = links.filter(({ href }) => !JSON.stringify(sections).includes(`](${href})`));

  const linkText = (value) => {
    if (typeof value !== 'string') return value;
    let out = value;
    for (let i = 0; i < pending.length; i += 1) {
      const { text, href } = pending[i];
      if (out.includes(text)) {
        out = out.replace(text, () => `[${text}](${href})`);
        pending.splice(i, 1);
        i -= 1;
      }
    }
    return out;
  };

  return sections.map((section) => ({
    ...section,
    ...(Array.isArray(section.paragraphs) ? { paragraphs: section.paragraphs.map(linkText) } : {}),
    ...(Array.isArray(section.bulletPoints) ? { bulletPoints: section.bulletPoints.map(linkText) } : {}),
  }));
}
