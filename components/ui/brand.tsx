import Link from "next/link";
import { pulseMarkPixels } from "@/lib/pulse-mark";
import { GlobalSearch } from "@/components/search/global-search";
export function PulseMark() {
  return <svg width="32" height="24" viewBox="0 0 40 28" fill="none" aria-hidden="true">
    {pulseMarkPixels.map(([x,y],i)=><rect key={`${x}-${y}`} x={x*4} y={y*4} width="3.3" height="3.3" rx=".7" fill={i%3===0?"#46e66a":"#39d353"}/>)}
  </svg>;
}
export function Brand() {
  return <Link className="brand" href="/"><span className="mark"><PulseMark/></span><span>GitPulse</span></Link>;
}
export function Nav() {
  return <header className="nav"><Brand/><GlobalSearch compact/></header>;
}
