export const company = {
  name: 'Tallow & Pine Accounting',
  short: 'Tallow & Pine',
  phone: '(416) 555-0174',
  phoneHref: 'tel:+14165550174',
  area: 'Leslieville, Toronto',
  hours: 'Mon to Fri, 9:00 to 5:30',
  seasonHours: 'Saturdays too, February to April',
}

export type Row = { d: string; t: string; cat: string; amt: number }
export type Profile = { id: string; label: string; who: string; month: string; rows: Row[] }

// Positive = money in, negative = money out.
export const profiles: Profile[] = [
  {
    id: 'freelancer',
    label: 'Freelancer',
    who: 'Sole proprietor, design studio',
    month: 'January 2027',
    rows: [
      { d: 'Jan 06', t: 'Invoice #1042 paid', cat: 'Revenue', amt: 4200 },
      { d: 'Jan 06', t: 'HST collected on #1042', cat: 'HST payable', amt: 546 },
      { d: 'Jan 09', t: 'Design software plan', cat: 'Software', amt: -79.1 },
      { d: 'Jan 12', t: 'Lunch with a client', cat: 'Meals 50%', amt: -64.4 },
      { d: 'Jan 18', t: 'New laptop', cat: 'Equipment CCA', amt: -2149 },
      { d: 'Jan 23', t: 'Home internet', cat: 'Home office 18%', amt: -95 },
      { d: 'Jan 27', t: 'Invoice #1043 paid', cat: 'Revenue', amt: 1850 },
      { d: 'Jan 31', t: 'Monthly bank fee', cat: 'Bank charges', amt: -19.95 },
    ],
  },
  {
    id: 'cafe',
    label: 'Small business',
    who: 'Incorporated cafe, 6 staff',
    month: 'January 2027',
    rows: [
      { d: 'Jan 02', t: 'Card sales, week 1', cat: 'Sales', amt: 9412.6 },
      { d: 'Jan 03', t: 'Coffee bean order', cat: 'Cost of goods', amt: -1288 },
      { d: 'Jan 05', t: 'Rent, unit 2', cat: 'Occupancy', amt: -4100 },
      { d: 'Jan 10', t: 'Payroll run 01', cat: 'Wages', amt: -6884.25 },
      { d: 'Jan 14', t: 'Espresso machine repair', cat: 'Repairs', amt: -436.8 },
      { d: 'Jan 15', t: 'Source deductions remitted', cat: 'Payroll liab.', amt: -2214.4 },
      { d: 'Jan 16', t: 'Card sales, week 2', cat: 'Sales', amt: 8890.15 },
      { d: 'Jan 30', t: 'HST instalment', cat: 'HST payable', amt: -1950 },
    ],
  },
  {
    id: 'household',
    label: 'Household',
    who: 'Two adults, one rental suite',
    month: 'Tax year 2026',
    rows: [
      { d: 'T4', t: 'Employment income', cat: 'Line 10100', amt: 88400 },
      { d: 'T776', t: 'Basement suite rent', cat: 'Rental income', amt: 21600 },
      { d: 'T776', t: 'Suite share of costs', cat: 'Rental expenses', amt: -7380 },
      { d: 'RRSP', t: 'Contribution receipt', cat: 'Line 20800', amt: -9000 },
      { d: 'RC62', t: 'Childcare, daycare', cat: 'Line 21400', amt: -8000 },
      { d: 'Rcpt', t: 'Donations, receipted', cat: 'Sched. 9', amt: -1150 },
      { d: 'Rcpt', t: 'Dental and glasses', cat: 'Medical', amt: -2480 },
      { d: 'T5', t: 'Savings interest', cat: 'Line 12100', amt: 412.3 },
    ],
  },
]

export type Service = {
  id: string
  name: string
  blurb: string
  from: string
  includes: string[]
}

