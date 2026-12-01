import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { games } from '../data/games'
import GameCard from '../components/GameCard'
export default function Catalog(){
 const [params]=useSearchParams(),[q,setQ]=useState(params.get('q')||''),[category,setCategory]=useState('All')
 const categories=['All',...Array.from(new Set(games.map(g=>g.category)))]
 const shown=useMemo(()=>games.filter(g=>(category==='All'||g.category===category)&&`${g.name} ${g.publisher} ${g.category}`.toLowerCase().includes(q.toLowerCase())),[q,category])
 return <div className="content-page"><div className="page-intro"><span className="eyebrow">THE COLLECTION / 01</span><h1>Find your<br/><em>next favorite.</em></h1><p>A considered collection of games and digital credits.</p></div><div className="catalog-tools"><label className="search-field"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search games, publishers, categories..."/></label><span className="result-count">{shown.length} TITLES</span></div><div className="filter-row"><SlidersHorizontal size={15}/>{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`filter-chip ${category===c?'active':''}`}>{c}</button>)}</div>{shown.length?<div className="game-grid catalog-grid">{shown.map(g=><GameCard key={g.id} game={g}/>)}</div>:<div className="empty-state"><h3>No matches, just yet.</h3><p>Try another title or category.</p><button className="text-link" onClick={()=>{setQ('');setCategory('All')}}>Clear filters</button></div>}</div>
}