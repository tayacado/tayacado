import {useState} from 'react'
export default function AdminLogin(){
  const [email,setEmail]=useState('')
  const [pwd,setPwd]=useState('')
  const handle=(e)=>{e.preventDefault(); if(email===process.env.NEXT_PUBLIC_ADMIN_DEFAULT_EMAIL && pwd===process.env.NEXT_PUBLIC_ADMIN_DEFAULT_PASSWORD) window.location.href='/admin/dashboard'; else alert('Identifiants incorrects')}
  return (<main style={{padding:24}}><h1>Admin Login</h1><form onSubmit={handle}><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><br/><input type='password' placeholder='Password' value={pwd} onChange={e=>setPwd(e.target.value)} /><br/><button type='submit'>Se connecter</button></form></main>)
}
