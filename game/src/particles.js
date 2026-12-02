export function burst(world,x,y,color,count=28) {
  world.rings.push({x,y,color,age:0});
  for (let i=0;i<count;i++) {
    const angle=world.random()*Math.PI*2, speed=40+world.random()*275;
    world.sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
      life:.32+world.random()*.48,color:i%4 ? color : '#fff2c4',size:2+world.random()*4});
  }
}
export function advanceDebris(world,dt) {
  for (const p of world.sparks) { p.x+=p.vx*dt; p.y+=p.vy*dt; p.life-=dt; }
  for (const p of world.labels) { p.y-=40*dt; p.life-=dt; }
  for (const r of world.rings) r.age+=dt;
  world.sparks=world.sparks.filter(p=>p.life>0);
  world.labels=world.labels.filter(p=>p.life>0);
  world.rings=world.rings.filter(r=>r.age<.38);
  world.shake=Math.max(0,world.shake-25*dt);
}
