import React, { useMemo, useState } from 'react';
export type HubCategoryKey = 'UNIVERSITIES'|'SCHOLARSHIPS'|'JOBS'|'FOOTBALL_TRIALS'|'AIRLINES_FLIGHTS'|'SPONSORSHIPS'|'INTERNSHIPS'|'COMPETITIONS'|'MENTORSHIP'|'GRANTS_AWARDS'|'INVESTORS_FUNDING';
type FilterGroup = 'ALL'|'EDUCATION'|'CAREER'|'SPORTS'|'COMPETITIONS';
interface HubRow { key: HubCategoryKey; group: Exclude<FilterGroup,'ALL'>; title: string; subtitle: string; scope: string; schedule: string; imageUrl: string; badge?: string; comingSoon?: boolean; comingSoonReason?: string; isBooking?: boolean; }
const HUB_ROWS: HubRow[] = [
  { key:'UNIVERSITIES', group:'EDUCATION', title:'Universities', subtitle:'Get admission into top universities around the world.', scope:'Global', schedule:'Apply Anytime', imageUrl:'/opportunities/universities.jpg' },
  { key:'SCHOLARSHIPS', group:'EDUCATION', title:'Scholarships', subtitle:'Win fully or partially funded scholarships.', scope:'Global', schedule:'Deadline Varies', imageUrl:'/opportunities/scholarships.jpg' },
  { key:'JOBS', group:'CAREER', title:'Jobs', subtitle:'Find amazing jobs in companies and organizations.', scope:'Global', schedule:'Ongoing', imageUrl:'/opportunities/jobs.jpg' },
  { key:'FOOTBALL_TRIALS', group:'SPORTS', title:'Football Trials', subtitle:'Show your talent and join football clubs and academies.', scope:'Global', schedule:'Apply Soon', imageUrl:'/opportunities/football-trials.jpg' },
  { key:'AIRLINES_FLIGHTS', group:'CAREER', title:'Airlines & Flight Booking', subtitle:'Aviation careers & partner flight booking.', scope:'Global', schedule:'Book Anytime', imageUrl:'/opportunities/airlines.jpg', badge:'Partner / 1 Mo Free', isBooking:true },
  { key:'SPONSORSHIPS', group:'SPORTS', title:'Sponsorships', subtitle:'Get sponsored by companies and individuals.', scope:'Worldwide', schedule:'Apply Anytime', imageUrl:'/opportunities/sponsorships.jpg' },
  { key:'INTERNSHIPS', group:'CAREER', title:'Internships', subtitle:'Gain hands-on experience in top organizations.', scope:'Global', schedule:'Ongoing', imageUrl:'/opportunities/internships.jpg' },
  { key:'COMPETITIONS', group:'COMPETITIONS', title:'Competitions', subtitle:'Join talent competitions and showcase your skills.', scope:'Global', schedule:'Register Now', imageUrl:'/opportunities/competitions.jpg' },
  { key:'MENTORSHIP', group:'EDUCATION', title:'Training & Mentorship', subtitle:'Learn from experts and professional mentors.', scope:'Global', schedule:'Ongoing', imageUrl:'/opportunities/mentorship.jpg' },
  { key:'GRANTS_AWARDS', group:'COMPETITIONS', title:'Grants & Awards', subtitle:'Get grants and awards for your talent and projects.', scope:'Global', schedule:'Apply Soon', imageUrl:'/opportunities/grants.jpg' },
  { key:'INVESTORS_FUNDING', group:'CAREER', title:'Investors & Funding', subtitle:'Get investment to grow your ideas and projects.', scope:'Global', schedule:'Coming Soon', imageUrl:'/opportunities/funding.jpg', comingSoon:true, comingSoonReason:'Reason: We are working to ensure security and authenticity.' }
];
interface Props { onSelectCategory: (key: HubCategoryKey) => void; onStayTuned?: (key: HubCategoryKey) => void; }
export const OpportunitiesHub: React.FC<Props> = ({ onSelectCategory, onStayTuned }) => {
  const [group, setGroup] = useState<FilterGroup>('ALL');
  const visibleRows = useMemo(() => (group === 'ALL' ? HUB_ROWS : HUB_ROWS.filter((r) => r.group === group)), [group]);
  return (
    <section className='min-h-screen bg-[#070707] text-white pb-24'>
      <header className='px-4 pt-4 pb-3 border-b border-amber-500/20'>
        <div className='flex items-center justify-between'><span className='text-lg font-extrabold tracking-wide text-amber-400'>SHOW YOUR SKILL</span><span className='text-xs text-zinc-400'>Opportunities Hub</span></div>
        <h1 className='mt-2 text-2xl font-bold'>Opportunities</h1>
        <p className='text-xs text-zinc-400'>Discover real opportunities and turn your talent into success.</p>
        <div className='mt-3 flex gap-2 overflow-x-auto pb-1'>{(['ALL','EDUCATION','CAREER','SPORTS','COMPETITIONS'] as FilterGroup[]).map((pill) => (<button key={pill} type='button' onClick={() => setGroup(pill)} className={group===pill?'px-3.5 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap bg-amber-400 text-black border-amber-400':'px-3.5 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap bg-zinc-900 text-zinc-200 border-zinc-700'}>{pill==='ALL'?'All':pill[0]+pill.slice(1).toLowerCase()}</button>))}</div>
      </header>
      <div className='px-3 mt-3 space-y-2.5'>{visibleRows.map((row) => (<div key={row.key} className={row.isBooking?'relative rounded-xl border p-2.5 flex items-center gap-3 bg-zinc-950 border-amber-400':'relative rounded-xl border p-2.5 flex items-center gap-3 bg-zinc-950/90 border-zinc-800'}>{row.badge && <span className='absolute -top-2.5 left-3 bg-amber-400 text-black text-[10px] font-bold px-2 py-0.5 rounded'>{row.badge}</span>}<img src={row.imageUrl} alt={row.title} className='w-20 h-14 rounded-lg object-cover shrink-0 bg-zinc-900' onError={(e)=>{(e.currentTarget as HTMLImageElement).style.display='none';}} /><div className='min-w-0 flex-1'><div className='font-bold text-sm text-amber-300 truncate'>{row.title}</div>{row.comingSoon?<><div className='text-xs text-amber-400 font-semibold'>Coming Soon</div><div className='text-[11px] text-zinc-400 line-clamp-2'>{row.comingSoonReason}</div></>:<div className='text-xs text-zinc-300 line-clamp-2'>{row.subtitle}</div>}</div><div className='hidden sm:flex flex-col text-[11px] text-zinc-300 border-l border-zinc-800 pl-3 pr-2 shrink-0'><span>{row.scope}</span><span>{row.schedule}</span></div>{row.comingSoon?<button type='button' onClick={()=>onStayTuned?.(row.key)} className='shrink-0 px-3 py-2 rounded-lg bg-zinc-800 text-zinc-200 text-xs font-semibold border border-zinc-600'>Stay Tuned</button>:<button type='button' onClick={()=>onSelectCategory(row.key)} className='shrink-0 px-3.5 py-2 rounded-lg bg-amber-400 text-black text-xs font-bold'>Apply Now &gt;</button>}</div>))}</div>
    </section>
  );
};
