'use client';
import { useState } from 'react';
export default function NewInvite(){const[token,setToken]=useState('');return <div><h1>Create Invite</h1><button onClick={()=>setToken(Math.random().toString(36).slice(2,10))}>Create token</button>{token&&<p>Assessment link: /assessment/{token}</p>}</div>}
