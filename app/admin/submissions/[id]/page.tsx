import Link from 'next/link';
export default async function Review({params}:{params:Promise<{id:string}>}){const{id}=await params;return <div><h1>Review Submission {id}</h1><p>Manual scoring controls go here.</p><Link href={`/admin/reports/${id}`}>Generate/View Report</Link></div>}
