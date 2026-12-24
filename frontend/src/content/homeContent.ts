/**
 * Home page content.
 *
 * FACT POLICY: Only facts supplied in the brief and confirmed site settings
 * (phone, email, address, hours) appear as real copy. Anything not yet
 * confirmed is wrapped in placeholder(...) and marked `data-placeholder` in
 * the UI. Replace each placeholder with verified information before launch.
 */

export function placeholder(label: string): string {
  return `[Placeholder: ${label}]`;
}

export const homeContent = {
  hero: {
    eyebrow: 'Elderly care at home · Mumbai',
    heading: 'Safe, caring support for your parents, right at home',
    description:
      'Companionship, daily living help, nursing care, physiotherapy and medical visits — thoughtful support that respects their independence and dignity.',
    primaryCta: 'Request care',
    photo: {
      src: null as string | null,
      alt: 'A senior and a caregiver sharing a calm, respectful moment at home',
      artDirection:
        'Natural daylight photo of a real interaction at home: an active, respected older adult and a caregiver talking over tea or sharing a walk. Warm, unposed, non-clinical.',
    },
  },

  trustStrip: {
    heading: 'A care team you can feel at ease with',
    items: [
      {
        value: placeholder('Years of service'),
        label: 'Years of service',
        detail: null as string | null,
      },
      {
        value: placeholder('Families served'),
        label: 'Families served',
        detail: null as string | null,
      },
      {
        value: 'Verified',
        label: 'Caregiver background checks',
        detail: placeholder('Details of background checks'),
      },
      {
        value: 'Trained',
        label: 'Caregiver training',
        detail: placeholder('Details of caregiver training'),
      },
    ],
  },

  services: {
    eyebrow: 'How we help',
    heading: 'Support shaped around everyday life',
    description:
      'Whether your parent needs company, a steady helping hand or skilled care, support can be arranged around their own routines at home.',
    // Plain-language descriptions derived only from the service names in the brief.
    // Confirm the exact wording with Sevadha before publishing.
    items: [
      {
        id: 'companionship',
        title: 'Companionship',
        description:
          'Friendly company and conversation at home — a cup of tea, a walk, or simply someone to talk with.',
      },
      {
        id: 'daily-living',
        title: 'Daily living help',
        description:
          'Patient help with everyday routines such as meals, bathing, dressing and moving safely around the house.',
      },
      {
        id: 'nursing-care',
        title: 'Nursing care',
        description:
          'Skilled nursing support at home for medicines, health monitoring and recovery needs.',
      },
      {
        id: 'physiotherapy',
        title: 'Physiotherapy',
        description:
          'Gentle movement, strength and balance exercises at home, at a pace that suits your parent.',
      },
      {
        id: 'medical-visits',
        title: 'Medical visits',
        description:
          'Support with doctor visits and follow-up appointments, so important care stays on track.',
      },
    ],
  },

  howItWorks: {
    eyebrow: 'Getting started',
    heading: 'Four simple steps to care at home',
    description:
      'You do not have to figure it all out alone. We take things one step at a time, at your pace.',
    steps: [
      {
        number: '01',
        title: 'Enquiry',
        description:
          'Tell us a little about your parent and the support you are looking for.',
        timing: null as string | null,
      },
      {
        number: '02',
        title: 'Home assessment',
        description:
          'We visit your parent at home to understand their routine, needs and preferences.',
        timing: placeholder('Typical time to arrange a home assessment'),
      },
      {
        number: '03',
        title: 'Caregiver matching',
        description:
          'We suggest a caregiver suited to your parent and introduce them to your family.',
        timing: placeholder('Typical time to confirm a caregiver match'),
      },
      {
        number: '04',
        title: 'Ongoing updates',
        description:
          'We keep you informed about your parent’s care, whether you live nearby or in another city or country.',
        timing: placeholder('How often updates are shared'),
      },
    ],
  },

  caregiversAndSafety: {
    eyebrow: 'Caregivers & safety',
    heading: 'Knowing who is in your home matters',
    description:
      'Your parent’s safety and dignity come first. Here is how we look after the people who look after them.',
    items: [
      {
        title: 'Background checks',
        description: placeholder('Describe the background checks completed before placement'),
      },
      {
        title: 'Training',
        description: placeholder('Describe caregiver training and qualifications'),
      },
      {
        title: 'Supervision',
        description: placeholder('Describe how caregivers are supervised and care is reviewed'),
      },
      {
        title: 'Emergency process',
        description: placeholder('Describe the emergency process and who to contact'),
      },
    ],
  },

  testimonials: {
    eyebrow: 'Family voices',
    heading: 'What families say',
    description: 'In their own words — the quiet relief of knowing a parent is safe, seen, and accompanied.',
    items: [
      {
        quote: placeholder(
          'Draft quote — replace with a real testimonial shared with the family’s permission: “When we couldn’t be in the room, we knew Mum wasn’t alone. A familiar face at the door, a calm voice over morning tea — small things that carried us through.”'
        ),
        author: placeholder('Family name and Mumbai area (optional)'),
      },
      {
        quote: placeholder(
          'Draft quote — replace with a real testimonial shared with the family’s permission: “Dad still insists on his own routine, and that says everything. They didn’t take over his home; they helped him keep it.”'
        ),
        author: placeholder('Family name and Mumbai area (optional)'),
      },
      {
        quote: placeholder(
          'Draft quote — replace with a real testimonial shared with the family’s permission: “The updates weren’t just reports. They told us how he was really feeling — and for the first time in years, we stopped worrying from a distance.”'
        ),
        author: placeholder('Family name and Mumbai area (optional)'),
      },
    ],
  },

  faqs: {
    eyebrow: 'Common questions',
    heading: 'Frequently asked questions',
    description: 'Clear answers for families arranging care, near or far.',
    items: [
      {
        id: 'faq-start',
        question: 'How do we get started?',
        answer: placeholder('Answer — confirm the steps to begin care'),
      },
      {
        id: 'faq-meet',
        question: 'Can we meet the caregiver before care begins?',
        answer: placeholder('Answer — confirm the introduction process'),
      },
      {
        id: 'faq-updates',
        question: 'How will we get updates if we live in another city or country?',
        answer: placeholder('Answer — confirm how family updates are shared'),
      },
      {
        id: 'faq-areas',
        question: 'Which areas of Mumbai do you serve?',
        answer: placeholder('Answer — list confirmed Mumbai service areas'),
      },
      {
        id: 'faq-change',
        question: 'What if our needs change or we would like a different caregiver?',
        answer: placeholder('Answer — confirm the process for changing care or caregivers'),
      },
      {
        id: 'faq-emergency',
        question: 'Who do we contact in an emergency?',
        answer: placeholder('Answer — confirm the emergency contact process'),
      },
    ],
  },

  closingCta: {
    eyebrow: 'Talk with us',
    heading: 'Let’s talk about what your parent needs',
    description:
      'Request care, call us directly, or send a short message. We will take the time to listen.',
    form: {
      title: 'Send a short enquiry',
      nameLabel: 'Your name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '10-digit mobile number',
      careLabel: 'What kind of care is needed?',
      carePlaceholder: 'e.g., companionship for my mother in Bandra',
      submitLabel: 'Request care',
      submittingLabel: 'Sending…',
    },
  },

  footer: {
    serviceAreasHeading: 'Service areas in Mumbai',
    serviceAreasFallback: placeholder('List of Mumbai neighbourhoods served'),
  },
} as const;

export const navigation = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Safety', href: '/#safety' },
  { label: 'FAQs', href: '/#faqs' },
];

export function isPlaceholder(text: string | null | undefined): boolean {
  return Boolean(text && text.includes('[Placeholder:'));
}
