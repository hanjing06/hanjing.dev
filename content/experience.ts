/**
 * Work experience for the experience section on the simple home page, newest
 * first. The desk's lid stickers (content/stickers.ts) read their roles and
 * dates from here.
 */
export type Experience = {
  company: string;
  /** Company or team site, opened in a new tab. */
  companyHref?: string;
  role: string;
  when: string;
  /** Not started yet: shown with an "incoming" tag. */
  upcoming?: boolean;
  /** What you did there, one line each. With any, the row opens like a dropdown to show them. */
  bullets?: string[];
};

export const experience: Experience[] = [
  {
    company: 'Qualcomm',
    companyHref: 'https://www.qualcomm.com/automotive',
    role: 'Automotive Software Engineering Intern',
    when: 'May 2027 – Aug 2028',
    upcoming: true,
  },
  {
    company: 'Intern Insider',
    companyHref: 'https://interninsider.me',
    role: 'Growth and Media',
    when: 'May 2026 – Aug 2026',
    bullets: ['Piloted an experimental series called @getemployedshow on Instagram to gauge interest for the brand\’s next phase garnering over 23.7k+ views'],
  },
  {
    company: 'Western Sunstang',
    role: 'Driver Controls Lead',
    when: 'Jan 2025 – Present',
    bullets: ['Led the design of the printed circuit board (PCB) for the system\’s vehicle control unit (VCU) that manages the solar powered car\’s internal communication using CAN/UART protocols in KiCad.', 
      'Developed deterministic task scheduling firmware with FreeRTOS on an STM32 with CAN message queues as the inter-task communication, adhering to all American Solar Challenge\’s automotive safety regulations/protocols.',
      'Validated system integration across all subsystems such as the BMS and MPPT, resulting in successful UART to CAN communication, voltage regulation and stable LED indication.',
      'Oversaw the optimization of legacy C firmware using FreeRTOS, reducing task execution latency by 2% and freeing 5KB of RAM usage to improve real-time responsiveness and reliability of the vehicle\’s control unit.'],
  },
];
