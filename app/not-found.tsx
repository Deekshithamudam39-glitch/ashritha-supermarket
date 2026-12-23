import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export default function NotFound() { return <section className="not-found"><div className="container"><span className="eyebrow"><i/> PAGE NOT FOUND</span><p className="error-number">404</p><h1>This page took a wrong turn.</h1><p>The page you are looking for may have moved, or it may not exist.</p><Link href="/" className="button button-green">Back to home <ArrowUpRight size={17}/></Link></div></section>; }
