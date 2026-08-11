export interface Subject {
  id: string;
  name: string;
  code: string;
  iconName: string;
  description: string;
  color: string;
  highlights: string[];
  syllabusTopics: string[];
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: 'Student' | 'Parent';
  class: 'Class 9th' | 'Class 10th' | 'Alumni';
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const INSTITUTE_INFO = {
  name: 'Dushyant Classes',
  founder: 'Dushyant Sikarwar',
  tagline: 'Build Your Strongest Academic Foundation',
  subTagline: 'Expert guidance for Class 9th & 10th students in Mathematics, Science, English and Social Science.',
  since: '2020',
  studentsTaught: '1000+',
  location: '42Q3+3PX, Gurdwara Road, Madhu Nagar, Agra, Uttar Pradesh 282001',
  phone: '08126533784',
  whatsappNumber: '918126533784',
  googleMapsUrl: 'https://www.google.com/maps/place/Dushyant+Classes/@27.1377259,78.0043629,775m/data=!3m2!1e3!4b1!4m6!3m5!1s0x397476a4d0c037b5:0xbb186cc2561062b1!8m2!3d27.1377259!4d78.0043629!16s%2Fg%2F11jzqpqhq5',
  classesOffered: ['9th Class', '10th Class'],
  subjectsOffered: ['Mathematics', 'Science', 'English', 'Social Science (SST)'],
};

export const SUBJECTS_DATA: Subject[] = [
  {
    id: 'maths',
    name: 'Mathematics',
    code: 'MATH',
    iconName: 'Calculator',
    description: 'Build strong mathematical concepts through logical thinking, step-by-step problem solving, and regular practice.',
    color: 'from-orange-500 to-amber-600',
    highlights: [
      'NCERT & Reference Book Problem Mastery',
      'Algebra, Geometry & Trigonometry Precision',
      'Special Mental Math & Calculation Speed Techniques',
      'Weekly Formula Memory & Application Tests'
    ],
    syllabusTopics: [
      'Real Numbers & Polynomials',
      'Linear Equations & Quadratic Equations',
      'Triangles, Circles & Coordinate Geometry',
      'Introduction & Applications of Trigonometry',
      'Surface Areas, Volumes & Statistics'
    ]
  },
  {
    id: 'science',
    name: 'Science',
    code: 'SCI',
    iconName: 'Atom',
    description: 'Understand concepts deeply through practical examples and logical reasoning instead of rote memorization.',
    color: 'from-amber-500 to-orange-600',
    highlights: [
      'Physics: Conceptual Numerical Solving & Ray Diagrams',
      'Chemistry: Chemical Reactions & Equation Balancing',
      'Biology: Detailed Diagram Practice & Process Understanding',
      'Regular Conceptual Quiz & Experiment Demonstrations'
    ],
    syllabusTopics: [
      'Chemical Reactions, Acids, Bases & Metals',
      'Life Processes, Control & Coordination',
      'Light - Reflection & Refraction, Human Eye',
      'Electricity & Magnetic Effects of Electric Current',
      'Carbon Compounds & Natural Resources'
    ]
  },
  {
    id: 'english',
    name: 'English',
    code: 'ENG',
    iconName: 'BookOpen',
    description: 'Improve grammar accuracy, reading comprehension, writing structure, and confident verbal communication.',
    color: 'from-orange-600 to-red-500',
    highlights: [
      'Grammar Fundamentals & Tense Mastery',
      'Analytical Paragraph & Formal Letter Writing Skills',
      'Literature Chapter Analysis & Question Answering Method',
      'Vocabulary Expansion & Exam Presentation Training'
    ],
    syllabusTopics: [
      'Comprehensive English Grammar & Editing',
      'Reading Comprehension & Unseen Passage Strategies',
      'Creative & Formal Writing Skills (Letters, Analytical Articles)',
      'First Flight & Footprints Without Feet Prose & Poetry',
      'Communication Confidence & Accent Improvement'
    ]
  },
  {
    id: 'sst',
    name: 'Social Science (SST)',
    code: 'SST',
    iconName: 'Globe',
    description: 'Understand history, geography, civics, and economics through structured timelines, map work, and conceptual clarity.',
    color: 'from-amber-600 to-orange-700',
    highlights: [
      'Chronological Timeline Storytelling for History',
      'Interactive India & World Map Pointing Practice',
      'Answer Writing Techniques for 3-mark & 5-mark Questions',
      'Mind Maps for Civics & Economic Systems'
    ],
    syllabusTopics: [
      'Rise of Nationalism in Europe & India (History)',
      'Resources, Agriculture, Manufacturing & Lifelines (Geography)',
      'Power Sharing, Federalism, Gender & Democracy (Civics)',
      'Development, Sectors of Economy, Money & Credit (Economics)',
      'Map Marking & CBSE Board Sample Paper Solving'
    ]
  }
];

export const FEATURES_DATA: Feature[] = [
  {
    title: 'Concept-Based Learning',
    description: 'Understand core principles deeply instead of memorizing answers. We ensure every concept is crystal clear before moving forward.',
    icon: 'Lightbulb'
  },
  {
    title: 'Personal Attention',
    description: 'Small batch sizes mean focused guidance for individual student strengths, weaknesses, and unique learning paces.',
    icon: 'Users'
  },
  {
    title: 'Regular Practice',
    description: 'Consistent chapter-wise worksheets, homework assignments, and daily practice problems (DPPs) to build speed and accuracy.',
    icon: 'FileText'
  },
  {
    title: 'Doubt Support',
    description: 'Dedicated doubt-solving discussions where students are encouraged to ask questions freely until all confusion is resolved.',
    icon: 'HelpCircle'
  },
  {
    title: 'Exam Preparation',
    description: 'Structured revision programs, sample paper analysis, and answer-presentation training for maximum school & board exam marks.',
    icon: 'Award'
  },
  {
    title: 'Strong Fundamentals',
    description: 'Build a rock-solid foundation in Class 9 & 10 to effortlessly transition into competitive fields like IIT-JEE, NEET, and Defence.',
    icon: 'Target'
  }
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Learn',
    subtitle: 'Interactive Classroom Teaching',
    description: 'Deep dive into concepts with real-world examples, diagrams, and visual breakdowns by Dushyant Sikarwar.',
    icon: 'BookOpen'
  },
  {
    step: '02',
    title: 'Practice',
    subtitle: 'Daily Assignment Sheets',
    description: 'Apply concepts through graded worksheets, NCERT questions, and handpicked reference problems.',
    icon: 'Edit3'
  },
  {
    step: '03',
    title: 'Test',
    subtitle: 'Weekly & Monthly Assessments',
    description: 'Evaluate mastery through timed tests modeled on latest CBSE and school board examination patterns.',
    icon: 'CheckCircle2'
  },
  {
    step: '04',
    title: 'Analyse',
    subtitle: 'Detailed Performance Review',
    description: 'Pinpoint weak spots, common mistakes, and time-management gaps with personalized teacher feedback.',
    icon: 'BarChart3'
  },
  {
    step: '05',
    title: 'Improve',
    subtitle: 'Targeted Doubt Resolution',
    description: 'Clear doubts, revise difficult topics, and sharpen answer-writing techniques for peak exam confidence.',
    icon: 'TrendingUp'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'Dushyant Sir explains Mathematics with such clarity that geometry and algebra became my favorite topics. My confidence in Class 10th maths grew immensely!',
    name: 'Aarav Sharma',
    role: 'Student',
    class: 'Class 10th',
    rating: 5
  },
  {
    id: '2',
    quote: 'As a parent, I am deeply impressed by the personal attention my daughter receives. Dushyant Classes doesn’t just teach subjects; they build genuine interest and discipline.',
    name: 'Sanjay Verma',
    role: 'Parent',
    class: 'Class 10th',
    rating: 5
  },
  {
    id: '3',
    quote: 'Science numericals and biology diagrams used to terrify me. Under Dushyant Sir’s guidance, my basics became so clear that I scored top marks in school exams.',
    name: 'Ananya Gupta',
    role: 'Student',
    class: 'Class 9th',
    rating: 5
  },
  {
    id: '4',
    quote: 'Regular weekly tests and doubt sessions helped my son overcome exam stress. Dushyant Classes provided the perfect foundation for his higher studies.',
    name: 'Sunita Rajpoot',
    role: 'Parent',
    class: 'Class 9th',
    rating: 5
  },
  {
    id: '5',
    quote: 'SST felt boring until Dushyant Sir taught us history through storylines and map practice. The notes and revision sheets were immensely helpful.',
    name: 'Rohan Meena',
    role: 'Student',
    class: 'Class 10th',
    rating: 5
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Which classes do you teach?',
    answer: 'Dushyant Classes specializes exclusively in Class 9th and Class 10th students, providing focused, tailored guidance for school exams and board preparation.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'Which subjects are available?',
    answer: 'We provide comprehensive coaching in all four core academic subjects: Mathematics, Science, English, and Social Science (SST).',
    category: 'Academics'
  },
  {
    id: 'faq-3',
    question: 'Where is Dushyant Classes located?',
    answer: 'Our institute is conveniently situated at 42Q3+3PX, Gurdwara Road, Madhu Nagar, Agra, Uttar Pradesh 282001.',
    category: 'General'
  },
  {
    id: 'faq-4',
    question: 'How can I contact the faculty?',
    answer: 'You can directly reach out to Founder & Faculty Dushyant Sikarwar via phone or WhatsApp at 08126533784.',
    category: 'Admission'
  },
  {
    id: 'faq-5',
    question: 'Can I visit the coaching centre?',
    answer: 'Yes! Students and parents are warmly welcome to visit our Madhu Nagar campus during operational hours to tour the classrooms, meet the faculty, and discuss learning plans.',
    category: 'Admission'
  },
  {
    id: 'faq-6',
    question: 'Do you provide doubt-solving support?',
    answer: 'Yes, dedicated doubt-clearing sessions are conducted regularly so that no student leaves with unresolved questions or conceptual confusion.',
    category: 'Academics'
  },
  {
    id: 'faq-7',
    question: 'How can I enquire about admission?',
    answer: 'You can submit the quick admission enquiry form on this website or click the WhatsApp button to chat with us directly for batch availability and registration.',
    category: 'Admission'
  },
  {
    id: 'faq-8',
    question: 'Do you provide preparation support for school examinations?',
    answer: 'Yes! Our structured curriculum aligns with school syllabus timelines, offering targeted revision, mock papers, and answer-writing practice before half-yearly, pre-board, and final exams.',
    category: 'Academics'
  }
];

export const ACHIEVEMENTS_CARDS = [
  {
    title: 'Conceptual Excellence',
    stat: '100%',
    description: 'Syllabus coverage aligned with latest NCERT guidelines & school exam patterns.',
    icon: 'Sparkles'
  },
  {
    title: 'Students Taught',
    stat: '1000+',
    description: 'Mentored over a thousand 9th & 10th grade students in Agra since 2020.',
    icon: 'TrendingUp'
  },
  {
    title: 'Future Career Foundation',
    stat: 'IIT / Med / Defence',
    description: 'Alumni pursuing competitive career pathways with strong fundamentals.',
    icon: 'Compass'
  },
  {
    title: 'Faculty Experience',
    stat: 'Since 2020',
    description: 'Personalized mentorship by Founder & Faculty Dushyant Sikarwar.',
    icon: 'UserCheck'
  }
];
