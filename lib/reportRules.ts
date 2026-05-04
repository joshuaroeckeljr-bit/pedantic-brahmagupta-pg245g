import { Section } from './scoring';

export function roleFit(overall:number){
  if (overall >= 85) return 'Independent Service Tech candidate';
  if (overall >= 70) return 'Junior Service Tech / Service Tech with supervision';
  if (overall >= 50) return 'Maintenance Tech or Install Helper only';
  return 'Not recommended for current role';
}

export function generateNarrative(sectionPercent: Partial<Record<Section, number>>) {
  const strengths:string[]=[]; const concerns:string[]=[];
  if ((sectionPercent['Diagnostic Thinking'] ?? 0) >= 80) strengths.push('Shows structured diagnostic thinking and avoids jumping straight to parts replacement.');
  if ((sectionPercent['Safety Judgment'] ?? 0) >= 80) strengths.push('Demonstrates strong awareness of field safety and customer risk.');
  if ((sectionPercent['Customer Communication'] ?? 0) >= 80) strengths.push('Communicates technical issues clearly and respectfully.');
  if ((sectionPercent.Documentation ?? 0) >= 80) strengths.push('Writes clear service notes that support operations and future visits.');

  if ((sectionPercent['Diagnostic Thinking'] ?? 0) < 60) concerns.push('Diagnostic process appears incomplete or inconsistent.');
  if ((sectionPercent['Safety Judgment'] ?? 0) < 60) concerns.push('Safety judgment needs review before independent dispatch.');
  if ((sectionPercent['Technical Fundamentals'] ?? 0) < 60) concerns.push('Technical fundamentals need reinforcement, especially around airflow and system performance.');
  if ((sectionPercent['Customer Communication'] ?? 0) < 60) concerns.push('Customer communication may need coaching before high-value conversations.');
  if ((sectionPercent.Documentation ?? 0) < 60) concerns.push('Service note quality may create operational and warranty issues.');
  return {strengths, concerns};
}
