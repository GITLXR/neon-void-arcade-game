import {deployWave} from './waves.js';
import {burst,advanceDebris} from './particles.js';
export function stageScreenshot(w,scene) {
  w.time=14;
  if (scene==='start') return;
  w.mode=scene==='end'?'end':'play';
  w.wave=2; deployWave(w); w.score=8750; w.lives=2; w.banner=0;
  w.enemies.forEach((e,i)=>{
    e.x=e.homeX+Math.sin(i)*18; e.y=e.homeY+Math.sin(i*2)*16;
    if (i%4===1) { e.y+=140+i*8; e.x+=30; e.mode='dive'; }
  });
  w.player.x=548; w.player.y=635; w.powers.spread=6.4;
  for (let j=1;j<=3;j++) for (let i=-1;i<=1;i++)
    w.bullets.push({x:548+j*i*22,y:608-j*70,vx:i*150,vy:-750,hostile:false,color:'#b4ffea'});
  for (const e of w.enemies.filter((_,i)=>i%3===0)) for (let j=1;j<=2;j++)
    w.bullets.push({x:e.x+j*9,y:e.y+32*j,vx:40,vy:225,hostile:true,color:'#ff7278'});
  burst(w,487,361,'#ff965d',64); advanceDebris(w,.16);
  w.labels.push({x:521,y:345,text:'+300',life:1});
  w.drops.push({x:768,y:465,type:'shield'});
  if(scene==='end') { w.wave=6; w.score=24850; w.lives=0; }
}
