export type Question = {
  id: number;
  section: 'Diagnostic Thinking' | 'Safety Judgment' | 'Technical Fundamentals' | 'Customer Communication' | 'Documentation';
  question_type: 'short_answer' | 'multiple_choice' | 'long_answer';
  prompt: string;
  max_points: number;
};

export const QUESTIONS: Question[] = [
  { id: 1, section: 'Diagnostic Thinking', question_type: 'long_answer', max_points: 5, prompt: 'You arrive at a no-cool call. Thermostat calls, blower runs, condenser off. First three checks and why?' },
  { id: 2, section: 'Diagnostic Thinking', question_type: 'short_answer', max_points: 5, prompt: 'Return 75°F, supply 66°F. What does this suggest and what next?' },
  { id: 3, section: 'Diagnostic Thinking', question_type: 'multiple_choice', max_points: 5, prompt: 'Inducer starts, igniter glows, burners light then drop. Next likely check?' },
  { id: 4, section: 'Diagnostic Thinking', question_type: 'long_answer', max_points: 5, prompt: 'After capacitor replacement, what checks before leaving?' },
  { id: 5, section: 'Diagnostic Thinking', question_type: 'short_answer', max_points: 5, prompt: 'Process before condemning a compressor?' },
  { id: 6, section: 'Diagnostic Thinking', question_type: 'short_answer', max_points: 5, prompt: 'System freezing up: name four possible causes.' },
  { id: 7, section: 'Safety Judgment', question_type: 'long_answer', max_points: 5, prompt: 'Furnace rollout signs and customer asks to run overnight. What do you do?' },
  { id: 8, section: 'Safety Judgment', question_type: 'multiple_choice', max_points: 5, prompt: 'Float switch keeps shutting AC down. What is acceptable?' },
  { id: 9, section: 'Safety Judgment', question_type: 'short_answer', max_points: 5, prompt: 'Electrical safety steps before opening outdoor panel?' },
  { id: 10, section: 'Safety Judgment', question_type: 'long_answer', max_points: 5, prompt: 'Customer has headaches when furnace runs. How do you handle this?' },
  { id: 11, section: 'Technical Fundamentals', question_type: 'short_answer', max_points: 5, prompt: 'Why verify airflow before refrigerant adjustment?' },
  { id: 12, section: 'Technical Fundamentals', question_type: 'multiple_choice', max_points: 5, prompt: 'Dirty condenser coil most commonly causes what?' },
  { id: 13, section: 'Technical Fundamentals', question_type: 'short_answer', max_points: 5, prompt: 'What data do you gather for repair-vs-replace?' },
  { id: 14, section: 'Technical Fundamentals', question_type: 'short_answer', max_points: 5, prompt: 'What does static pressure tell you?' },
  { id: 15, section: 'Customer Communication', question_type: 'long_answer', max_points: 5, prompt: 'Explain compressor replacement vs replacement options for 20-year-old AC.' },
  { id: 16, section: 'Customer Communication', question_type: 'long_answer', max_points: 5, prompt: 'How do you respond to “another company is cheaper”?' },
  { id: 17, section: 'Customer Communication', question_type: 'long_answer', max_points: 5, prompt: 'How do you communicate your delay after making a mistake?' },
  { id: 18, section: 'Documentation', question_type: 'long_answer', max_points: 5, prompt: 'Write service note: failed capacitor replaced and operation verified.' },
  { id: 19, section: 'Documentation', question_type: 'long_answer', max_points: 5, prompt: 'Write service note: dirty filter/coil, low split, no charge adjustment yet.' },
  { id: 20, section: 'Documentation', question_type: 'short_answer', max_points: 5, prompt: 'Name five must-have items in a strong HVAC service note.' }
];