export const services: Service[] = [
  {
    id: 'books',
    name: 'Monthly bookkeeping',
    blurb: 'Bank and card feeds matched, receipts attached, books closed by the 15th. You get one page that says how the month went.',
    from: 'From $240 a month',
    includes: ['Bank and card reconciliation', 'Receipt matching from your phone', 'Monthly close report', 'Year-end package for your return'],
  },
  {
    id: 't1',
    name: 'Personal tax',
    blurb: 'T1 returns for individuals and families, with every slip, credit and carry-forward checked twice.',
    from: 'From $180 a return',
    includes: ['T1 for each adult', 'Rental (T776) and self-employment (T2125)', 'Last year’s notice reviewed', 'E-filed with confirmation'],
  },
  {
    id: 't2',
    name: 'Corporate year-end',
    blurb: 'Financial statements, the T2 return and GIFI schedules, done from clean books instead of a scramble.',
    from: 'From $1,600 a year',
    includes: ['Compilation financial statements', 'T2 and Ontario schedules', 'T4 and T5 slips for owners', 'Dividend vs salary review'],
  },
  {
    id: 'payroll',
    name: 'Payroll',
    blurb: 'Pay runs, source deductions, ROEs and year-end slips, on time every cycle.',
    from: 'From $45 a run',
    includes: ['Weekly, biweekly or monthly runs', 'CPP, EI and tax remittances', 'Records of employment', 'T4 slips and summary'],
  },
  {
    id: 'hst',
    name: 'GST/HST',
    blurb: 'Registration, input tax credits and returns filed monthly, quarterly or yearly.',
    from: 'From $150 a quarter',
    includes: ['Registration if you need it', 'Input tax credits claimed', 'Returns filed and paid on time', 'Quick method review'],
  },
  {
    id: 'cra',
    name: 'CRA letters and reviews',
    blurb: 'Got a letter? We read it, gather what they ask for and reply for you, so you are not on hold for an hour.',
    from: 'From $250 a letter',
    includes: ['Plain-English read of the letter', 'Documents gathered and sent', 'We talk to the CRA for you', 'Notice of objection if needed'],
  },
  {
    id: 'advice',
    name: 'Advice and planning',
    blurb: 'Should you incorporate? Can you afford a hire? We run the numbers with you before you decide.',
    from: 'From $300 a session',
    includes: ['Incorporate or stay sole prop', 'Salary vs dividend mix', 'Cash-flow forecast', 'Instalment planning'],
  },
]

export const forms = [
  ['T1', 'Personal income tax return'],
  ['T2', 'Corporation income tax return'],
  ['T2125', 'Business or professional income'],
  ['T776', 'Real estate rentals'],
  ['GST/HST', 'Sales tax returns'],
  ['T4', 'Employment income slips'],
  ['T5', 'Investment income slips'],
  ['T1135', 'Foreign income verification'],
  ['T5013', 'Partnership information'],
  ['T3', 'Trust income return'],
  ['RC59', 'Business consent'],
  ['T2200', 'Conditions of employment'],
] as const

export type Article = {
  id: string
  title: string
  topic: Topic
  minutes: number
  summary: string
  body: string[]
}

export type Topic = 'Deadlines' | 'Self-employed' | 'Small business' | 'Households' | 'CRA'
export const topics: Topic[] = ['Deadlines', 'Self-employed', 'Small business', 'Households', 'CRA']

