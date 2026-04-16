import { CalculatorConfig } from '@/types/calculator';

export const educationCalculators: CalculatorConfig[] = [
  {
    slug: 'gpa-calculator',
    title: 'GPA Calculator',
    description: 'Calculate your Grade Point Average (GPA) based on grades and credit hours.',
    category: 'education',
    icon: 'GraduationCap',
    keywords: ['GPA calculator', 'grade point average calculator', 'college GPA calculator India'],
    fields: [
      { name: 'grades', label: 'Grades & Credits (e.g. A:4,B:3,A:3)', type: 'text', defaultValue: 'A:4,B:3,A:3,B+:3,A:2', placeholder: 'Grade:Credits, ...' },
    ],
    calculate: (v) => {
      const gradePoints: Record<string, number> = { 'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'D': 4, 'F': 0 };
      const entries = String(v.grades).split(',').map(e => {
        const [grade, credits] = e.trim().split(':');
        return { grade: grade?.trim().toUpperCase(), credits: Number(credits?.trim()) };
      }).filter(e => e.grade && !isNaN(e.credits) && e.credits > 0);
      if (entries.length === 0) return [{ label: 'Enter grades as Grade:Credits', value: 'e.g. A:4,B:3', highlight: true }];
      let totalPoints = 0, totalCredits = 0;
      entries.forEach(e => {
        const points = gradePoints[e.grade] ?? 0;
        totalPoints += points * e.credits;
        totalCredits += e.credits;
      });
      const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
      return [
        { label: 'GPA', value: gpa.toFixed(2), highlight: true },
        { label: 'Total Credits', value: totalCredits },
        { label: 'Total Grade Points', value: totalPoints },
        { label: 'Percentage (approx)', value: ((gpa - 0.75) * 10).toFixed(1), suffix: '%' },
      ];
    },
    formula: 'GPA = Σ(Grade Points × Credits) / Total Credits',
    formulaExplanation: 'Multiply each course grade points by its credit hours, sum all, and divide by total credits.',
    example: { input: 'A:4, B:3, A:3, B+:3, A:2', output: 'GPA: 7.53' },
    faqs: [
      { question: 'What is the GPA scale in India?', answer: 'Indian universities typically use a 10-point scale: O=10, A+=9, A=8, B+=7, B=6, C=5, D=4, F=0.' },
      { question: 'How to convert GPA to percentage?', answer: 'A common formula is: Percentage = (GPA - 0.75) × 10. However, this varies by university.' },
    ],
    relatedSlugs: ['percentage-to-cgpa', 'percentage-calculator'],
  },
  {
    slug: 'percentage-to-cgpa',
    title: 'Percentage to CGPA Converter',
    description: 'Convert percentage to CGPA and CGPA to percentage using standard Indian university conversion.',
    category: 'education',
    icon: 'ArrowUpDown',
    keywords: ['percentage to CGPA', 'CGPA to percentage', 'CGPA converter India'],
    fields: [
      { name: 'mode', label: 'Convert', type: 'select', defaultValue: 'ptoc', options: [{ label: 'Percentage → CGPA', value: 'ptoc' }, { label: 'CGPA → Percentage', value: 'ctop' }] },
      { name: 'value', label: 'Enter Value', type: 'number', defaultValue: 75, min: 0, max: 100, step: 0.1 },
    ],
    calculate: (v) => {
      if (v.mode === 'ptoc') {
        const cgpa = v.value / 9.5;
        return [
          { label: 'CGPA', value: cgpa.toFixed(2), highlight: true },
          { label: 'Percentage', value: v.value, suffix: '%' },
          { label: 'Formula Used', value: 'CGPA = Percentage / 9.5' },
        ];
      } else {
        const percentage = v.value * 9.5;
        return [
          { label: 'Percentage', value: percentage.toFixed(1), suffix: '%', highlight: true },
          { label: 'CGPA', value: v.value },
          { label: 'Formula Used', value: 'Percentage = CGPA × 9.5' },
        ];
      }
    },
    formula: 'CGPA = Percentage / 9.5 | Percentage = CGPA × 9.5',
    formulaExplanation: 'This is the CBSE-recommended formula. Other universities may use different conversion factors.',
    example: { input: 'Percentage: 75%', output: 'CGPA: 7.89' },
    faqs: [
      { question: 'Is this formula universal?', answer: 'No, this uses the CBSE formula (÷9.5). VTU, Mumbai University, and others may use different conversion formulas. Check with your university.' },
    ],
    relatedSlugs: ['gpa-calculator', 'percentage-calculator'],
  },
  {
    slug: 'study-time-planner',
    title: 'Study Time Planner',
    description: 'Plan your study schedule based on subjects, exam dates, and available hours.',
    category: 'education',
    icon: 'BookOpen',
    keywords: ['study time planner', 'study schedule calculator', 'exam preparation planner'],
    fields: [
      { name: 'subjects', label: 'Number of Subjects', type: 'number', defaultValue: 5, min: 1, max: 20 },
      { name: 'daysUntilExam', label: 'Days Until Exam', type: 'number', defaultValue: 30, min: 1, max: 365 },
      { name: 'hoursPerDay', label: 'Study Hours Per Day', type: 'number', defaultValue: 6, min: 1, max: 16, step: 0.5 },
    ],
    calculate: (v) => {
      const totalHours = v.daysUntilExam * v.hoursPerDay;
      const hoursPerSubject = totalHours / v.subjects;
      const daysPerSubject = v.daysUntilExam / v.subjects;
      return [
        { label: 'Total Study Hours', value: totalHours, suffix: ' hours', highlight: true },
        { label: 'Hours per Subject', value: hoursPerSubject.toFixed(1), suffix: ' hours' },
        { label: 'Days per Subject', value: daysPerSubject.toFixed(1), suffix: ' days' },
        { label: 'Revision Days (20%)', value: Math.ceil(v.daysUntilExam * 0.2), suffix: ' days' },
        { label: 'Effective Study Days', value: Math.floor(v.daysUntilExam * 0.8), suffix: ' days' },
      ];
    },
    formula: 'Hours per Subject = (Days × Hours/Day) / Subjects',
    formulaExplanation: 'Divides total available study hours equally among subjects, reserving 20% of days for revision.',
    example: { input: '5 subjects | 30 days | 6 hours/day', output: 'Total: 180h | 36h per subject' },
    faqs: [
      { question: 'How many hours should I study per day?', answer: 'Quality matters more than quantity. 6-8 hours of focused study with breaks is generally effective. Use techniques like Pomodoro (25 min study, 5 min break).' },
    ],
    relatedSlugs: ['gpa-calculator', 'age-calculator'],
  },
];
