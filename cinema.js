/* Cinematic sequence: animated illustrated shots, not skeletal character animation. */
(() => {
 const host=document.getElementById('film'), canvas=document.getElementById('filmcanvas'), ctx=canvas.getContext('2d');
 const frames=Array.from({length:9},(_,i)=>{let im=new Image();im.src=`assets/cenas/${String(i+1).padStart(2,'0')}.jpg`;return im});
 const cuts=[0,5,10,15,19.5,25,31,36,41,48];
 const words=['','Paulo...','Eu estou aqui. Você está seguro.','','','', '', '', 'Você foi a luz que me encontrou na escuridão.'];
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 function shot(i,t,opacity=1){let im=frames[i];if(!im.complete||!im.naturalWidth)return;let w=canvas.width,h=canvas.height,d=cuts[i+1]-cuts[i],u=smooth((t-cuts[i])/d),zoom=1.018+.09*u,fit=(h>w?Math.min(w/im.width,h/im.height):Math.max(w/im.width,h/im.height))*zoom,iw=im.width*fit,ih=im.height*fit;ctx.globalAlpha=opacity;ctx.drawImage(im,(w-iw)*(.48+.10*u),(h-ih)*(.48-.08*u),iw,ih);ctx.globalAlpha=1;}
 function render(t){const w=canvas.width,h=canvas.height;let i=0;while(i<8&&t>=cuts[i+1])i++;ctx.fillStyle='#080c11';ctx.fillRect(0,0,w,h);shot(i,t);if(i>0&&t<cuts[i]+.85){shot(i-1,cuts[i],1-smooth((t-cuts[i])/.85))}
 // Golden motes bloom from the embrace; near and distant particles drift independently.
 let energy=smooth((t-19)/8);if(energy>0){ctx.globalCompositeOperation='screen';for(let j=0;j<75;j++){let x=((Math.sin(j*79.13)*.5+.5)*w+Math.sin(t*.29+j)*w*.035),y=h*((1-((j*.071+t*(.013+(j%6)*.002))%1))),a=energy*(.15+.45*Math.pow(.5+.5*Math.sin(j+t*2),2)),r=(.5+(j%5)*.4)*w/900;ctx.fillStyle=`rgba(255,215,145,${a})`;ctx.shadowColor='#ffbc63';ctx.shadowBlur=r*5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0;ctx.globalCompositeOperation='source-over';}
 if(t>36&&t<40){let p=smooth((t-36)/4);let g=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*(.1+.85*p));g.addColorStop(0,`rgba(255,227,183,${.18*Math.sin(p*Math.PI)})`);g.addColorStop(1,'rgba(255,227,183,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
 if(t<1.1||t>46.5){ctx.fillStyle=`rgba(8,9,11,${t<1.1?1-smooth(t/1.1):smooth((t-46.5)/1.5)*.26})`;ctx.fillRect(0,0,w,h)}
 document.getElementById('filmtext').textContent=words[i];document.getElementById('filmtext').classList.toggle('last',i===8);
 }
 function sync(mode,t){let on=mode==='final'||mode==='end';host.hidden=!on;if(!on)return;let r=canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5);let w=Math.max(1,Math.round(r.width*ratio)),h=Math.max(1,Math.round(r.height*ratio));if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}render(mode==='end'?45.7:Math.min(47.95,t));}
 window.Cinema={sync,render};
})();
