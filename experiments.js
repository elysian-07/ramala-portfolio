function labPage(id){
 const i=['eye','hand','test'].indexOf(id),eye=id==='eye'
 return `<div class="kicker">Interactive experiments</div><h1>AI <em>Lab</em></h1>
 <div class="tabs">${['Eye control','Hand gestures','Test automation'].map((label,j)=>`<a aria-current="${i===j}" href="#/lab/${cases[j].id}">${label}</a>`).join('')}</div>
 ${i===2?shopMarkup():`<div class="labgrid"><div>
 <div class="board"><canvas id="board" width="800" height="500" tabindex="0" aria-label="Target board. Move with arrow keys, use space to select or grab."></canvas>
 <div class="feed" hidden><video id="cam" playsinline muted></video><canvas id="marks" width="320" height="240"></canvas></div></div>
 <div class="metrics"><span id="score"></span><span id="clock">0.0 s</span><span id="fps">Pointer mode</span></div><div id="signal" role="status"></div>
 </div><div class="instructions"><h2>${eye?'Blink to select':'Pinch &amp; drag'}</h2>
 <p>${eye?'Look at the centre during calibration, then aim for each numbered target. Close both eyes for at least 350 ms and reopen to select. Keep your head steady.':'Keep your palm facing the camera. Move your index finger to the coloured disc, pinch to grab it and open your fingers inside the matching ring.'}</p>
 <div class="buttons"><button id="enable" class="solid">Enable camera</button><button id="reset">Reset</button></div>
 <div id="live" hidden><label><input type="checkbox" id="mesh" checked> Show landmarks</label>
 <label>Sensitivity <input type="range" id="gain" min="5" max="25" value="12"></label>
 ${eye?'<button id="calibrate">Recalibrate</button>':''}</div>
 <p class="fine">Camera frames stay on this device. Leaving the lab or hiding the tab stops the camera. No recording or microphone required.</p>
 <details open><summary>Without a camera</summary><p>${eye?'Click or tap each target.':'Drag the disc into its matching ring with a finger or mouse.'} Alternatively, focus the board and use the arrow keys and space bar.</p></details>
 </div></div>`}
 <div class="buttons"><a href="#/case/${id}">Read case study</a><button data-talk="${i+3}">${icon('voice')} Hear RIA explain</button></div>`
}
function tracking(kind){
 const eye=kind==='eye',board=$('#board'),ctx=board.getContext('2d'),cam=$('#cam'),mask=$('#marks').getContext('2d'),signal=$('#signal'),enable=$('#enable'),feed=$('.feed'),live=$('#live'),fps=$('#fps'),clock=$('#clock'),score=$('#score')
 const goals=[[588,276],[235,137],[360,390]],colors=['#64ead9','#ffa67b','#c8adff']
 let x=400,y=250,n=0,miss=0,holding=false,start=0,elapsed=0,stream,worker,epoch=0,raf,activeCamera=false,cal=[],zero,blink=0,pinch=false,last=0,frames=0,since=0,deadline,counts=0
 const clamp=(a,max)=>Math.min(max-9,Math.max(9,a))
 function move(a,b){x=clamp(a,800);y=clamp(b,500)}
 function draw(){
 ctx.clearRect(0,0,800,500)
 const ring=(a,b,r,c,w=0)=>{ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fillStyle=ctx.strokeStyle=c;ctx.lineWidth=w||1;w?ctx.stroke():ctx.fill()}
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 28px DM, sans-serif'
 if(n===3){ctx.fillStyle='#84f8e3';ctx.fillText('All three targets complete',400,250)}
 else{
 const [a,b]=goals[n],c=colors[n]
 ring(a,b,65,c+'44',2);ring(a,b,55,c,4)
 if(!eye)ring(holding?x:162,holding?y:308,33,c)
 ctx.fillStyle=c;ctx.fillText(n+1,a,b)
 ring(x,y,13,'white',3);ring(x,y,4,'#fff')
 }
 score.textContent=n+' / 3 · '+miss+' misses'+(eye?' · '+counts+' blinks':'')
 clock.textContent=((start&&n<3?performance.now()-start:elapsed)/1000).toFixed(1)+' s'
 }
 function action(down){
 if(n>=3)return
 if(!start)start=performance.now()
 if(!eye){
 if(down){holding=Math.hypot(x-162,y-308)<53;signal.textContent=holding?'Grabbed · move to the ring':'Move over the filled disc first.';return}
 if(!holding)return
 holding=false
 }else if(!down)return
 const [a,b]=goals[n]
 if(Math.hypot(x-a,y-b)<=58){n++;elapsed=performance.now()-start;signal.textContent=n===3?'Complete. Reset to try again.':'Selected. Keep going.'}
 else{miss++;signal.textContent='Outside the ring. Try again.'}
 draw()
 }
 function reset(){
 n=miss=start=elapsed=counts=blink=0;holding=pinch=false;move(400,250);signal.textContent=activeCamera?'Tracking enabled':'Try the board now or enable your camera.';draw()
 }
 function coords(e){let r=board.getBoundingClientRect();move((e.clientX-r.left)*800/r.width,(e.clientY-r.top)*500/r.height);draw()}
 board.onpointermove=e=>{if(!activeCamera)coords(e)}
 board.onpointerdown=e=>{if(activeCamera)return;board.setPointerCapture(e.pointerId);coords(e);action(true);draw()}
 board.onpointerup=e=>{if(!activeCamera){coords(e);action(false);draw()}}
 board.onpointercancel=()=>{holding=false;draw()}
 board.onkeydown=e=>{if(activeCamera)return;const v={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]}[e.key];if(v){e.preventDefault();move(x+v[0],y+v[1])}if(e.key===' '){e.preventDefault();if(!e.repeat)action(!holding)}draw()}
 $('#reset').onclick=reset
 function calibrate(){cal=[];zero=null;blink=0;move(400,250);signal.textContent='Look straight ahead with eyes open for 20 frames.'}
 if(eye)$('#calibrate').onclick=calibrate
 function detect(p){
 const now=performance.now(),gain=Number($('#gain').value)/10
 mask.clearRect(0,0,320,240)
 if(!p.length||(eye&&p.length<478)){blink=0;holding=pinch=false;signal.textContent=eye?'Face lost · look at the camera':'Show your whole hand';return}
 if($('#mesh').checked){
 mask.fillStyle='#83fff2'
 for(const q of p){const r=eye?2:6;mask.fillRect((1-q.x)*320-r/2,q.y*240-r/2,r,r)}
 }
 const dist=(a,b)=>Math.hypot((p[a].x-p[b].x)*cam.videoWidth,(p[a].y-p[b].y)*cam.videoHeight)
 const follow=(a,b)=>move(x*.58+a*.42,y*.58+b*.42)
 if(!eye){
 follow(400+(0.5-p[8].x)*800*gain,250+(p[8].y-.5)*500*gain)
 const gap=dist(4,8)/Math.max(dist(5,17),1)
 if(!pinch&&gap<.38){pinch=true;action(true)}else if(pinch&&gap>.6){pinch=false;action(false)}
 if(!holding&&!pinch&&n===0&&!miss)signal.textContent='Tracking · pinch over the disc'
 return
 }
 const ratio=(dist(159,145)/Math.max(1,dist(33,133))+dist(386,374)/Math.max(1,dist(362,263)))/2
 const iris=(v,a,b,axis)=>(p[v][axis]-(p[a][axis]+p[b][axis])/2)/Math.max(.01,Math.abs(p[b].x-p[a].x))
 const lx=p[468].x<p[473].x?468:473,rx=941-lx
 const u=(iris(lx,33,133,'x')+iris(rx,362,263,'x'))/2
 const v=(iris(lx,33,133,'y')+iris(rx,362,263,'y'))/2
 if(!zero){
 if(ratio>.1)cal.push([u,v,ratio])
 signal.textContent='Look at centre · '+cal.length+' / 20'
 if(cal.length>=20){zero=[0,1,2].map(k=>cal.map(a=>a[k]).sort((a,b)=>a-b)[10]);signal.textContent='Calibrated · aim for the ring';start=now}
 return
 }
 if(ratio<zero[2]*.58){if(!blink)blink=now;return}
 if(blink){
 const duration=now-blink;blink=0;counts++
 if(duration>=350&&duration<1700)action(true)
 else signal.textContent='Blink ignored · '+Math.round(duration)+' ms'
 return
 }
 follow(400-(u-zero[0])*3900*gain,250+(v-zero[1])*4400*gain)
 if(n===0&&!miss&&!counts)signal.textContent='Aim, then close your eyes for a deliberate blink.'
 }
 function stop(msg){
 epoch++;clearTimeout(deadline);cancelAnimationFrame(raf);worker?.terminate();worker=null
 stream?.getTracks().forEach(t=>t.stop());stream=null;cam.srcObject=null;activeCamera=false
 live.hidden=feed.hidden=true;enable.textContent='Enable camera';fps.textContent='Pointer mode';holding=pinch=false;blink=0;signal.textContent=msg;draw()
 }
 async function launch(){
 const run=++epoch;activeCamera=true;enable.textContent='Stop camera';reset();signal.textContent='Waiting for permission…'
 try{
 const input=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false})
 if(run!==epoch){input.getTracks().forEach(t=>t.stop());return}
 stream=input;cam.srcObject=stream;await cam.play();if(run!==epoch)return
 input.getVideoTracks()[0].onended=()=>{if(run===epoch)stop('Camera disconnected. Pointer mode is available.')}
 feed.hidden=false;signal.textContent='Loading local tracking model…'
 const fail=()=>{if(run===epoch)stop('Tracking unavailable. Use the pointer or try a current browser.')}
 worker=new Worker('lab/worker.js');worker.onerror=fail
 deadline=setTimeout(fail,40000)
 async function send(){
 if(run!==epoch)return
 try{
 const bitmap=await createImageBitmap(cam)
 if(run!==epoch){bitmap.close();return}
 worker.postMessage({image:bitmap,time:performance.now()},[bitmap])
 }catch{fail()}
 }
 worker.onmessage=({data})=>{
 if(run!==epoch)return
 if(data.error)return fail()
 if(data.ready){clearTimeout(deadline);live.hidden=false;since=performance.now();frames=0;if(eye)calibrate();else{signal.textContent='Hold your hand in frame';start=since}}
 else{if(n<3)detect(data.points);draw();frames++
 last=performance.now();if(last-since>900){fps.textContent=Math.round(frames*1000/(last-since))+' FPS';frames=0;since=last}
 if(n===3)return stop('All targets complete. Camera stopped.')}
 raf=requestAnimationFrame(send)
 }
 worker.postMessage({kind})
 }catch(e){if(run===epoch)stop('Camera unavailable or permission declined. You can play with the pointer.')}
 }
 enable.onclick=()=>activeCamera?stop('Camera off · pointer mode'):launch()
 const hide=()=>{if(document.hidden&&activeCamera)stop('Camera stopped while away.')}
 const leave=()=>stop('Camera off')
 document.addEventListener('visibilitychange',hide);addEventListener('pagehide',leave)
 reset()
 return ()=>{document.removeEventListener('visibilitychange',hide);removeEventListener('pagehide',leave);leave()}
}
function shopMarkup(){
 return `<div class="labgrid"><div class="shop"><div class="kicker">Local test store</div><h2>Studio Supply</h2><div id="sampleUI"></div><output id="response">Waiting for a run</output></div>
 <div class="instructions"><h2>Run a scenario</h2><p>Watch five browser checks exercise a local demo store. This JavaScript exercise illustrates the Selenium workflow. The results apply only to this page.</p>
 <select aria-label="Choose test" id="suite"><option value="all">All five scenarios</option></select>
 <div class="buttons"><button id="runSuite" class="solid">Run tests</button><a id="downloadReport" download="Lab-Report.html" hidden>Save HTML report</a></div>
 <div id="log" aria-live="polite"></div></div></div>`
}
function storeTests(){
 const rows=[['Valid sign-in','demo@example.test','sample','Welcome'],['Wrong password','demo@example.test','wrong','Access denied'],['Empty fields','','','Required fields'],['Product search','lamp',null,'Desk lamp'],['No matches','sailboat',null,'No results']]
 let alive=true,url
 const suite=$('#suite'),run=$('#runSuite'),log=$('#log'),report=$('#downloadReport'),ui=$('#sampleUI'),output=$('#response')
 rows.forEach(([name],i)=>suite.add(new Option(name,i)))
 function form(search){
 ui.innerHTML=search?'<label>Product<input readonly></label><button>Search</button>':'<label>Demo email<input readonly></label><label>Password<input readonly type="password"></label><button>Sign in</button>'
 ui.querySelector('button').onclick=()=>{
 const [a,b]=[...ui.querySelectorAll('input')].map(q=>q.value)
 output.textContent=search?['Desk lamp','Keyboard','Chair'].filter(x=>x.toLowerCase().includes(a.toLowerCase())).join(', ')||'No results':!a||!b?'Required fields':a==='demo@example.test'&&b==='sample'?'Welcome':'Access denied'
 }
 }
 form(false);const wait=()=>new Promise(resolve=>setTimeout(resolve,410))
 run.onclick=async()=>{
 run.disabled=suite.disabled=true;report.hidden=true;log.innerHTML='';if(url)URL.revokeObjectURL(url)
 const tests=suite.value==='all'?rows:[rows[+suite.value]]
 let results='',count=0
 for(const [name,a,b,expected] of tests){
 form(b===null);output.textContent='Entering sample data…'
 const inputs=ui.querySelectorAll('input');inputs[0].value=a;if(inputs[1])inputs[1].value=b
 await wait();if(!alive)return
 ui.querySelector('button').click();const actual=output.textContent,pass=expected===actual
 count+=Number(pass)
 results+=`<tr><td>${name}</td><td>${expected}</td><td>${actual}</td><td>${pass?'Pass':'Fail'}</td></tr>`
 log.insertAdjacentHTML('beforeend',`<div>${name} <b>${pass?'Pass':'Fail'}</b></div>`)
 await wait();if(!alive)return
 }
 const summary=count+' of '+tests.length+' passed'
 log.insertAdjacentHTML('beforeend','<strong>'+summary+'</strong>')
 url=URL.createObjectURL(new Blob([`<!doctype html><meta charset="utf-8"><title>Lab report</title><style>body{font:17px system-ui;margin:6%}td,th{padding:12px;text-align:left;border-bottom:1px solid #ccc}</style><h1>Studio Supply · ${summary}</h1><p>Local JavaScript demo • ${new Date().toISOString()} • No external Selenium run</p><table><tr><th>Case</th><th>Expected</th><th>Observed</th><th>Result</th></tr>${results}</table>`],{type:'text/html'}))
 report.href=url;report.hidden=false;run.disabled=suite.disabled=false
 }
 return ()=>{alive=false;if(url)URL.revokeObjectURL(url)}
}