export const articles: Article[] = [
  {
    id: 'calendar',
    title: 'Your 2027 filing calendar',
    topic: 'Deadlines',
    minutes: 3,
    summary: 'The dates that matter for your 2026 return, and what happens on each one.',
    body: [
      'March 1, 2027 is the last day to make RRSP contributions you can deduct on your 2026 return. Employers and payers also have to issue T4 and T5 slips by the last day of February.',
      'April 30, 2027 is the filing deadline for most people, and the payment deadline for everyone, including the self-employed. Interest on any balance starts the next day.',
      'If you or your spouse or common-law partner ran a business in 2026, your return is due June 15, 2027. The balance is still due April 30, so it pays to estimate early.',
      'Instalment payments, if the CRA has asked you for them, are due March 15, June 15, September 15 and December 15.',
    ],
  },
  {
    id: 'receipts',
    title: 'How long to keep your receipts',
    topic: 'Households',
    minutes: 2,
    summary: 'Six years is the usual rule, but it counts from a date most people get wrong.',
    body: [
      'The CRA generally expects you to keep records for six years from the end of the last tax year they relate to. A receipt for something you claimed on your 2026 return should be kept until the end of 2032.',
      'Records can be digital. A clear photo or scan is fine, as long as it is readable and you can produce it if asked.',
      'Some records should be kept longer, such as anything that supports a capital cost or an amount you carry forward, like unused losses or tuition.',
    ],
  },
  {
    id: 'home-office',
    title: 'Home office costs when you work for yourself',
    topic: 'Self-employed',
    minutes: 4,
    summary: 'What qualifies, how to work out your share, and the one limit that catches people.',
    body: [
      'You can claim part of your home costs if the space is your main place of business, or if you use it only for the business and meet clients there regularly.',
      'Work out the business share by area: the office square footage divided by the total finished area of the home. Apply that share to rent or mortgage interest, utilities, insurance, property tax and maintenance.',
      'The claim cannot create or increase a business loss. Any amount you cannot use this year carries forward to the next year, so it is not lost.',
      'Keep a simple floor plan with measurements. It is the first thing we will ask for if the CRA reviews the claim.',
    ],
  },
  {
    id: 'hst',
    title: 'Do you need to register for GST/HST?',
    topic: 'Self-employed',
    minutes: 3,
    summary: 'The $30,000 small supplier test, explained without the jargon.',
    body: [
      'You must register once your taxable sales pass $30,000 in a single calendar quarter, or over the last four calendar quarters together.',
      'Below that you are a small supplier and registration is optional. Registering voluntarily lets you claim back the HST you pay on business costs, which can make sense if you sell mostly to other businesses.',
      'Taxi and ride-share drivers must register from their first dollar of fares, no matter how small.',
      'In Ontario the HST rate is 13%. Once registered, you charge it on taxable sales and file returns on the schedule the CRA assigns you.',
    ],
  },
  {
    id: 'incorporate',
    title: 'When does incorporating start to make sense?',
    topic: 'Small business',
    minutes: 5,
    summary: 'It is less about how much you earn and more about how much you can leave in the company.',
    body: [
      'An Ontario corporation pays a combined rate of 12.2% on its first $500,000 of active business income. Personal rates on the same income can be far higher.',
      'The saving only shows up on money you leave in the company. If you need every dollar to live on, the tax ends up roughly the same once it is paid out to you, and you add the cost of a T2 return and separate books.',
      'Other reasons to incorporate include limited liability, bringing in partners or investors, and planning for a future sale.',
      'We usually model three years side by side before anyone signs incorporation papers.',
    ],
  },
  {
    id: 'meals',
    title: 'Meals and entertainment: the 50% rule',
    topic: 'Small business',
    minutes: 2,
    summary: 'Why only half of that client lunch counts, and the exceptions.',
    body: [
      'In most cases you can deduct only 50% of what you spend on food, drinks and entertainment for business.',
      'There are exceptions. Meals and events that all employees at a location can attend are fully deductible for up to six events a year.',
      'Keep the receipt and write who you met and why on it. That note is what turns a lunch into a business expense if anyone asks.',
    ],
  },
  {
    id: 'instalments',
    title: 'Instalment reminders, decoded',
    topic: 'CRA',
    minutes: 3,
    summary: 'Why the CRA is asking you to pay ahead, and what to do with the reminder.',
    body: [
      'Instalments are required when your net tax owing is more than $3,000 this year, and was also more than $3,000 in either of the previous two years.',
      'The reminder suggests amounts based on past years. You can pay those amounts, or base them on what you expect to owe this year, but interest applies if you underpay.',
      'Payments are due March 15, June 15, September 15 and December 15.',
    ],
  },
  {
    id: 'letter',
    title: 'Got a letter from the CRA? Read this first',
    topic: 'CRA',
    minutes: 3,
    summary: 'Most letters are routine reviews. Here is how to tell, and how to reply.',
    body: [
      'Most letters are requests to see the paperwork behind a claim, like childcare or medical receipts. They are not accusations.',
      'Look for the reply deadline near the top. If you need more time, ask for it before the date passes.',
      'To let us deal with the CRA for you, you authorize us as your representative online. For a business, we are added through Represent a Client.',
      'Send exactly what they ask for, with a short cover note. Sending everything you own slows the review down.',
    ],
  },
]

