function simulationList(){
 return `<ul class="forage-list">${simulations.map(([company,role,,date])=>`<li><span><b>${company}</b> · ${role}</span><time>${date.split(' · ')[1]}</time></li>`).join('')}</ul>`
}
$('#forageList').innerHTML=simulationList()
const inner=$('#inner'),landing=$('#landing'),award=$('#award')
const titleHome=document.title
let cleanup=()=>{},routePose='wave',poseLock=false
const byId=id=>cases.find(c=>c.id===id)
const cta=(href,label,primary=false)=>`<a class="${primary?'solid':''}" href="${href}">${label}</a>`
const explain=i=>`<button data-talk="${i}">${icon('voice')} Listen to RIA</button>`
const still=(pose,alt='')=>`<img class="mini" src="ramala-${pose}.webp" alt="${alt}">`

function study(id){
 const c=byId(id),i=cases.indexOf(c),isSite=i===3
 return `<div class="kicker">Case study · ${c.kind}</div><h1>${c.title}</h1>
 <div class="leadgrid"><div><h2>${c.tag}</h2><p>${c.problem}</p><b>${c.stack}</b>
 <div class="buttons">${cta(isSite?'#/recruiter':'#/lab/'+id,isSite?'Try recruiter mode':'Open experiment',true)}${isSite?'<button data-tour>Voice tour</button>':explain(i+3)}</div></div>
 ${isSite?'<img class="film" src="studio.webp" alt="Illustrated studio homepage">':`<figure><video class="film" aria-label="${c.title} illustrated walkthrough" controls playsinline preload="metadata" src="demos/${id}.mp4#t=0.1"></video><figcaption>Illustrated walkthrough · 10 seconds</figcaption></figure>`}</div>
 <h3>System flow</h3><ol class="flow">${c.flow.map(t=>`<li>${t}</li>`).join('')}</ol>
 <div class="reading"><h2>Implementation</h2><p>${c.solution}</p><h3>Design decision</h3><p>${c.choice}</p><h3>Evaluation</h3><p>${c.test}</p><h3>Limitations</h3><p>${c.limit}</p><h3>Next iteration</h3><p>${c.next}</p>
 <div class="buttons">${cta(id==='test'?seleniumURL:github,id==='test'?'Selenium source':'GitHub profile')}${cta('#/journal/'+posts.find(a=>a[4]===id)[0],'Read related article')}${cta('#/case/'+cases[(i+1)%4].id,'Next project',true)}</div></div>`
}
function filters(list,fn){
 const bar=$('#filters')
 bar.innerHTML=list.map((t,i)=>`<button aria-pressed="${i===0}">${t}</button>`).join('')
 for(const button of bar.children)button.onclick=()=>{for(const el of bar.children)el.setAttribute('aria-pressed',String(el===button));fn(button.textContent)}
 fn(list[0])
}
function journal(post){
 if(post){
 const [slug,category,title,sub,key,opening,...body]=post
 return `<div class="progress"></div><div class="reading"><a class="kicker" href="#/journal">All entries / ${category}</a>
 <h1>${title}</h1><p class="dek">${sub}</p><div class="author">${still('studio')} Ramala Samanta · 1 min read</div><p>${opening}</p>
 ${body.map((t,i)=>i%2?'<p>'+t+'</p>':'<h3>'+t+'</h3>').join('')}
 <div class="buttons">${cta('#/case/'+key,'Related case study') }${cta('#/journal/'+posts[(posts.indexOf(post)+1)%posts.length][0],'Next article',true)}</div></div>`
 }
 return `<div class="kicker">Engineering notes · Ramala Samanta</div><h1>Technical <em>journal</em></h1><div class="tabs" id="filters"></div><div id="items"></div>`
}
function journalList(){
 filters(['All',...new Set(posts.map(a=>a[1]))],v=>{
 $('#items').innerHTML=posts.filter(p=>v==='All'||p[1]===v).map(([slug,category,title,sub,key])=>`<a class="entry" href="#/journal/${slug}"><span class="thumb ${key}"></span><div><span class="kicker">${category} · 1 min</span><h3>${title}</h3><p>${sub}</p></div><span>Read</span></a>`).join('')
 })
}
const roles={
 'Software developer':['Python · Java · SQL · OOP','I build Python tools for computer interaction and automated testing.',[0,2,1,3]],
 'AI developer':['OpenCV · MediaPipe · NumPy','My computer vision projects turn face and hand landmarks into pointer actions.',[0,1,3,2]],
 'Automation engineer':['Selenium · PyTest · Unittest · CSV','I use page objects and data-driven tests to check sign-in and product search workflows.',[2,0,1,3]],
 'Frontend developer':['JavaScript · HTML · CSS · React','I build browser interactions with responsive layouts, canvas and local audio.',[3,1,0,2]],
 'Graduate trainee':['Python · Java · MySQL · Cloud fundamentals','My training spans programming, cloud computing, data analysis and security.',[1,2,0,3]]}
