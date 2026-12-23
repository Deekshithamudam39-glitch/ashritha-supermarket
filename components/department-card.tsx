import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export function DepartmentCard({ item }: { item: { name: string; description: string; image: string; number: string } }) { return <Link href="/departments/" className="department-card"><div className="image-frame"><img src={item.image} alt={`${item.name} department`} loading="lazy"/><span className="card-number">{item.number}</span><span className="round-arrow"><ArrowUpRight size={18}/></span></div><div className="department-copy"><h3>{item.name}</h3><p>{item.description}</p></div></Link>; }
