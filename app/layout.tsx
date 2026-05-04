import Link from 'next/link';

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html>
      <body style={{margin:0,fontFamily:'Inter, Arial, sans-serif',background:'#f4f6f8',color:'#0a2342'}}>
        <header style={{background:'#fff',borderBottom:'1px solid #dde3ea'}}>
          <div style={{maxWidth:1100,margin:'0 auto',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontSize:28,fontWeight:800}}><span style={{color:'#0a2f6b'}}>Trade</span><span style={{color:'#ff6b00'}}>Proof</span></div>
            <nav style={{display:'flex',gap:14,fontWeight:600}}>
              <Link href='/'>Home</Link><Link href='/admin'>Admin</Link><Link href='/admin/invites/new'>New Invite</Link><Link href='/admin/submissions'>Submissions</Link><Link href='/demo'>Demo</Link><Link href='/preview'>Preview</Link>
            </nav>
          </div>
        </header>
        <main style={{maxWidth:1100,margin:'0 auto',padding:'24px 20px'}}>{children}</main>
      </body>
    </html>
  );
}
