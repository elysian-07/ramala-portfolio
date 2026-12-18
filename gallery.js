const hues=['#9d461e','#265e72','#635086','#25615b','#2a5898','#88324d','#556128']
// Reuse static artwork instead of constructing dozens of SVG nodes per card.
function engraving(i){
 return `<img class="etch" src="ornaments/mark-${i%7}.svg" alt="" decoding="async" loading="lazy">`
}
function proof(i){
 const [issuer,title,,,,,n]=awards[i]
 return `<span class="paper"><img width="386" height="298" style="display:block;width:100%;height:auto;pointer-events:none" draggable="false" alt="${issuer} · ${title} preview" src="certificates/course-${n}.png"></span>`
}
function plaque(i){
 if(awards[i][6]!=null)return proof(i)
 const [b,t,c]=awards[i]
 return `<span class="plate" style="--hue:${hues[i%7]}"><span class="filigree">✦</span>${engraving(i)}<small>${b}</small><strong>${t}</strong><span class="signature">Ramala Samanta</span><span class="caption">${c==='Simulation'?'Job simulation':'NPTEL certification'} · Portfolio summary</span></span>`
}
const listen=()=>`<button class="narrate">${icon('voice')}<span>Listen to RIA</span></button>`
function awardPage(){
 return `<div class="showroom"><div class="eyeline">Achievements</div><h1>Milestones <em>&amp; Recognition</em></h1><div class="totals">22 Coursera credentials · 5 NPTEL certifications · ${simulations.length} job simulations</div>
 <div class="stage" tabindex="0" role="region" aria-label="Featured achievements. Use left and right arrows.">${awards.map(([b,t],i)=>`<button class="frame" aria-label="${b} · ${t}" data-id="${i}"></button>`).join('')}</div>
 <div class="dial"><button aria-label="Previous achievement" data-step="-1">←</button><span class="counter"></span><button aria-label="Next achievement" data-step="1">→</button></div>
 <div class="insight"><button class="guide" aria-label="Open RIA voice assistant"><span class="ria-face" aria-hidden="true"></span></button><div class="lesson" aria-live="polite"></div>${listen()}<button class="expand">View details ↗</button></div></div>
 <div class="browse"><h2>Explore <em>all</em></h2><button id="compact">List view</button></div><div class="lookup"><input id="findAward" type="search" aria-label="Search credentials" placeholder="Search courses, roles or companies"><select id="provider" aria-label="Filter by platform"><option>All platforms</option><option>Coursera</option><option>NPTEL</option><option>Job simulations</option></select></div><div class="tabs" id="filters"></div><div id="items"></div>
 <p class="fine">Coursera previews come from my learning dashboard. NPTEL cards summarise certified course records. The five job simulations are listed separately from the 27 credentials.</p>`
}
function gallery(mode){
 let index=0,start=null,swiped=false
 const stage=$('.stage'),audio=new Audio(),frames=all('.frame'),count=frames.length
 const detach=bindRia(audio)
 const update=()=>{all('.narrate span').forEach(s=>s.textContent=audio.paused?'Listen to RIA':'Pause RIA')}
 const stop=()=>{audio.pause();audio.currentTime=0;update()}
 const quiet=()=>audio.pause()
 player.addEventListener('play',quiet)
 audio.onplay=audio.onpause=audio.onended=update
 const narrate=i=>{
 if(!panel.hidden)closePanel()
 if(!audio.paused){audio.pause();return}
 const file=`ria-voice-${12+i}.mp3?v=14`
 if(audio.getAttribute('src')!==file)audio.src=file
 audio.play().catch(e=>{if(e.name!=='AbortError')all('.narrate span').forEach(s=>s.textContent='Retry audio')})
 }
 function move(i){
 if(i!==index)stop()
 index=(i+count)%count
 frames.forEach((el,n)=>{
 const offset=(n-index+count)%count
 const d=Math.max(-2,Math.min(2,offset>count/2?offset-count:offset))
 if(Math.abs(d)<=1&&!el.firstChild)el.innerHTML=plaque(n)
 if(Math.abs(d)>1&&el.firstChild&&reduced.matches)el.replaceChildren()
 el.dataset.pos=d;el.inert=Math.abs(d)>1;el.tabIndex=d===0?0:-1

 })
 $('.counter').textContent=(index+1)+' / '+count
 const [b,t,c,s]=awards[index]
 $('.lesson').innerHTML=`<b>${t.startsWith(b)?t:b+" · "+t}</b><span>${s}</span>`
 }
 function open(i){
 move(i)
 const [b,t,c,s,d,key,n,code]=awards[index]
 const source=code?`<p>NPTEL · Course ID ${code}</p>`:n!=null?'<p>Coursera · Certificate preview</p>':''
 const course=code==='noc26-cs144'?cta('https://onlinecourses.nptel.ac.in/e-learning/preview/noc26_cs144','Course overview ↗'):''
 award.innerHTML=`<button id="dismiss" aria-label="Close details">✕</button>${plaque(index)}<div class="story"><div class="kicker">${b} · ${c}</div><h2 id="storyTitle">${t}</h2><b>${s}</b><p>${d}</p>${source}<div class="buttons"><span class="ria-face" aria-hidden="true"></span>${listen()}${cta('#/case/'+key,'Related project ↗')}${course}${cta('Ramala-Samanta.pdf','View résumé')}</div></div>`
 award.setAttribute('aria-labelledby','storyTitle');award.showModal()
 $('#dismiss').onclick=()=>award.close()
 $('#award .narrate').onclick=()=>narrate(index)
 if(!audio.paused)update()
 }
 award.onclose=stop
 frames.forEach((el,i)=>{
 el.ontransitionend=e=>{
   if(e.target===el&&e.propertyName==='opacity'&&el.inert)el.replaceChildren()
 }
 el.onclick=()=>{if(!swiped)i===index?open(i):move(i)}
 el.onpointermove=e=>{if(!el.querySelector('.plate'))return;const r=el.getBoundingClientRect();el.style.setProperty('--shine',100*(e.clientX-r.left)/r.width+'%')}
 })

 all('[data-step]').forEach(b=>b.onclick=()=>move(index+Number(b.dataset.step)))
 stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(index+(e.key==='ArrowLeft'?-1:1));stage.focus({preventScroll:true})}}
 stage.onpointerdown=e=>{start=e.clientX;swiped=false;e.target.setPointerCapture(e.pointerId)}
 stage.onpointerup=e=>{if(start!==null&&Math.abs(start-e.clientX)>38){swiped=true;move(index+(start>e.clientX?1:-1));setTimeout(()=>swiped=false,300)}start=null}
 stage.onpointercancel=()=>start=null
 $('.expand').onclick=()=>open(index)
 $('.narrate').onclick=()=>narrate(index)
 const items=$('#items')
 let v='All'
 const search=$('#findAward'),provider=$('#provider')
 if(mode==='forage')provider.selectedIndex=3
 function draw(){
 const query=search.value.trim().toLowerCase()
 const matches=(row,i)=>(v==='All'||v===row[2])&&(!provider.selectedIndex||provider.selectedIndex===(row[6]!=null?1:row[7]?2:3))&&row.slice(0,4).join(' ').toLowerCase().includes(query)

 items.innerHTML=awards.map(([b,t,c,s],i)=>matches(awards[i],i)?`<button class="tile" data-item="${i}" style="--hue:${hues[i%7]};--delay:${Math.min(i,5)*.04}s">${engraving(i)}<small>${b} · ${c}</small><strong>${t}</strong><span>${s}</span><i>↗</i></button>`:'').join('')
 if(!items.children.length)items.innerHTML='<p>No matching results. Try another course or filter.</p>'
 all('[data-item]').forEach(b=>b.onclick=()=>open(+b.dataset.item))
 }
 search.oninput=provider.onchange=draw
 filters(['All',...new Set(awards.map(a=>a[2]))],value=>{v=value;draw()})
 $('#compact').onclick=()=>{$('#compact').textContent=items.classList.toggle('list')?'Grid view':'List view'}
 $('.guide').onclick=()=>show(0);move(mode==='forage'?awards.indexOf(simulations[0]):0)
 // Return the disposer to the router, which owns the active page lifecycle.
 return ()=>{
   detach()
   player.removeEventListener('play',quiet)
   audio.onpause=audio.onplay=audio.onended=null
   audio.pause()
   if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load()}
   award.onclose=null
   award.replaceChildren()
 }
}
