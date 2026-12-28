import Link from "next/link";
export function PulseMark() {
  const pixels = [[0,2],[0,3],[1,3],[1,4],[2,4],[2,5],[3,5],[3,6],[4,4],[4,5],[5,3],[5,4],[6,2],[6,3],[7,1],[7,2],[8,0],[8,1],[9,0]];
  return <svg width="32" height="24" viewBox="0 0 40 28" fill="none" aria-hidden="true">
    {pixels.map(([x,y],i)=><rect key={`${x}-${y}`} x={x*4} y={y*4} width="3.3" height="3.3" rx=".7" fill={i%3===0?"#46e66a":"#39d353"}/>)}
  </svg>;
}
export function Brand() {
  return <Link className="brand" href="/"><span className="mark"><PulseMark/></span><span>GitPulse</span></Link>;
}
export function Nav() {
  return <header className="nav"><Brand/><GlobalSearch compact/></header>;
}
import { GlobalSearch } from "@/components/search/global-search";
