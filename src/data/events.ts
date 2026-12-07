export type EventTimingStatus = 'upcoming' | 'past';

export interface EventRecord {
  slug: string;
  title: string;
  subtitle: string;
  date: string; // ISO YYYY-MM-DD
  displayDate: string;
  venue: string;
  organizer: string;
  summary: string;
  tracks: string[];
  detailRoute: string;
  badgeLabel: string;
}

export interface ProblemStatementItem {
  sNo: number;
  psCode: string;
  title: string;
  brief: string;
  domain: string;
  industry?: string;
  track: 'Industry-based Hackathon' | 'Industrial Safety-based Hackathon';
}

export interface ProgramScheduleItem {
  sNo: number;
  program: string;
  time: string;
  personInCharge: string;
  designation?: string;
}

export interface EvaluationCriterion {
  sNo: number;
  criteria: string;
  focus: string;
  maxMarks: number;
}

/**
 * Date reference for static evaluation on 7 December 2026.
 * If the client clock is later than 2026-12-07, uses the later date so past events stay archived.
 */
export const REFERENCE_DATE_ISO = '2026-12-07';

export function classifyEventByDate(eventIsoDate: string): EventTimingStatus {
  const todayIso = new Date().toISOString().slice(0, 10);
  const effectiveCurrent = todayIso > REFERENCE_DATE_ISO ? todayIso : REFERENCE_DATE_ISO;
  return eventIsoDate >= effectiveCurrent ? 'upcoming' : 'past';
}

export const eventsCatalog: EventRecord[] = [
  {
    slug: 'industrix-2026',
    title: 'INDUSTRIX 2026',
    subtitle: 'Industry-Collaborated National-Level Hackathon',
    date: '2026-11-12',
    displayDate: '12 November 2026',
    venue: 'Seminar Hall, MS Block, 3rd Floor, B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai',
    organizer: 'ASME BSACIST Student Section in association with the Department of Mechanical Engineering',
    summary:
      'A national-level industry-collaborated engineering hackathon held on 12 November 2026, bringing student teams together to solve real manufacturing, sustainability, digital systems, and occupational safety challenges across two tracks.',
    tracks: ['Industry-based Hackathon', 'Industrial Safety-based Hackathon'],
    detailRoute: '/events/industrix-2026',
    badgeLabel: 'National-Level Hackathon',
  },
];

