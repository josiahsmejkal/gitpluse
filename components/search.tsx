"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function Search() {
  const router = useRouter();
  const [name,setName] = useState("");
  const [error,setError] = useState("");
  return <><form className="search" onSubmit={e=>{e.preventDefault();const value=name.trim().replace(/^@/,"");if(!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(value)){setError("Enter a valid GitHub username.");return;}router.push("/"+encodeURIComponent(value));}}>
    <input aria-label="GitHub username" placeholder="GitHub username" value={name} onChange={e=>{setName(e.target.value);setError("");}} required/>
    <button className="primary" type="submit">Generate badge →</button>
  </form><p className={error?"hint error":"hint"} role="status">{error || "Public profiles only · No account required"}</p></>;
}
