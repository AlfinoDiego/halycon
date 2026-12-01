import { Search, ShoppingBag, UserRound, Menu, X } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useStore } from '../../store/useStore'
export default function Nav(){
 const [open,setOpen]=useState(false),[search,setSearch]=useState(''),navigate=useNavigate(),user=useStore(s=>s.user),orders=useStore(s=>s.orders)
 const submit=(e:React.FormEvent)=>{e.preventDefault();navigate(`/catalog?q=${encodeURIComponent(search)}`);setOpen(false)}
 return <header className="topbar"><div className="nav-inner">
  <Link to="/" className="brand">HALCYON<span>.</span><small>PLAY, UNINTERRUPTED.</small></Link>
  <nav className={`nav-links ${open?'nav-open':''}`}><NavLink to="/catalog" onClick={()=>setOpen(false)}>Discover</NavLink><NavLink to="/promotions" onClick={()=>setOpen(false)}>Offers</NavLink><NavLink to="/orders" onClick={()=>setOpen(false)}>Orders</NavLink><NavLink to="/support" onClick={()=>setOpen(false)}>Support</NavLink></nav>
  <div className="nav-actions"><form className="nav-search" onSubmit={submit}><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a game"/><kbd>↵</kbd></form><Link to="/wallet" className="nav-wallet"><ShoppingBag size={17}/><span>{orders.length||'Wallet'}</span></Link><Link to={user?'/account':'/auth'} className="avatar-button"><UserRound size={17}/></Link><button className="mobile-menu icon-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
 </div></header>
}