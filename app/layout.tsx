import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
export const metadata: Metadata = { title: { default: 'Ashritha Supermarket | Fresh everyday essentials, close to home', template: '%s | Ashritha Supermarket' }, description: 'Discover Ashritha Supermarket, part of Ashritha Group. Explore grocery departments, the in-store experience and sample store directory.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><main id="main-content">{children}</main><SiteFooter/></body></html>; }
