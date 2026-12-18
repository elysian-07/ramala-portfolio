// Match the four drawn expressions to 100 ms segments of each bundled recording.
let riaSource=null,riaTimer
function paintRia(){
 clearTimeout(riaTimer)
 const source=riaSource
 const i=source?.src.match(/ria-voice-(\d+)/)?.[1]
 const time=source?.currentTime||0
 const frame=riaLevels[i]?.[Math.floor(time*10)]||'0'
 document.body.dataset.ria=reduced.matches||!source||source.paused?'0':frame
 if(source&&!source.paused&&!reduced.matches)riaTimer=setTimeout(paintRia,65)
}
function bindRia(source){
 const start=()=>{riaSource=source;paintRia()}
 const stop=()=>{if(riaSource===source){riaSource=null;paintRia()}}
 const events={playing:start,pause:stop,ended:stop,waiting:stop,emptied:stop,error:stop}
 for(const [key,fn] of Object.entries(events))source.addEventListener(key,fn)
 return ()=>{stop();for(const [key,fn] of Object.entries(events))source.removeEventListener(key,fn)}
}
bindRia(player)
reduced.addEventListener('change',paintRia)
for(const face of [document.querySelector('#launcher'),document.querySelector('#ria .orb')])face.classList.add('ria-face')
