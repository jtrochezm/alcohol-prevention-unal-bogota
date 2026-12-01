export type ReflectionQuestion = {
  auditItem: number;
  title: string;
  prompt: string;
  options: string[];
  feedback: string;
  explanation: string;
  sources: { label: string; url: string }[];
};

export const reflectionQuestions: ReflectionQuestion[] = [
  {
    auditItem: 2,
    title: 'Typical amount',
    prompt: 'On a typical day when you drink, how many drinks containing alcohol do you usually have?',
    options: [
      'I do not drink alcohol.',
      '1 or 2 drinks',
      '3 or 4 drinks',
      '5 or 6 drinks',
      '7, 8, or 9 drinks',
      '10 or more drinks',
    ],
    feedback: 'Drink sizes and alcohol strength vary. The number of glasses alone may not show how much alcohol they contain. A local guide to standard drinks can help make estimates clearer.',
    explanation: 'The AUDIT asks about typical quantity. Its manual says that the meaning of a “drink” varies across settings, so local beverage examples should be used. Colombia’s Ministry of Health describes a standard drink as generally containing 8–12 g of alcohol and notes that drink examples should be adjusted for the country.',
    sources: [
      { label: 'WHO manual', url: 'https://iris.who.int/bitstream/handle/10665/67205/WHO_MSD-MSB-01.6a-eng.pdf' },
      { label: 'Colombian Ministry of Health guidance', url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/VS/ED/GCFI/guia-mhgap.v1.pdf' },
    ],
  },
  {
    auditItem: 3,
    title: 'Six or more drinks on one occasion',
    prompt: 'How often in the past 12 months have you had six or more drinks on one occasion?',
    options: [
      'Never',
      'Less than monthly',
      'Monthly',
      'Weekly',
      'Daily or almost daily',
      'Not applicable — I do not drink alcohol',
    ],
    feedback: 'The AUDIT asks about the frequency of occasions involving six or more drinks, as well as typical quantity. These are separate aspects of a drinking pattern. This item alone does not determine whether a person has an alcohol-related disorder.',
    explanation: 'The original AUDIT item measures the frequency of occasions with six or more drinks. The WHO identifies heavy episodic drinking as one pattern associated with alcohol-related harm; the item’s threshold should not be read as a universal boundary between safe and unsafe drinking.',
    sources: [
      { label: 'WHO manual', url: 'https://iris.who.int/bitstream/handle/10665/67205/WHO_MSD-MSB-01.6a-eng.pdf' },
      { label: 'WHO alcohol fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/alcohol' },
    ],
  },
  {
    auditItem: 4,
    title: 'Difficulty stopping',
    prompt: 'How often in the past 12 months have you found it difficult to stop drinking once you had started?',
    options: [
      'Never',
      'Less than monthly',
      'Monthly',
      'Weekly',
      'Daily or almost daily',
      'Not applicable — I do not drink alcohol',
    ],
    feedback: 'The AUDIT includes difficulty stopping as one sign related to impaired control. Reflecting on this experience may be useful, but this response alone cannot diagnose a condition.',
    explanation: 'The item belongs to the AUDIT’s dependence-symptom domain. The instrument is a screening tool; a response to one item is not a diagnosis.',
    sources: [
      { label: 'WHO manual', url: 'https://iris.who.int/bitstream/handle/10665/67205/WHO_MSD-MSB-01.6a-eng.pdf' },
    ],
  },
  {
    auditItem: 5,
    title: 'Expected responsibilities',
    prompt: 'How often in the past 12 months have you been unable to do what was normally expected of you because of drinking?',
    options: [
      'Never',
      'Less than monthly',
      'Monthly',
      'Weekly',
      'Daily or almost daily',
      'Not applicable — I do not drink alcohol',
    ],
    feedback: 'The AUDIT includes questions about how drinking may affect everyday responsibilities. This is an opportunity to reflect; it is not a judgment about your ability or character.',
    explanation: 'The item asks about functional effects. The original wording does not specifically refer to grades or academic performance, so the campaign should not describe it as a direct measure of academic outcomes.',
    sources: [
      { label: 'WHO manual', url: 'https://iris.who.int/bitstream/handle/10665/67205/WHO_MSD-MSB-01.6a-eng.pdf' },
    ],
  },
  {
    auditItem: 9,
    title: 'Injury',
    prompt: 'Have you or someone else ever been injured as a result of your drinking?',
    options: [
      'No',
      'Yes, but not in the past 12 months',
      'Yes, during the past 12 months',
    ],
    feedback: 'The AUDIT includes injury to the person drinking or to someone else as a possible alcohol-related harm. This question is for reflection; it does not determine the severity or cause of an injury.',
    explanation: 'The AUDIT’s injury item includes possible harm to others as well as the person drinking. The WHO also describes alcohol-related injuries as a source of harm to other people.',
    sources: [
      { label: 'WHO manual', url: 'https://iris.who.int/bitstream/handle/10665/67205/WHO_MSD-MSB-01.6a-eng.pdf' },
      { label: 'WHO alcohol fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/alcohol' },
    ],
  },
];
