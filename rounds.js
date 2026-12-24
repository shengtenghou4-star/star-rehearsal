const PRODUCT='star-rehearsal';
const tracks=[PRODUCT];
const icons=['M6 9h32v22H23l-9 7v-7H6z M13 16h18 M13 23h11'];
function glyph(i){return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" d="'+icons[i]+'"/></svg>'}
const E=v=>String(v).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const examples=[
['s5','I spotted duplicate orders in a weekly report. I traced the issue to retries, deduplicated by order ID and reran the checks. We removed 28 duplicates. Now I test retries before each release.',['t2','t3','t4']],
['s6','We disagreed on a checkout screen. I asked each designer to name a risk, then tested two layouts with six guests. Five finished faster with the shorter page. We chose it together.',['t8','t2','t3']],
['s7','Two teams needed a fix by Friday. I ranked the issues by blocked users. I fixed login first, restored access for 19 people and scheduled the cosmetic change for Monday.',['t9','t2','t6']],
['s8','A teammate was stuck preparing reports. I asked which step took longest. We wrote a checklist together and reduced setup time from 30 minutes to 12.',['t8','t2','t3']],
['s5','My estimate missed a review step. I told the team that day, moved the review forward and sent a revised plan. The next two reviews finished on time. I now name a reviewer at kickoff.',['t1','t2','t4']],
['s7','With one afternoon left I could test either a layout or a payment fix. I tested payment first because customers were blocked. I booked a second session for the layout.',['t1','t9','t6']]];
function rng(v){return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dims=[6,6,6,6,6,12,6,10,6,6];
function generate(i,seed){
 const v=seed%dims[i],r=rng(Math.imul(seed+13,317701)),n=(b=6)=>Math.floor(r()*b)+1;
 const num=(prompt,ans,eq,extra='')=>({kind:'number',prompt,ans,eq,extra});
 if(i===4){const [q,sample,rules]=examples[v];return {kind:'write',prompt:t(q),sample,rules}}

}
function makeSet(i){const pool=shuffle(Array.from({length:dims[i]},(_,j)=>j));return topics(pool).slice(0,5).map(v=>Math.floor(Math.random()*1000000)*dims[i]+v)}
function asNumber(s){
 s=s.trim().normalize('NFKC').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫,]/g,'.').replace('−','-').replace('٪','%')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/\d+\.?\d*|%)?$/.test(s))return NaN;
 if(s.endsWith('%'))return +s.slice(0,-1)/100
 const [a,b=1]=s.split('/');return a/b
}
