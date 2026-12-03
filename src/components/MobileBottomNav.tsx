'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Layers, Wallet, Building2 } from 'lucide-react';
export default function MobileBottomNav() {
 const pathname=usePathname();
 return <nav className="mobile-nav" aria-label="Mobile navigation">
 {[{label:'Home',href:'/',icon:Home},{label:'Services',href:'/services',icon:Layers},{label:'Packages',href:'/packages',icon:Wallet},{label:'Projects',href:'/projects',icon:Building2}].map(({label,href,icon:Icon})=><Link key={href} href={href} aria-current={pathname===href?'page':undefined}><Icon size={20} strokeWidth={1.6}/><span>{label}</span></Link>)}
 </nav>;
}
