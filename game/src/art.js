import {seededRandom} from './random.js';
export function polygon(c,points,color) {
  c.fillStyle=color; c.beginPath(); c.moveTo(...points[0]);
  for(const p of points.slice(1)) c.lineTo(...p);
  c.closePath(); c.fill();
}
function paintInterceptor() {
  const sprite=document.createElement('canvas'); sprite.width=100; sprite.height=132;
  const c=sprite.getContext('2d'), rng=seededRandom(315);
  function facet(points,color) { polygon(c,points,color); }
  for(const side of [1,-1]) {
    c.save(); c.translate(50,0); c.scale(side,1);
    facet([[0,0],[5,10],[9,41],[14,57],[18,58],[19,39],[23,42],[26,77],[37,89],[43,70],[46,73],[49,108],[46,124],[30,114],[18,104],[15,122],[8,126],[0,116]],'#382e50');
    facet([[0,3],[4,13],[7,42],[12,61],[9,76],[0,62]],side===1?'#8ea7aa':'#fce6c9');
    facet([[0,14],[2,25],[3,47],[0,53]],'#fff6d3');
    facet([[9,48],[14,63],[39,92],[47,108],[29,99],[14,84],[8,80]],side===1?'#aec4c4':'#f7ddc3');
    facet([[14,69],[35,94],[41,98],[27,92]],'#807387');
    facet([[10,71],[24,90],[43,105],[45,114],[30,108],[14,93]],'#546373');
    facet([[13,79],[31,98],[40,101],[30,99],[15,86]],'#ffa76b');
    facet([[42,73],[45,81],[47,103],[41,96]],'#b0c9bc');
    facet([[43,80],[45,87],[45,94],[42,90]],'#ff7651');
    facet([[19,42],[22,47],[24,70],[18,64]],'#abbabc');
    facet([[8,64],[13,75],[17,99],[14,119],[7,119],[5,100]],'#727984');
    facet([[8,76],[12,81],[14,103],[10,111],[7,101]],'#f1c9a7');
    c.fillStyle='#363546'; c.fillRect(8,104,6,13);
    for(let y=105;y<117;y+=3){ c.fillStyle='#929294'; c.fillRect(8,y,5,1); }
    c.fillStyle='#79fff2'; c.fillRect(8,117,6,3);
    facet([[0,49],[4,54],[7,68],[5,79],[0,85]],'#243d52');
    facet([[0,51],[3,57],[4,67],[0,72]],side===1?'#408d9a':'#affeec');
    facet([[0,83],[5,77],[6,95],[3,112],[0,117]],'#719b9e');
    for(let i=0;i<37;i++) {
      const y=70+rng()*27, x=11+(y-70)*.85+rng()*4;
      c.fillStyle=i%3?'#525465':'#ffe5b5'; c.fillRect(x|0,y|0,1+rng()*2|0,1);
    }
    c.restore();
  }
  return sprite;
}
let ship;
export function drawInterceptor(c,x,y,scale,angle,time) {
  ship??=paintInterceptor();
  c.save(); c.translate(x,y); c.rotate(angle); c.scale(scale,scale); c.imageSmoothingEnabled=false;
  for(const side of [-1,1]) {
    const x=side*11, pulse=Math.sin(time*23+side)*3;
    for(const [width,length,color] of [[5,38,'#286378'],[3.7,26,'#5edccd'],[2,15,'#e8fff1']])
      polygon(c,[[x-width,49],[x+width,49],[x+1,49+length+pulse],[x-2,58+length*.45]],color);
  }
  c.drawImage(ship,-50,-68); c.restore();
}
const shapes=[
  [[-26,-12],[-12,-5],[-7,-13],[0,-7],[7,-13],[12,-5],[26,-12],[17,8],[7,13],[0,25],[-7,13],[-17,8]],
  [[-32,10],[-22,-17],[-12,-21],[-15,-3],[0,-12],[15,-3],[12,-21],[22,-17],[32,10],[19,4],[9,12],[0,18],[-9,12],[-19,4]],
  [[-29,-4],[-17,-19],[17,-19],[29,-4],[22,14],[9,13],[0,23],[-9,13],[-22,14]]
];
const palettes=[['#fa737d','#ad3c66','#592d53'],['#d7b0ff','#855aaa','#443357'],['#ffd481','#be744d','#633c4b']];
export function drawDrone(c,x,y,type,scale=1,angle=0,flash=false) {
  c.save(); c.translate(Math.round(x),Math.round(y)); c.rotate(angle); c.scale(scale,scale);
  const [light,mid,dark]=palettes[type], shape=shapes[type];
  polygon(c,shape,dark);
  for (let i=0;i<shape.length;i++) {
    polygon(c,[shape[i],shape[(i+1)%shape.length],[0,2]],i%3===0?light:i%3===1?mid:dark);
  }
  polygon(c,[[-10,-3],[0,-8],[10,-3],[6,6],[0,11],[-6,6]],'#282336');
  c.fillStyle=flash?'white':light; c.fillRect(-5,-2,10,3);
  c.fillStyle='#fff6cb'; c.fillRect(-2,-2,4,3);
  c.restore();
}
