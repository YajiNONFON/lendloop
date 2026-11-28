'use client';
import {useQuery} from 'convex/react';
import {PackageOpen} from 'lucide-react';
import {api} from '@convex/_generated/api';
import ToolImage from './tool-image';
import {Reveal} from './motion';
import {EmptyState,Skeleton} from './ui';
import {Reveal as R} from './motion';
import {btnClass} from '@/lib/styles';
import Cta from './cta';
export default function PublicTools(){const tools=useQuery(api.tools.queries.listPublic);
if(tools===undefined)return <div role="status" aria-label="Loading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[0,1,2,3].map(i=><Skeleton key={i} className="h-56"/>)}</div>;
if(!tools.length)return <EmptyState icon={PackageOpen} title="No tools shared yet" text="Be the first neighbour to list a tool and get the loop started." action={<Cta className={btnClass('solid','lg')}/>}/>;
// With one or two tools, wide cards fill the row instead of leaving a lonely small card in the middle.
if(tools.length<=2)return <ul className={`grid gap-5 ${tools.length===2?'md:grid-cols-2':''}`}>{tools.map((t,i)=><li key={t._id}><R inView i={i} className="h-full"><div className="grid h-full gap-4 overflow-hidden rounded-3xl border border-emerald-900/5 bg-white p-3 shadow-[0_10px_28px_rgba(15,60,40,.05)] sm:grid-cols-[5fr_6fr] sm:items-center sm:gap-6"><ToolImage tool={t}/>
<div className="px-2 pb-3 sm:p-4"><p className="text-2xl font-semibold">{t.name}</p><p className="mt-1 text-[15px] text-slate-600">{t.category}</p><p className="mt-3 text-[15px] text-slate-600">Available to borrow right now. Sign in to send a request.</p><div className="mt-5"><Cta className={btnClass('solid')} label="Sign in to request"/></div></div></div></R></li>)}</ul>;
return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{tools.map((t,i)=><li key={t._id}><Reveal inView i={i}>
<div className="overflow-hidden rounded-3xl border border-emerald-900/5 bg-white p-3 shadow-[0_10px_28px_rgba(15,60,40,.05)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,60,40,.10)]"><ToolImage tool={t}/>
<div className="px-2 pb-2 pt-4"><p className="text-lg font-semibold">{t.name}</p><p className="text-sm text-slate-600">{t.category}</p></div></div></Reveal></li>)}</ul>;}
