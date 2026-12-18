const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths={moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',menu:'M3 6h18M3 12h18M3 18h18',voice:'M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',linkedin:'M3 3h18v18H3zM7 11v6m0-10v.4M11 17v-6m0 3a3 3 0 0 1 6 0v3',mail:'M2 5h20v14H2zM2 6l10 8L22 6',github:'M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.4-1.6-1-2 4-.5 7-2 7-7 0-1.6-.5-3-1.6-4 .3-1 .3-2.2-.1-3.2-2 0-3.7 1-4.3 1.5a13 13 0 0 0-6 0C8 2.5 6 1.8 4.7 1.8 4.2 3 4.2 4 4.6 5A5.8 5.8 0 0 0 3 9c0 5 3 6.5 7 7-.8.5-1 1-1 2',play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3',eye:'M1 12Q12-6 23 12 12 30 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',hand:'M8 12V4a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v9a7 7 0 0 1-12 5l-6-8q0-3 3-2l3 3z',test:'M2 4h20v16H2zM2 8h20M8 14l3 3 5-6'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
all('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
const projects=[
['Eye-Controlled Mouse','eye','Move a cursor with your eyes and click with intentional blinks or winks.','Python · OpenCV · MediaPipe · PyAutoGUI','A standard webcam captures the face. MediaPipe tracks 478 landmarks, including the irises. The program calibrates for each person, smooths cursor movement and filters natural blinks. It holds the pointer steady during left, right and double clicks. Keyboard shortcuts pause or recalibrate tracking.'],
['AirMouse AI','hand','Move the pointer and click using hand gestures in front of a webcam.','Python · MediaPipe · OpenCV','OpenCV reads the live video. MediaPipe identifies hand landmarks, and the gesture logic translates their positions into cursor movements and clicks. The object-oriented Python implementation separates gesture processing from mouse control. No wearable sensors are needed.'],
['Selenium Framework','test','Run 18 automated tests for sign-in and product searches on an e-commerce site.','Python · Selenium · PyTest · Unittest','The Page Object Model keeps page controls separate from test logic. CSV files supply test inputs for both test runners. When a test fails, a screenshot, structured logs and an HTML report help trace the problem without repeating the run.']]
$('#cards').innerHTML=projects.map(([name,k,brief,tech,detail],i)=>'<div class="card glass" id="'+k+'"><div class="cover">'+icon(k)+'</div><h3>'+name+'</h3><p>'+brief+'</p><small>'+tech+'</small><details><summary>How it works</summary><p>'+detail+'</p></details><button data-talk="'+(i+3)+'">'+icon('voice')+'Explain project</button></div>').join('')
const groups=[['Programming','Python, Java, SQL, JavaScript, TypeScript'],['Web development','React, HTML, CSS, Tailwind CSS, Chart.js'],['Vision & data','OpenCV, MediaPipe, NumPy, Pandas, Matplotlib'],['Testing','Selenium, PyTest, Unittest, Page Object Model'],['Database & cloud','MySQL, Google Cloud fundamentals'],['Developer tools','Git, GitHub, VS Code, Jupyter Notebook']]
$('#tools').innerHTML=groups.map(([n,t])=>'<div class="tool glass"><strong>'+n+'</strong><br>'+t+'</div>').join('')
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
function active(){if($("#landing").hidden){$("#launcher").hidden=!$("#ria").hidden;return}document.body.classList.toggle('scrolling',scrollY>40);$('#launcher').hidden=!$('#ria').hidden||scrollY<$('#home').offsetHeight*.65;let current=all('main section').filter(e=>e.getBoundingClientRect().top<innerHeight*.4).pop();if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)current=$('#contact');all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id))}
addEventListener('scroll',active);active()
const topics=[
["Welcome", "home", "Hi, I’m Ria. I can show you around Ramala’s portfolio. Would you like to hear about her projects, or take the full tour?"],
["About", "about", "Meet Ramala Samanta. She’s a final-year computer science and engineering student at the Institute of Engineering and Management in Kolkata. She graduates in 2027. Ramala builds hands-free interfaces and tests software. One project began with a simple question. How do you tell a natural blink from a click? Her solution combines personal calibration with blink filtering. She’s looking for software development and automation roles, and she’s open to relocating across India."],
["Projects", "projects", "Ramala has built two ways to control a mouse with a webcam, and a framework for testing web applications. Let’s start with the eye-controlled mouse."],
["Eye Mouse", "eye", "Imagine moving a cursor with your eyes. With Ramala’s Eye-Controlled Mouse, a deliberate blink or wink becomes a click. MediaPipe tracks 478 facial landmarks, including the irises. After calibration, the software smooths out small movements and filters out natural blinks. It holds the pointer steady for left, right and double clicks. You can pause or recalibrate with a keyboard shortcut. Ramala built it with Python, OpenCV, MediaPipe and PyAutoGUI."],
["AirMouse", "hand", "AirMouse AI lets you move the pointer and click with hand gestures. All you need is a webcam. OpenCV reads the video, and MediaPipe tracks key points on your hand. Ramala’s Python code interprets the gestures separately from the code that controls the mouse. That makes it easier to change how a gesture works."],
["Selenium", "test", "Ramala’s Selenium framework runs 18 automated tests for sign-in and product searches on an e-commerce site. It uses the Page Object Model to keep page controls separate from test logic. Both PyTest and Unittest read their inputs from CSV files. If a test fails, a screenshot, structured logs and an HTML report help trace the problem."],
["Skills", "skills", "Ramala works with Python, Java, SQL, JavaScript and TypeScript. For web development, she uses React, HTML, CSS, Tailwind and Chart.js. Her computer vision and data tools include OpenCV, MediaPipe, NumPy, Pandas and Matplotlib. She tests with Selenium, PyTest and Unittest. She also works with MySQL, Git, GitHub, VS Code and Jupyter Notebook, and has studied Google Cloud fundamentals."],
["Education", "journey", "Ramala is pursuing her B Tech at I E M Kolkata, from 2023 to 2027. Through semester six, her CGPA was 7.79 out of 10. She attended Contai C B G School, where she scored 95.6 percent in higher secondary and 93.4 percent in secondary."],
["Experience", "journey", "Ramala completed five virtual job simulations on Forage in 2026. She explored data analytics with Deloitte, cybersecurity with Tata, and technology risk with EY. In December, she completed two more simulations, in cyber security consulting with PwC and data science with BCG X."],
["Training", "journey", "Ramala earned the Meta Data Analyst Professional Certificate. She also completed courses in test automation, machine learning and security. Her five NPTEL certifications include natural language processing, advanced computer networks and cloud computing."],
["Contact", "contact", "Thanks for joining me. You can reach Ramala by email or connect with her on LinkedIn. You’ll find those links, her GitHub profile and a downloadable résumé in the contact section."]]
const fallbackText="I can help with Ramala’s projects, skills or education. Try asking me, “How does the eye mouse work?”"
const panel=$('#ria'),answer=$('#answer'),statusBox=$('#status'),pause=$('#pause'),Rec=window.SpeechRecognition||window.webkitSpeechRecognition
$('#topics').innerHTML=topics.slice(1).map(([n],i)=>'<button data-talk="'+(i+1)+'">'+n+'</button>').join('')
let ticket=0,current=0,tour=false,paused=false,rec,timer
const player=new Audio()
function cancel(){ticket++;player.pause();player.onended=null;clearTimeout(timer);if(rec){rec.onend=rec.onerror=rec.onresult=null;rec.abort();rec=null}paused=false;panel.classList.remove('speaking');pause.textContent='Replay';statusBox.textContent=''}
function openPanel(){panel.hidden=false;$('#launcher').hidden=true}
function closePanel(){all('.card').forEach(e=>e.classList.remove('current'));cancel();panel.hidden=true;active();($('#launcher').hidden?$('.tour'):$('#launcher')).focus({preventScroll:true})}
function done(){panel.classList.remove("speaking");player.currentTime=0;panel.classList.remove('speaking');pause.textContent='Replay';statusBox.textContent='';if(tour&&current<10)timer=setTimeout(()=>show(current+1,true),600);else tour=false}
// Every topic uses the same bundled neural female voice, independent of OS defaults.
function speak(id,resume=false){
 if(id!==ticket)return
 const file='ria-voice-'+(answer.textContent===topics[current][2]?current:11)+'.mp3?v=14'
 if(player.getAttribute('src')!==file)player.src=file
 if(!resume)player.currentTime=0
 player.onended=()=>{if(ticket===id)done()}
 player.play().then(()=>{
  if(ticket!==id)return
  panel.classList.add('speaking')
  statusBox.textContent='Playing audio guide'
 }).catch(()=>{
  if(ticket!==id)return
  statusBox.textContent='Audio unavailable. Read along or try Replay.'
  pause.textContent='Replay'
  if(tour)timer=setTimeout(done,Math.max(6000,answer.textContent.length*65))
 })
}
function show(i,auto=false,custom=''){
 if($('#landing').hidden&&auto){addEventListener('hashchange',()=>show(i,true),{once:true});location.hash='about';return}

 cancel();openPanel();current=i;tour=auto;const [,target,copy]=topics[i];panel.classList.toggle('left',i===5||i===8);answer.textContent=custom||copy;answer.scrollTop=panel.scrollTop=0
 if(!custom&&i&&!$('#landing').hidden){all('.card').forEach((el,n)=>el.classList.toggle('current',n===i-3));if(i>=3&&i<=5)$('#'+target+' details').open=true
 let dest=i===9?$('.training'):i===8?$('#journey .split>div:last-child'):$('#'+target)
 dest.scrollIntoView({block:i>=3&&i<=5&&innerWidth>980?'center':'start'})}
 $('#next').disabled=i===10;pause.textContent='Pause';speak(ticket)
}
document.onclick=e=>{let a=e.target.closest('[data-talk]');if(a)show(+a.dataset.talk);if(e.target.closest('[data-tour]'))show(1,true)}
$('#launcher').onclick=()=>show(0);$('#close').onclick=closePanel;$('#stop').onclick=()=>{tour=false;cancel()};$('#next').onclick=()=>show(current+1,tour)
pause.onclick=()=>{if(pause.textContent==='Replay'){cancel();pause.textContent='Pause';speak(ticket);return}if(paused){paused=false;speak(ticket,true);pause.textContent='Pause'}else{cancel();paused=true;pause.textContent='Resume'}}
document.onkeydown=e=>{if(e.key==='Escape'){menu(false);if(!panel.hidden)closePanel()}}
function reply(q){
 q=q.toLowerCase()
 for(const [rule,link] of [[/lab|try demo/,'#/lab/eye'],[/recruiter/,'#/recruiter'],[/journal|article|blog/,'#/journal'],[/gallery|achievement/,'#/gallery']])if(rule.test(q)){closePanel();location.hash=link;return}
 if(/tour|all about|everything/.test(q))return show(1,true)
 const found=[[/forage|pwc|bcg|\bey\b|tata|technology risk|job simulation/,8],[/eye|blink|iris|wink|face mesh/,3],[/air.?mouse|gesture|hand.?track/,4],[/selenium|test|pytest|framework|page object/,5],[/project|built|build|portfolio|mouse/,2],[/skill|tech stack|python|opencv|java|language|tools|react|sql/,6],[/school|college|cgpa|grade|educat|university|graduate|marks/,7],[/experience|simulation|tcs|deloitte|internship/,8],[/certif|course|training|nptel|coursera|ibm|meta|cloud/,9],[/contact|email|reach|github|linked|résumé|resume|\bcv\b/,10],[/about|who|intro|ramala|hire|job|relocat|herself|yourself|location/,1],[/hello|^hi\b|help/,0]].find(([re])=>re.test(q))
 if(found)show(found[1]);else show(0,false,fallbackText)
}
$('#ask').onsubmit=e=>{e.preventDefault();reply($('#ask input').value);$('#ask').reset()}
$('#mic').onclick=()=>{
 if(rec){cancel();return}cancel();tour=false
 const fail=()=>{statusBox.textContent='Voice input unavailable. Please type your question.';rec=null}
 if(!Rec)return fail()
 try{rec=new Rec();rec.lang='en-IN';rec.onresult=e=>reply(e.results[0][0].transcript);rec.onerror=fail;rec.onend=()=>{if(rec)fail()};rec.start();statusBox.textContent='Listening… Tap the mic again to cancel.'}catch{fail()}
}