export const checklist = [
  'T4 slips from every employer',
  'T5 and T3 slips for investment income',
  'RRSP contribution receipts',
  'Childcare receipts with provider numbers',
  'Medical and dental receipts',
  'Charitable donation receipts',
  'Tuition slip (T2202)',
  'Rent or property tax for Ontario credits',
  'Last year’s notice of assessment',
]

export type Plan = {
  name: string
  who: string
  price: string
  unit: string
  lines: [string, string][]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: 'Personal',
    who: 'Employees, students, retirees, families',
    price: '$180',
    unit: 'per return',
    lines: [
      ['T1 return, one adult', '$180'],
      ['Spouse or partner', '+$120'],
      ['Rental property (T776)', '+$150'],
      ['Capital gains or crypto', '+$90'],
      ['Prior year catch-up', '$160 / yr'],
    ],
  },
  {
    name: 'Self-employed',
    who: 'Freelancers, contractors, sole props',
    price: '$120',
    unit: 'per month',
    featured: true,
    lines: [
      ['Monthly bookkeeping', 'incl.'],
      ['GST/HST returns', 'incl.'],
      ['T1 with T2125', 'incl.'],
      ['Instalment planning', 'incl.'],
      ['CRA letters', '$250 each'],
    ],
  },
  {
    name: 'Incorporated',
    who: 'Owner-managed companies',
    price: '$360',
    unit: 'per month',
    lines: [
      ['Monthly bookkeeping', 'incl.'],
      ['GST/HST and payroll (5 staff)', 'incl.'],
      ['T2 and financial statements', 'incl.'],
      ['Owner T1 returns', 'incl.'],
      ['Quarterly advice call', 'incl.'],
    ],
  },
]

export const faqs = [
  {
    q: 'Is the first call really free?',
    a: 'Yes. The first 30 minutes are for us to understand your situation and give you a fixed fee. If we are not the right fit, we will tell you who might be.',
  },
  {
    q: 'My books are years behind. Can you still help?',
    a: 'This is a big part of what we do. We catch up the oldest year first, file what is missing, and agree a plan with the CRA if there is a balance owing.',
  },
  {
    q: 'Do I have to come to the office?',
    a: 'No. Most clients never do. We work over video and phone across Ontario, and you upload documents through a secure portal or straight from your phone.',
  },
  {
    q: 'Can you talk to the CRA for me?',
    a: 'Yes. Once you authorize us as your representative, we can call, reply to letters and see your account so you do not have to.',
  },
  {
    q: 'Which accounting software do you use?',
    a: 'We work in the common cloud bookkeeping tools. If you are on spreadsheets or nothing at all, we will set one up and move your history over.',
  },
  {
    q: 'When should I book for tax season?',
    a: 'By the end of March for an April 30 return. Self-employed returns are due June 15, but any tax owing is still due April 30, so earlier is better.',
  },
]

export const topicsBooking = [
  { id: 'personal', label: 'Personal tax return', note: 'T1, slips, credits' },
  { id: 'business', label: 'Self-employed or small business', note: 'Bookkeeping, HST, T2125' },
  { id: 'incorporate', label: 'Thinking of incorporating', note: 'Run the numbers first' },
  { id: 'cra', label: 'A letter from the CRA', note: 'Reviews, reassessments' },
  { id: 'catchup', label: 'Catching up on old years', note: 'Unfiled returns, messy books' },
] as const

export const formats = [
  { id: 'video', label: 'Video call', note: 'Link sent by text' },
  { id: 'phone', label: 'Phone call', note: 'We call you' },
  { id: 'office', label: 'In the office', note: 'Leslieville, Toronto' },
] as const
