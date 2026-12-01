import { Compass, Heart, House, ReceiptText, Wallet } from 'lucide-react'
import { NavLink } from 'react-router-dom'
export default function BottomNav(){return <nav className="bottom-nav"><NavLink to="/"><House/></NavLink><NavLink to="/catalog"><Compass/></NavLink><NavLink to="/orders"><ReceiptText/></NavLink><NavLink to="/wallet"><Wallet/></NavLink><NavLink to="/account"><Heart/></NavLink></nav>}