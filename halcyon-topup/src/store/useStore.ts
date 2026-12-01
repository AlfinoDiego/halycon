import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Game } from '../data/games'
import { makeId } from '../lib/format'

type Order = {id:string;game:string;packageName:string;price:number;status:string;createdAt:string;playerId:string}
type State = {
 balance:number; favorites:string[]; orders:Order[]; notifications:{id:string;title:string;body:string;read:boolean}[];
 user:{name:string;email:string}|null; toast:string|null;
 toggleFavorite:(id:string)=>void; addOrder:(game:Game,pack:{label:string;price:number},playerId:string)=>Order;
 setToast:(message:string|null)=>void; signIn:(name:string,email:string)=>void; signOut:()=>void;
 addFunds:(amount:number)=>void; markRead:(id:string)=>void;
}
export const useStore = create<State>()(persist((set,get)=>({
 balance:25, favorites:[], orders:[], user:null, toast:null,
 notifications:[{id:'welcome',title:'Welcome to HALCYON',body:'Your next good session starts here.',read:false},{id:'demo',title:'A note about checkout',body:'All purchases in this preview are simulated.',read:false}],
 toggleFavorite:(id)=>set(s=>({favorites:s.favorites.includes(id)?s.favorites.filter(x=>x!==id):[...s.favorites,id]})),
 addOrder:(game,pack,playerId)=>{
   const order={id:makeId(),game:game.name,packageName:pack.label,price:pack.price,status:'Completed',createdAt:new Date().toISOString(),playerId}
   set(s=>({orders:[order,...s.orders],balance:Math.max(0,s.balance-pack.price),notifications:[{id:makeId(),title:'Demo order completed',body:`${pack.label} for ${game.name} was added to your order history.`,read:false},...s.notifications]}))
   return order
 },
 setToast:(message)=>{set({toast:message}); if(message) window.setTimeout(()=>set({toast:null}),2800)},
 signIn:(name,email)=>set({user:{name,email}}),signOut:()=>set({user:null}),
 addFunds:(amount)=>set(s=>({balance:s.balance+amount,notifications:[{id:makeId(),title:'Demo wallet updated',body:`${amount.toFixed(2)} demo credits added.`,read:false},...s.notifications]})),
 markRead:(id)=>set(s=>({notifications:s.notifications.map(n=>n.id===id?{...n,read:true}:n)}))
}),{name:'halcyon-demo-v1'}))