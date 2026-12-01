import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import BottomNav from './BottomNav'
import Footer from './Footer'
export default function AppShell(){return <><Nav/><main className="page"><Outlet/></main><Footer/><BottomNav/></>}