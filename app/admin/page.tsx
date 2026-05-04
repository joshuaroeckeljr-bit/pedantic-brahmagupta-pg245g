import Link from 'next/link';
export default function Admin(){return <div><h1>Admin Dashboard</h1><ul><li><Link href='/admin/invites/new'>Create Invite</Link></li><li><Link href='/admin/submissions'>View Submissions</Link></li></ul></div>}
