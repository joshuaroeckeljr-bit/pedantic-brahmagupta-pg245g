import { calculateWeightedScore } from '../../../../lib/scoring';
import { generateNarrative, roleFit } from '../../../../lib/reportRules';

export default function Report(){
  const calc=calculateWeightedScore([{section:'Diagnostic Thinking',points:20,max:30},{section:'Safety Judgment',points:15,max:20},{section:'Technical Fundamentals',points:12,max:20},{section:'Customer Communication',points:10,max:15},{section:'Documentation',points:9,max:15}]);
  const role=roleFit(calc.overall); const notes=generateNarrative(calc.sectionPercent);
  return <div><h1>Trade Proof Report</h1><p>Overall: {calc.overall}</p><p>Role fit: {role}</p><h3>Strengths</h3><ul>{notes.strengths.map(s=><li key={s}>{s}</li>)}</ul><h3>Concerns</h3><ul>{notes.concerns.map(s=><li key={s}>{s}</li>)}</ul></div>
}
