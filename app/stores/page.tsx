import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { StoreFinder } from '@/components/store-finder';
export const metadata: Metadata = { title: 'Stores' };
export default function StoresPage() { return <><PageHero eyebrow="YOUR NEIGHBOURHOOD, YOUR WAY" title="Find your way to Ashritha." description="Explore the store directory. Search by name or area to browse the sample listings while verified store information is being prepared."/><section className="inner-section"><div className="container"><StoreFinder/><div className="contact-callout"><div><span className="eyebrow"><i/> NEED A HAND?</span><h2>Looking for store information?</h2><p>Get in touch for assistance. Verified store details and support channels will be published when provided.</p></div><Link href="/contact/" className="button button-green">Contact information <ArrowUpRight size={17}/></Link></div></div></section></>; }
