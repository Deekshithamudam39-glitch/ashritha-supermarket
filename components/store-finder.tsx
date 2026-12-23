'use client';
import { useMemo, useState } from 'react';
import { Search, MapPin, Info } from 'lucide-react';
import { sampleStores } from '@/lib/data';
export function StoreFinder() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('all');
  const stores = useMemo(() => sampleStores.filter(store => `${store.name} ${store.area}`.toLowerCase().includes(query.trim().toLowerCase()) && (area === 'all' || store.area === area)), [query, area]);
  return <div className="store-finder"><div className="finder-controls"><label className="search-control"><span className="sr-only">Search stores by name or area</span><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by store name or area"/></label><label className="filter-control"><span className="sr-only">Filter by area</span><select value={area} onChange={e => setArea(e.target.value)}><option value="all">All sample areas</option><option value="Sample Area A">Sample Area A</option><option value="Sample Area B">Sample Area B</option></select></label></div>
  <div className="sample-notice"><Info size={17}/><span>These are fictional sample listings for layout demonstration only. They are not real store locations.</span></div>
  {stores.length ? <div className="store-grid">{stores.map(store => <article className="store-card" key={store.id}><div className="store-card-top"><span className="sample-tag">{store.label}</span><span className="store-pin"><MapPin size={18}/></span></div><h2>{store.name}</h2><p className="store-area">{store.area}</p><p>{store.description}</p><div className="store-details"><span>Address, hours and facilities</span><strong>Not supplied</strong></div></article>)}</div> : <div className="empty-state"><span className="empty-icon"><Search/></span><h2>No sample stores found</h2><p>Try another store name or choose a different area.</p><button type="button" className="reset-button" onClick={() => { setQuery(''); setArea('all'); }}>Clear search</button></div>}
  </div>;
}
