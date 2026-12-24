function topics(pool){
 if(!skills[0].attempts)return [0,...pool.filter(n=>n!==0)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"BEHAVIORAL   /   90 SEC"}</small><h1>${lang==='cn'&&run()?.deck[run().idx]%6===0?"说一次你纠正错误的经历。":t('subtitle')}</h1></div>${button(t('library')+' ↗','special','dark')}</div>`}
function custom(){return '<div class="clock">'+button('▶ 01:30','timer')+'</div>'}
function widget(){
 return '<div class="star">'+['S','T','A','R'].map((x,j)=>'<div><b>'+x+'</b> '+t('s'+(j+1))+'</div>').join('')+'</div>'
}
function after(){return ''}
function activate(){
 clearInterval(ticker)
 const el=$('[data-do="timer"]')
 if(!el)return
 if(run().feedback!==null){el.hidden=true;return}
 el.onclick=()=>{
  clearInterval(ticker)
  const end=Date.now()+90000
  const tick=()=>{if(!el.isConnected){clearInterval(ticker);return}const n=Math.max(0,Math.ceil((end-Date.now())/1000));el.textContent='↻ 0'+Math.floor(n/60)+':'+('0'+n%60).slice(-2);if(!n)clearInterval(ticker)}
  tick();ticker=setInterval(tick,250)
 }
}
let ticker
