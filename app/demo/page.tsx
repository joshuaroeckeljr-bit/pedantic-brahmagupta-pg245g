import Link from 'next/link';
export default function Demo(){
  return <div style={{display:'grid',gap:16}}>
    <h1>Trade Proof Demo Preview</h1>
    <p>Use this page to click through the core MVP flow.</p>
    <ol>
      <li><Link href='/admin/login'>Admin login</Link></li>
      <li><Link href='/admin/invites/new'>Create candidate invite</Link></li>
      <li>Open candidate link: <code>/assessment/[inviteToken]</code></li>
      <li><Link href='/admin/submissions'>Review submissions</Link></li>
      <li><Link href='/admin/reports/demo'>View scorecard report</Link></li>
    </ol>
  </div>
}
