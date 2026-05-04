import Link from 'next/link';

const card: React.CSSProperties = { background: '#fff', border: '1px solid #dde3ea', borderRadius: 12, padding: 18 };

export default function PreviewPage() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h1 style={{ marginBottom: 0 }}>Trade Proof Product Preview</h1>
      <p style={{ marginTop: 0, color: '#4a5b70' }}>This is a visual one-page mock of the HVAC hiring workflow.</p>
      <section style={{ ...card, background: 'linear-gradient(135deg,#0a2f6b,#123f85)', color: '#fff' }}>
        <h2 style={{ marginTop: 0 }}>Stop hiring HVAC techs based on resumes and gut feeling.</h2>
        <p>Trade Proof helps you assess diagnostic process, safety judgment, communication, and documentation before dispatch.</p>
        <div style={{ display: 'flex', gap: 10 }}><Link href='/admin/invites/new'>Create Invite</Link><Link href='/assessment/demo-token'>Candidate View</Link></div>
      </section>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={card}><h3>Admin Dashboard Snapshot</h3><ul><li>Total Invites: 12</li><li>Pending: 5</li><li>Completed: 7</li><li>Needs Review: 3</li></ul></div>
        <div style={card}><h3>Candidate Assessment Snapshot</h3><p><b>Q1:</b> No-cool call ... first three checks?</p><p><b>Status:</b> 20 / 20 answered</p></div>
      </section>
      <section style={card}><h3>Scorecard Snapshot</h3><p><b>Overall Trade Proof Score:</b> 76</p><p><b>Role Fit:</b> Junior Service Tech / Service Tech with supervision</p></section>
      <section style={card}><h3>Next Clicks</h3><p><Link href='/'>Home</Link> · <Link href='/demo'>Demo</Link> · <Link href='/admin'>Admin</Link> · <Link href='/admin/reports/demo'>Report</Link></p></section>
    </div>
  );
}