const cutoff=$('#cut'),eye=$('.experiment svg'),result=$('#result')
let lastBlink,blinkTimer
function compareBlink(){
 if(!lastBlink)return
 const clicked=lastBlink>=Number(cutoff.value)
 result.textContent=lastBlink+' ms · '+(clicked?'Click':'Ignored')
 result.style.color=clicked?'#a1ffe3':'#ffdfc6'
}
cutoff.oninput=()=>{$('output').textContent=cutoff.value+' ms';compareBlink()}
all('[data-blink]').forEach(btn=>btn.onclick=()=>{
 clearTimeout(blinkTimer)
 lastBlink=Number(btn.dataset.blink)
 eye.style.transform='scaleY(.06)'
 result.textContent='Eye closed…'
 blinkTimer=setTimeout(()=>{eye.style.transform='';compareBlink()},lastBlink)
})
const scene=$('#scene'), set=$('.set'), second=$('.typing')
let sceneTimer, frozen=matchMedia('(prefers-reduced-motion:reduce)').matches
const pauseIcon=$('#scene svg').outerHTML
function updateMotion(){
 clearInterval(sceneTimer)
 scene.innerHTML=(frozen?icon('play'):pauseIcon)+'<span>'+(frozen?'Play scene':'Pause scene')+'</span>'
 scene.setAttribute('aria-label',frozen?'Play scene':'Pause scene')
 scene.setAttribute('aria-pressed',frozen)
 if(!frozen)sceneTimer=setInterval(()=>{if(!document.hidden && scrollY<$('#home').offsetHeight)set.classList.toggle('working')},4800)
}
scene.onclick=()=>{frozen=!frozen;updateMotion()}
second.decode().then(updateMotion).catch(()=>scene.hidden=true)

