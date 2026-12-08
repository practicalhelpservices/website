// Facts and shared copy. Wording comes from the copy deck in the design pack.
// Text in [BRACKETS] is a placeholder waiting on Amanda.

export const site = {
  name: "Practical Help Services Brisbane",
  shortName: "Practical Help Services",
  // Change this when the new domain is confirmed.
  url: "https://practicalhelpservicesbrisbane.com.au",
  phone: "0494 010 345",
  phoneHref: "tel:0494010345",
  email: "practicalhelp@myyahoo.com",
  hours: "Monday to Friday, 9am to 4pm",
  hoursShort: "Mon to Fri, 9am to 4pm",
  abn: "73 516 994 560",
  facebook: "https://www.facebook.com/profile.php?id=61572067483062",
  surname: "[surname]",
};

export const nav = [
  { href: "/mediation", label: "Mediation" },
  { href: "/advocacy", label: "Advocacy" },
  { href: "/tutoring", label: "Tutoring" },
  { href: "/prices", label: "Prices" },
  { href: "/about", label: "About Amanda" },
];

export type PriceRow = { label: string; price: string };

export const mediationPrices: PriceRow[] = [
  { label: "Intake interview (1 hr max)", price: "$100 pp" },
  { label: "Half day", price: "$350 pp + GST" },
  { label: "Full day", price: "$800 pp + GST" },
  { label: "Room hire, in person", price: "By arrangement" },
];

export const advocacyPrices: PriceRow[] = [
  { label: "Flat rate, any location", price: "$100 / hr" },
];

export const advocacyPriceNote =
  "Meetings, phone calls, letters and complaints, all at the same rate.";

export const tutoringPrices: PriceRow[] = [
  { label: "Online", price: "$65 / hr" },
  { label: "In person, incl. some travel", price: "$85 / hr" },
];

export const tutoringPriceNote =
  "Travel charges may apply for travel over 1 hour to and from the location.";

export const mediationSteps = [
  {
    title: "A free phone chat",
    text: "You tell me what's happening. I tell you whether I can help and what it's likely to cost.",
  },
  {
    title: "An intake interview",
    text: "Up to an hour with each person, separately. $100 per person.",
  },
  {
    title: "The mediation",
    text: "A half or full day, usually on Zoom. Family matters nearly always are, so nobody shares a room.",
  },
  {
    title: "An agreement in writing",
    text: "What you've both agreed, written down, so everyone knows where they stand.",
  },
];

export const credentials = [
  {
    title: "Accredited mediator",
    sub: "National standards (NMAS) [accreditation no.]",
  },
  { title: "Registered teacher", sub: "Queensland" },
  { title: "Master of Learning Innovation" },
  { title: "Postgraduate Diploma in Education" },
  { title: "Blue Card", sub: "Working with children" },
  { title: "Yellow Card", sub: "Disability worker screening" },
];

export const examples = {
  fence: {
    title: "The shared fence",
    kind: "Neighbourhood and boundary dispute",
    text: "The fence between your places is falling down. You want a new one, your neighbour doesn't want to pay half, and a solicitor says court would cost more than the fence. In mediation you each say your piece without being talked over, we look at the quotes together, and you leave with a written agreement on who pays and when.",
  },
  family: {
    title: "Holidays and handovers",
    kind: "Family mediation",
    text: "You've separated and every conversation about the children ends in a fight. We meet on Zoom, so you're never in the same room. I keep it about the kids: school holidays, birthdays, handovers, who pays for sport and camps. You finish with a plan you both understand.",
  },
  work: {
    title: "The falling-out",
    kind: "Workplace and business",
    text: "A business partnership that's gone sour, a client who won't pay, or two staff who can't work together anymore. I help each side say what they actually need, and get to an agreement that lets everyone get back to work.",
  },
  agedCare: {
    title: "Getting nowhere with My Aged Care",
    kind: "Aged care",
    text: "Mum's been waiting months, the provider keeps changing her carers, and every phone call starts from scratch. I make the calls with you, put things in writing, and sit in on meetings so someone is keeping track.",
  },
  school: {
    title: "Reasonable adjustments",
    kind: "School",
    text: "Your child has a disability and you're not sure what the school should be doing. I come to the meeting and tell the school which adjustments are reasonable. I'll also tell you, honestly and beforehand, if something you're asking for goes further than that.",
  },
  ndis: {
    title: "The NDIS provider",
    kind: "NDIS",
    text: "Your provider has stopped returning calls, shifts are cancelled at short notice, and each time you ring you get someone new. I help you raise it with the provider properly, in writing and in meetings, and keep track of what they've promised.",
  },
};

