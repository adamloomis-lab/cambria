// Cuts the plates out of the original photos. The rim is an ellipse measured by eye, in percent.
// Boxes keep the bread that pokes past the rim. Never invent an edge that isn't in the photo.
import sharp from 'sharp'
const SRC='assets/originals/', OUT='assets/cutouts/'
// ellipse in % of width/height; extra = boxes where warm pixels (bread) above the rim are kept
const P={
 'plate-bolognese':['pasta-marinara-bread',{cx:51.4,cy:51.6,rx:48.1,ry:44.9},[[12,1,60,24]]],
 'plate-spaghetti':['spaghetti-pomodoro',{cx:47.1,cy:50.3,rx:47,ry:35.2},[[27,8,76,30]]],
 'plate-gnocchi':['gnocchi-spinach-parmesan',{cx:50,cy:51,rx:49.6,ry:46.6},[]],
 'plate-ravioli-cream':['ravioli-sundried-cream',{cx:49.6,cy:49.4,rx:49.3,ry:39.7},[]],
 'plate-peas':['fettuccine-alfredo-basil',{cx:50,cy:53,rx:49.6,ry:37.2,crust:1},[[0,5,50,44]]],
 'plate-cutlet':['eggplant-marinara',{cx:50,cy:49.5,rx:49.6,ry:47.5},[]],
 'plate-ravioli-bolognese':['chicken-cutlet-golden',{cx:50,cy:55,rx:49.6,ry:40},[]],
 // measured from points on the rim, then drawn in a touch on the left where the photo ends
 'plate-cavatelli':['cavatelli-pesto-chicken',{cx:48.3,cy:55.9,rx:48.3,ry:35.2,tilt:21.9,r1:726,r2:694},[]],
 'plate-salad':['salad-arugula-strawberry',{cx:50,cy:51,rx:49.6,ry:44.5},[]],
}
const only=process.argv.slice(2)
for(const [out,[src,e,boxes]] of Object.entries(P).filter(([k])=>!only.length||only.includes(k))){
 const {data,info:{width:w,height:h}}=await sharp(SRC+src+'.webp').removeAlpha().raw().toBuffer({resolveWithObject:true})
 const m=Buffer.alloc(w*h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x
  let dx=(x/w*100-e.cx)/e.rx,dy=(y/h*100-e.cy)/e.ry
  if(e.r1){const t=e.tilt*Math.PI/180,X=x-e.cx/100*w,Y=y-e.cy/100*h;dx=(X*Math.cos(t)+Y*Math.sin(t))/e.r1;dy=(Y*Math.cos(t)-X*Math.sin(t))/e.r2}
  const d=Math.sqrt(dx*dx+dy*dy)
  let a=Math.max(0,Math.min(1,(1-d)*e.rx/100*w/2+.5))
  if(a<1)for(const [x0,y0,x1,y1] of boxes)if(x/w*100>x0&&x/w*100<x1&&y/h*100>y0&&y/h*100<y1){const R=data[i*3],G=data[i*3+1],B=data[i*3+2];const warm=e.crust?(R-B)*1.1:(R-B)+Math.max(0,R-70)*.4;a=Math.max(a,Math.max(0,Math.min(1,(warm-22)/26)))}
  m[i]=Math.round(a*255)}
 // drop specks: blur-threshold the mask a touch
 const mask=await sharp(m,{raw:{width:w,height:h,channels:1}}).median(5).blur(.7).toColourspace('b-w').raw().toBuffer()
 let img=sharp(data,{raw:{width:w,height:h,channels:3}}).joinChannel(mask,{raw:{width:w,height:h,channels:1}})
 const buf=await img.png().toBuffer()
 const t=await sharp(buf).trim({background:{r:0,g:0,b:0,alpha:0},threshold:8}).png().toBuffer({resolveWithObject:true})
 // The phone was held at an angle, so the rim reads as an oval. Scale the height until it is round again.
 const round=(e.rx*w)/(e.ry*h), H=Math.round(t.info.height*round)
 await sharp(t.data).resize({width:t.info.width,height:H,fit:'fill'}).toFile(OUT+out+'.png'); console.log(out,t.info.width,H,round.toFixed(2))
}
