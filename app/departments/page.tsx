import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { DepartmentCard } from '@/components/department-card';
import { departments } from '@/lib/data';
export const metadata: Metadata = { title: 'Departments' };
export default function DepartmentsPage() { return <><PageHero eyebrow="THE EVERYDAY, GATHERED" title="A little something for every table." description="Take a look around our six core grocery departments — a simple editorial introduction to the familiar essentials of everyday kitchens."/><section className="inner-section"><div className="container"><div className="department-grid department-grid-large">{departments.map(item=><DepartmentCard key={item.number} item={item}/>)}</div><div className="page-cta"><div><span className="eyebrow"><i/> COME BY AND EXPLORE</span><h2>See the departments in person.</h2></div><Link href="/stores/" className="button button-green">Find a store <ArrowUpRight size={17}/></Link></div><p className="content-note">Department descriptions are illustrative brand copy and subject to client approval. No product catalogue, pricing or availability information is provided on this website.</p></div></section></>; }
