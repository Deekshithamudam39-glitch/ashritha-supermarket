'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation } from '@/lib/data';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile navigation whenever the visitor changes routes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand" aria-label="Ashritha Supermarket home"><span className="brand-mark">a<span>.</span></span><span className="brand-name">ashritha<small>SUPERMARKET</small></span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <Link className="nav-cta" href="/stores/">Find a store <ArrowUpRight size={16}/></Link>
    <button className="mobile-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="mobile-store-link" href="/stores/" onClick={() => setOpen(false)}>Find a store <ArrowUpRight size={16}/></Link></nav>}</header>;
}