export const industrixArchive = {
  event: eventsCatalog[0],
  submissionDeadline: '10 November 2026, 11:59 PM IST',
  inaugurationSchedule: [
    {
      sNo: 1,
      program: 'Qirath',
      time: '09:00 – 09:03',
      personInCharge: 'Mr. Mohammed Sarfaraz Razeen',
      designation: 'II Year Mech-A',
    },
    {
      sNo: 2,
      program: 'State Song',
      time: '09:03 – 09:06',
      personInCharge: 'Ms. Mirudhula',
      designation: 'II Year Mech',
    },
    {
      sNo: 3,
      program: 'Welcome Address',
      time: '09:06 – 09:08',
      personInCharge: 'Mr. Sathick A. S.',
      designation: 'President, ASME BSACIST Student Section',
    },
    {
      sNo: 4,
      program: 'Inaugural Address',
      time: '09:08 – 09:13',
      personInCharge: 'Dr. V. Muralidharan',
      designation: 'HoD / Mechanical Engineering',
    },
    {
      sNo: 5,
      program: 'Felicitation',
      time: '09:13 – 09:18',
      personInCharge: 'Dr. H. Siddhi Jailani',
      designation: 'Dean / School of Mechanical Sciences',
    },
    {
      sNo: 6,
      program: 'Vote of Thanks',
      time: '09:18 – 09:20',
      personInCharge: 'Ms. Kowshika T',
      designation: 'Event Program Schedule',
    },
  ] satisfies ProgramScheduleItem[],

  trackFormats: [
    {
      name: 'Industry-based Hackathon (IBH)',
      code: 'TRACK-01 // IBH',
      format: 'Consolidated PowerPoint Presentation (Official Slide Structure)',
      requirements: [
        'Twelve real-world problem statements sourced from industry compendiums.',
        'Required 200+ word single-paragraph abstract covering problem, methodology, innovation, and expected outcome.',
        'Freestyle visual presentation design while preserving the mandatory slide-wise structure.',
      ],
    },
    {
      name: 'Industrial Safety-based Hackathon (ISBH)',
      code: 'TRACK-02 // ISBH',
      format: 'Digital Poster (PDF) + Physical Printed A3 Poster',
      requirements: [
        'Eight occupational and industrial safety problem statements covering guarding, ergonomics, confined spaces, electrical panels, and digital hazard monitoring.',
        'Required 200+ word abstract and explicit coverage of preventive measures, risk reduction, and applicable safety standards.',
        'Shortlisted teams brought physical A3-size prints matching their digital submission.',
      ],
    },
  ],

  evaluationCriteria: [
    {
      sNo: 1,
      criteria: 'Problem understanding & root-cause analysis',
      focus: 'Defines the problem accurately; identifies users, operating context, constraints, root causes and key gaps.',
      maxMarks: 15,
    },
    {
      sNo: 2,
      criteria: 'Originality & innovation',
      focus: 'Creativity and novelty of the approach; meaningful improvement over existing methods; appropriate use of technology.',
      maxMarks: 15,
    },
    {
      sNo: 3,
      criteria: 'Technical soundness & feasibility',
      focus: 'Engineering / technical justification; sound design choices, calculations, architecture or process logic; realistic assumptions.',
      maxMarks: 20,
    },
    {
      sNo: 4,
      criteria: 'Solution development & validation',
      focus: 'Quality of concept development; evidence through calculations, drawings, CAD, simulation, data, testing, prototype or validation plan.',
      maxMarks: 15,
    },
    {
      sNo: 5,
      criteria: 'Implementation & deployment plan',
      focus: 'Practical execution roadmap, resources, materials, skills, timeline, integration, maintenance and implementation risks.',
      maxMarks: 10,
    },
    {
      sNo: 6,
      criteria: 'Impact, safety & sustainability',
      focus: 'Expected industrial / user impact; reliability, risk reduction, environmental and resource considerations, and cost-effectiveness.',
      maxMarks: 10,
    },
    {
      sNo: 7,
      criteria: 'Presentation, demonstration & Q&A',
      focus: 'Clear and structured explanation; effective use of visuals / demonstration; team contribution; reasoned responses to judges.',
      maxMarks: 15,
    },
  ] satisfies EvaluationCriterion[],

  industryPartnersMentioned: [
    { name: 'HL Mando (Anand India Private Limited – Plant 3)', note: 'Mentioned in prior material & IBH Problem Statement Compendium (PS#101)' },
    { name: 'Thejo Engineering Limited', note: 'Mentioned in prior material & IBH Problem Statement Compendium (PS#501)' },
    { name: 'Polyhose', note: 'Mentioned in prior material & IBH Problem Statement Compendium (PS#301–PS#303)' },
    { name: 'Oxlera Private Limited', note: 'Mentioned in prior material & IBH Problem Statement Compendium (PS#201–PS#202)' },
    { name: 'JSW', note: 'Listed in IBH Problem Statement Compendium (PS#402)' },
    { name: 'Trentar Private Limited', note: 'Listed in IBH Problem Statement Compendium (PS#601–PS#604)' },
  ],

  problemStatements: [
    // Industry-based Hackathon
    {
      sNo: 1,
      psCode: 'PS#101',
      title: 'Utilisation of waste sand generated at HL Mando Anand India Private Limited – Plant 3',
      brief: 'Investigate safe, technically feasible, and economically viable reuse routes—particularly as construction-material inputs—for dust-collector fines, rejected moulding/core waste, and excess sand.',
      domain: 'Mechanical / Materials / Civil & Construction / Environmental Engineering',
      industry: 'HL Mando',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 2,
      psCode: 'PS#501',
      title: 'Integrated, affordable OTDR, DTSS and DAS platform using a single optical-fibre system',
      brief: 'Combine optical time-domain reflectometry, distributed temperature/strain sensing, and distributed acoustic sensing on a shared fibre with signal processing for fault and anomaly detection.',
      domain: 'Photonics / Optical & Electronics / Embedded Systems / Signal Processing',
      industry: 'Thejo Engineering Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 3,
      psCode: 'PS#402',
      title: 'Prevent conveyor-belt slippage and sideways tracking in industrial production lines',
      brief: 'Design a practical mechanical guidance, tensioning, alignment, or monitoring solution that improves belt traction and tracking stability while reducing maintenance needs.',
      domain: 'Mechanical / Manufacturing / Industrial Engineering',
      industry: 'JSW',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 4,
      psCode: 'PS#201',
      title: 'Simplified digital system for supplier carbon-activity data collection and Scope 3 estimation',
      brief: 'Enable suppliers to submit electricity, fuel, and production activity data in a validated, traceable digital system to support Scope 3 emissions estimation.',
      domain: 'Computer Science / Software / Environmental Engineering',
      industry: 'Oxlera Private Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 5,
      psCode: 'PS#202',
      title: 'Optimal CO₂ capture point and conceptual carbon capture system for a cement plant',
      brief: 'Evaluate clinker production streams (precalciner, rotary kiln, preheater, exhaust) and design a conceptual CO₂ capture and integration system.',
      domain: 'Chemical / Environmental / Mechanical Engineering',
      industry: 'Oxlera Private Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 6,
      psCode: 'PS#301',
      title: 'Prevent colour fading in EPDM and NBR/PVC rubber compounds during steam curing & UV exposure',
      brief: 'Identify formulation, material, curing, or surface factors causing colour change during direct steam curing and 168-hour UV testing, and propose compatible remedies.',
      domain: 'Polymer / Materials / Chemical Engineering',
      industry: 'Polyhose',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 7,
      psCode: 'PS#302',
      title: 'Eliminate cover blistering in peroxide-cured CPE rubber during direct steam curing',
      brief: 'Determine root causes of blister formation and develop a production-suitable corrective approach preserving cover properties.',
      domain: 'Polymer / Materials / Chemical Engineering',
      industry: 'Polyhose',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 8,
      psCode: 'PS#303',
      title: 'Prevent pit marks on the inner tube surface of rubber hoses',
      brief: 'Trace material, extrusion, tooling, or handling origins of inner-tube pit marks and propose elimination and verification methods.',
      domain: 'Polymer / Materials / Manufacturing Engineering',
      industry: 'Polyhose',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 9,
      psCode: 'PS#601',
      title: 'Improve business operations and customer response speed through digitization and AI',
      brief: 'Develop a practical AI and digitalization workflow automating routine SME business activities and accelerating customer query resolution.',
      domain: 'Artificial Intelligence / Information Technology / Business Management',
      industry: 'Trentar Private Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 10,
      psCode: 'PS#602',
      title: 'Implement circular economy practices and waste management efficiency in SMEs',
      brief: 'Propose a practical circular economy model for production scrap, packaging waste, and resource recovery in small and medium-scale industries.',
      domain: 'Environmental / Industrial Engineering / Sustainability',
      industry: 'Trentar Private Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 11,
      psCode: 'PS#603',
      title: 'Improve product design and quality based on customer feedback and warranty issues',
      brief: 'Analyze warranty and complaint data systematically to identify recurring defects and feed improvements back into product design and manufacturing.',
      domain: 'Mechanical Engineering / Product Design / Quality Engineering',
      industry: 'Trentar Private Limited',
      track: 'Industry-based Hackathon',
    },
    {
      sNo: 12,
      psCode: 'PS#604',
      title: 'Scale green energy adoption through small-scale solar power integration in industries',
      brief: 'Design a feasible small-scale solar integration model covering energy utilization, grid integration, storage, and economic viability.',
      domain: 'Electrical Engineering / Renewable Energy / Energy Management',
      industry: 'Trentar Private Limited',
      track: 'Industry-based Hackathon',
    },

    // Industrial Safety-based Hackathon
    {
      sNo: 1,
      psCode: 'PS#701',
      title: 'Improve machine safety through practical guarding and risk-reduction strategies',
      brief: 'Identify major risk points on industrial presses, lathes, conveyors, or cutting machines and propose guarding, interlocking, and safe access concepts.',
      domain: 'Mechanical / Materials / Civil / Environmental Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 2,
      psCode: 'PS#702',
      title: 'Reduce uneven tyre wear in passenger cars while maintaining safety, comfort, and low cost',
      brief: 'Propose practical mechanical suspension, alignment, or vehicle-level concepts to reduce uneven tyre wear without compromising ride or safety.',
      domain: 'Automotive / Mechanical Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 3,
      psCode: 'PS#703',
      title: 'Reduce collision risks between pedestrians and material-handling vehicles',
      brief: 'Develop traffic segregation, visibility, speed management, or warning concepts for shared factory and warehouse corridors.',
      domain: 'Mechanical / Civil / Electrical & Electronics / Industrial Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 4,
      psCode: 'PS#704',
      title: 'Improve safety in confined-space maintenance operations',
      brief: 'Assess confined-space hazards in tanks, pits, and vessels and recommend entry authorization, atmospheric monitoring, communication, and rescue planning.',
      domain: 'Mechanical / Chemical / Instrumentation / Occupational Safety',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 5,
      psCode: 'PS#705',
      title: 'Prevent electrical hazards in industrial distribution and control panels',
      brief: 'Address overheating, insulation deterioration, overloading, and unsafe access with thermal assessment, protection, enclosure design, and LOTO/isolation practices.',
      domain: 'Electrical / Electronics / Instrumentation Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 6,
      psCode: 'PS#706',
      title: 'Improve safe storage, transfer, and handling of industrial chemicals',
      brief: 'Recommend improvements to storage layout, container identification, transfer safety, secondary containment, and spill readiness.',
      domain: 'Chemical / Materials / Mechanical / Environmental Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 7,
      psCode: 'PS#707',
      title: 'Improve industrial safety through predictive monitoring and digital hazard analysis',
      brief: 'Propose sensor-driven early warning and connected digital near-miss / hazard tracking workflows addressing false alarms and usability.',
      domain: 'Computer Science / AI & Data / Electronics / Industrial Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
    {
      sNo: 8,
      psCode: 'PS#708',
      title: 'Prevent conveyor-belt slippage and sideways tracking in industrial production lines',
      brief: 'Design practical mechanical guidance, alignment, tensioning, or safety-monitoring concepts for reliable conveyor operation.',
      domain: 'Mechanical / Manufacturing / Industrial Engineering',
      track: 'Industrial Safety-based Hackathon',
    },
  ] satisfies ProblemStatementItem[],
};
