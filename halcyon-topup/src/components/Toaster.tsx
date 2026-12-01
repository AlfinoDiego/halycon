import { Check } from 'lucide-react'
import { useStore } from '../store/useStore'
export default function Toaster(){const toast=useStore(s=>s.toast);return toast?<div className="toast"><Check size={16}/>{toast}</div>:null}