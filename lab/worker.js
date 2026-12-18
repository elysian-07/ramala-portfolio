let human,mode
onmessage=async({data})=>{
 const {image,kind,time}=data
 try{
  if(kind){
   mode=kind
   const {Human}=await import('./human.esm.js')
   const base=new URL('./',location.href).href
   human=new Human({backend:'wasm',wasmPath:base,modelBasePath:base+'models/',warmup:'none',cacheSensitivity:0,filter:{enabled:false},gesture:{enabled:false},face:{enabled:kind==='eye',detector:{maxDetected:1,skipFrames:4},description:{enabled:false},emotion:{enabled:false},iris:{enabled:true}},body:{enabled:false},hand:{enabled:kind==='hand',maxDetected:1,skipFrames:4}})
   await human.load()
   postMessage({ready:true})
  }else{
   const r=await human.detect(image)
   if(r.error)throw Error(r.error)
   const points=mode==='eye'?r.face[0]?.meshRaw?.map(([x,y])=>({x,y})):r.hand[0]?.keypoints?.map(([x,y])=>({x:x/image.width,y:y/image.height}))
   postMessage({points:points||[]})
  }
 }catch(err){postMessage({error:String(err)})}finally{image?.close()}
}
