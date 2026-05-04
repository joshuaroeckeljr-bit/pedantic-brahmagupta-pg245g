import Link from 'next/link';

export default function Home(){
  return <section style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:24,alignItems:'start'}}>
    <div style={{background:'#fff',padding:24,borderRadius:12,border:'1px solid #dde3ea'}}>
      <h1 style={{fontSize:42,lineHeight:1.1,marginTop:0}}>Stop hiring HVAC techs based on resumes and gut feeling.</h1>
      <p style={{fontSize:18,color:'#3b4a5a'}}>Trade Proof gives HVAC companies a practical skills assessment before they put a candidate in a truck.</p>
      <div style={{display:'flex',gap:10}}>
        <Link href='/admin/invites/new'>Test a Candidate</Link>
        <Link href='/demo'>Preview Demo Flow</Link>
      </div>
    </div>
    <div style={{background:'#0a2f6b',color:'#fff',padding:24,borderRadius:12}}>
      <h3 style={{marginTop:0}}>What you get</h3>
      <ul>
        <li>20-question HVAC service assessment</li><li>Auto + manual scoring workflow</li><li>Role-fit recommendation</li><li>Training and interview follow-up prompts</li>
      </ul>
      <p style={{fontWeight:700,color:'#ff9f4a'}}>Trade Proof MVP preview is now live in this build.</p>
    </div>
  </section>
}
