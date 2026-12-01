import { ArrowUpRight, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Game } from '../data/games'
import { money } from '../lib/format'
import { useStore } from '../store/useStore'
export default function GameCard({game}: {game:Game}) {
 const favorite=useStore(s=>s.favorites.includes(game.id)),toggle=useStore(s=>s.toggleFavorite)
 return <article className="game-card">
  <Link to={`/game/${game.id}`} className="game-art"><img src={game.image} alt="" loading="lazy"/><span className="art-shade"/>{game.tag&&<span className="art-tag">{game.tag}</span>}<span className="art-arrow"><ArrowUpRight size={17}/></span></Link>
  <div className="game-meta"><div><span className="eyebrow">{game.category} · {game.platform}</span><Link to={`/game/${game.id}`} className="game-name">{game.name}</Link><span className="muted small">From {money(game.price)}</span></div><button aria-label="Toggle favorite" className={`icon-button ${favorite?'is-favorite':''}`} onClick={()=>toggle(game.id)}><Heart size={17} fill={favorite?'currentColor':'none'}/></button></div>
 </article>
}