function recruit(){
 return `<div class="kicker">Recruiter mode · Class of 2027</div><div class="recruit-head"><div><h1>Ramala Samanta</h1><p>B.Tech CSE · Institute of Engineering &amp; Management, Kolkata<br>7.79 / 10 through semester 6 · Open to relocation across India</p></div>${still('studio','Ramala’s avatar')}</div>
 <div class="buttons">${cta('Ramala-Samanta.pdf','Download résumé',true).replace('href=','download href=')}${cta('mailto:ramalasamanta6@gmail.com','Email Ramala')}${cta(github,'GitHub')}${cta('https://www.linkedin.com/in/ramala-samanta/','LinkedIn')}<button id="printer">Print profile</button>${explain(1)}</div>
 <div class="tabs" id="filters"></div><div id="focused" aria-live="polite"></div>
 <div class="resumefoot"><div><h3>Academic record</h3><p>IEM Kolkata · 2023–2027<br>Contai C.B.G School<br>Higher Secondary 95.6% · Secondary 93.4%</p></div><div><h3>Job simulations</h3>${simulationList()}${cta('#/gallery/forage','Explore simulations')}<h3>Certifications</h3><p>Meta Data Analyst Professional Certificate · 21 Coursera course and project certificates · 5 NPTEL certifications</p>${cta('#/gallery','Browse credentials')}</div></div>
 <p>ramalasamanta6@gmail.com · github.com/elysian-07</p>`
}
function roleSwitch(){
 $('#printer').onclick=()=>window.print()
 filters(Object.keys(roles),role=>{
 const [skills,desc,order]=roles[role]
 $('#focused').innerHTML=`<h2>${role}</h2><b>${skills}</b><p>${desc}</p>`+order.map(i=>`<a class="shortcase" href="#/case/${cases[i].id}"><strong>${cases[i].title}</strong><span>${i===3?'Interactive AI lab, avatar, journal and guided narration.':projects[i][2]}</span><b>Case study</b></a>`).join('')
 })
}
all('.card').forEach((el,i)=>el.insertAdjacentHTML('beforeend',`<div class="caseActions"><a href="#/case/${cases[i].id}">Case study</a><a href="#/lab/${cases[i].id}">Try demo</a></div>`))
function contextPose(pose){
 if(poseLock||reduced.matches||!requested)return
 const btn=poseChoices.find(b=>b.dataset.pose===pose)
 if(btn&&btn.getAttribute('aria-pressed')!=='true')btn.click()
}
poseChoices.forEach(b=>b.addEventListener('click',e=>{if(e.isTrusted)poseLock=true}))
avatar.addEventListener('timeupdate',()=>{if(avatar.currentTime>5.85&&!panel.classList.contains('speaking')&&visible)contextPose('studio')})
new IntersectionObserver(es=>{if(es[0].isIntersecting)contextPose(panel.classList.contains('speaking')?'nod':'wave')},{threshold:.3}).observe(avatar)
function guidePose(){
 const speaking=panel.classList.contains('speaking')
 if(visible)contextPose(speaking?'nod':'studio')

}
new MutationObserver(guidePose).observe(panel,{attributes:true,attributeFilter:['class','hidden']})
function render(){
 const leave=cleanup
 cleanup=()=>{}
 if(typeof leave==='function')leave()
 menu(false);award.close()
 if(!panel.hidden){cancel();panel.hidden=true;tour=false}
 const [page,param]=location.hash.slice(2).split('/')
 const deep=location.hash.startsWith('#/')&&['case','lab','journal','recruiter','gallery'].includes(page)
 landing.hidden=deep;inner.hidden=!deep;document.body.dataset.view=deep?page:'home'
 inner.replaceChildren()
 if(!deep){
 document.title=titleHome
 const dest=document.getElementById(location.hash.slice(1)||'home')||$('#home')
 dest.scrollIntoView({behavior:'instant'})
 active();return
 }
 let markup,init=()=>{}
 if(page==='case')markup=study(byId(param)?.id||'eye')
 if(page==='lab'){const key=['eye','hand','test'].includes(param)?param:'eye';markup=labPage(key);init=()=>{cleanup=key==='test'?storeTests():tracking(key)}}
 if(page==='gallery'){markup=awardPage();init=()=>{cleanup=gallery(param)}}
 if(page==='journal'){
 const post=posts.find(a=>a[0]===param);markup=journal(post)
 init=post?()=>{const progress=()=>$('.progress').style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%';addEventListener('scroll',progress);cleanup=()=>removeEventListener('scroll',progress)}:journalList
 }
 if(page==='recruiter'){markup=recruit();init=roleSwitch}
 inner.innerHTML=`<div class="shell"><a href="#home" class="homeLink">Ramala Samanta / Portfolio</a>${markup}<footer>${cta('#projects','Projects')}${cta('#/lab/eye','AI Lab')}${cta('#skills','Skills')}${cta('#journey','Journey')}${cta('#contact','Contact')}</footer></div>`
 document.title=$('#inner h1').textContent+' · Ramala Samanta'
 init();inner.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})
 active();all('nav a').forEach(a=>a.classList.toggle('active',a.hash.startsWith('#/'+page)||page==='case'&&a.hash==='#projects'))
}
addEventListener('hashchange',render)
render()

