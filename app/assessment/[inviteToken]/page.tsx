import { QUESTIONS } from '../../../lib/questions';
export default async function Assessment({params}:{params:Promise<{inviteToken:string}>}){const {inviteToken}=await params;return <div><h1>Assessment {inviteToken}</h1><ol>{QUESTIONS.map(q=><li key={q.id}>{q.prompt}</li>)}</ol></div>}
