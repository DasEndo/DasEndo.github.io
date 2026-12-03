// Add entries here to extend the contact page without changing its layout.
// Text fields may be plain or { de, en }. href and hint are optional; omit copyLabel when copying is not useful.
// Entries without a value are hidden, so a channel can be prepared before it goes live.
const methods = [
  {
    id: 'email',
    label: { de: 'E-Mail', en: 'Email' },
    value: 'contact@jamiescheer.de',
    href: 'mailto:contact@jamiescheer.de',
    copyLabel: { de: 'E-Mail kopieren', en: 'Copy email' },
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Jamie Scheer',
    href: 'https://www.linkedin.com/in/jamie-scheer-6774a2173/',
  },
  {
    id: 'discord',
    label: 'Discord',
    value: 'dasendo',
    copyLabel: { de: 'Benutzernamen kopieren', en: 'Copy username' },
    hint: {
      de: 'In Discord unter Freunde → Freund hinzufügen den Benutzernamen einfügen.',
      en: 'In Discord, open Friends → Add Friend and paste the username.',
    },
  },
];

export const contactMethods = methods.filter(method => method.value);