const avatar=$('#avatar'),toggle=$('#avatarToggle'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let requested=!reduced.matches,visible=false
function syncMotion(){
 if(visible && requested && !document.hidden)avatar.play().catch(()=>{})
 else avatar.pause()
}
function updateToggle(){
 const label=avatar.paused?'Play avatar':'Pause avatar'
 toggle.setAttribute('aria-label',label)
 toggle.title=label
 toggle.innerHTML=avatar.paused?icon('play'):pauseIcon
}
avatar.muted=true
avatar.onplay=avatar.onpause=updateToggle
toggle.onclick=()=>{requested=avatar.paused;syncMotion()}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncMotion()}).observe(avatar)
document.addEventListener('visibilitychange',syncMotion)
reduced.addEventListener('change',()=>{requested=!reduced.matches;syncMotion()})

const movementNames={wave:'waving',nod:'nodding',studio:'looking around'}
const poseChoices=all('button[data-pose]')
poseChoices.forEach(choice=>choice.addEventListener('click',()=>{
 const motion=choice.dataset.pose
 if(choice.getAttribute('aria-pressed')==='true'){
   avatar.currentTime=0
 }else{
   poseChoices.forEach(item=>item.setAttribute('aria-pressed',String(item===choice)))
   avatar.poster='ramala-'+motion+'.webp'
   avatar.setAttribute('aria-label','Ramala '+movementNames[motion]+' at her coding desk')
   avatar.querySelectorAll('source').forEach(source=>{
     const ext=source.type==='video/mp4'?'mp4':'webm'
     source.src='ramala-'+motion+'.'+ext
   })
   avatar.load()
 }
 requested=true
 syncMotion()
}))