export type Faq = { q: string; a: string };

export const faqs: Record<
  "general" | "mediation" | "advocacy" | "tutoring",
  Faq[]
> = {
  general: [
    {
      q: "Which service is right for me?",
      a: "Ring me for a free phone chat. You tell me what's happening and I'll tell you which service fits, or whether it's a mix of two. There's no pressure to go ahead, and what you tell me stays confidential.",
    },
    {
      q: "Is it online or in person?",
      a: "Either. Sessions can be on Zoom, by phone or in person. Most mediation happens on Zoom. In-person sessions are in a hired meeting room in North Brisbane or Moreton Bay.",
    },
    {
      q: "What adjustments can you make for me?",
      a: "Tell me what you need when you get in touch. I can give you written material in large print, plain language or digital form, book a room that's quiet and low on sensory load, allow extra time to think, work through a support person, and change how I communicate to suit you.",
    },
    {
      q: "Is what I tell you confidential?",
      a: "Yes. I don't pass on what you tell me to anyone without your consent. The exception is the rare case where the law requires it, such as an immediate risk of harm. I'll explain those limits before we start.",
    },
    {
      q: "Can I bring a support person?",
      a: "Yes. You're welcome to bring a family member, carer, support person or communication assistant to any session.",
    },
  ],
  mediation: [
    {
      q: "What kinds of disputes can go to mediation?",
      a: "Family disputes, disputes between neighbours (fences, trees, boundaries, noise), workplace and employment problems, disagreements inside clubs and organisations, tenancy and housing, and disputes between parents or students and a school or university. If you're not sure yours fits, ring me and I'll tell you.",
    },
    {
      q: "Does the other person have to agree to mediation?",
      a: "Yes. Mediation only works if both people are willing to take part, and I can't make anyone come. I can help you invite them, and sometimes I contact them myself. Many people say yes once they understand that I don't take sides and that nothing is decided in advance.",
    },
    {
      q: "How long does it take?",
      a: "It depends on how complicated things are and how willing everyone is to talk. Many straightforward matters are settled in one to three sessions. Harder ones take longer. After the free phone chat I'll give you a realistic idea.",
    },
    {
      q: "Is the agreement legally binding?",
      a: "Not automatically. An agreement reached in mediation is made in good faith, and it's up to the people involved to stick to it. If you need it to be legally binding, talk to an independent lawyer about how to do that.",
    },
  ],
  advocacy: [
    {
      q: "Is your advocacy independent?",
      a: "Yes. I work for you, not for a provider, a government agency or a funder. That means my advice isn't shaped by what suits them.",
    },
    {
      q: "Can you help me appeal a decision?",
      a: "Yes. I help people prepare and lodge appeals, complaints and requests for review, in aged care, health, education and housing, and with government agencies. I can help you understand your rights, gather the paperwork, write the letters, and come with you to hearings or meetings.",
    },
    {
      q: "Can you teach me to advocate for myself?",
      a: "Yes, and I encourage it. I run one-to-one sessions on knowing your rights, dealing with services, and getting ready for hard conversations. The aim is that you need me less, not more.",
    },
  ],
  tutoring: [
    {
      q: "Do you tutor students with learning difficulties?",
      a: "Yes. I have experience supporting students with dyslexia, dyscalculia, ADHD, autism and anxiety. I start by finding out how the student learns, what they're good at and what they find hard, and I plan the sessions around that.",
    },
    {
      q: "Will you talk to my child's school?",
      a: "With your permission, yes. I can talk to your child's teachers so everyone is working the same way, share how your child is going, and contribute to their Individual Education Plan or similar.",
    },
  ],
};
