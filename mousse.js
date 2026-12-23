// Mousse de lavage posée sur la photo : un coup de microfibre automatique, puis le visiteur finit à la main.
(function(){
  var z=document.getElementById('mousse'),c=z.querySelector('canvas'),b=document.getElementById('encore'),x=c.getContext('2d');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){c.remove();return}
  var W,H,k,anim,secours,fini;
  function arret(){cancelAnimationFrame(anim);clearTimeout(secours)}
  function mousse(){
    k=Math.min(2,devicePixelRatio||1);W=z.clientWidth;H=z.clientHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);
    x.globalCompositeOperation='source-over';x.fillStyle='rgba(240,244,247,.93)';x.fillRect(0,0,W,H);
    var n=Math.round(W*H/150);
    for(var i=0;i<n;i++){var r=2+Math.pow(Math.random(),3)*20,px=Math.random()*W,py=Math.random()*H;
      var g=x.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r);
      g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.75,'rgba(236,242,246,.55)');g.addColorStop(1,'rgba(168,186,200,.5)');
      x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
    x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineJoin='round';
    c.style.opacity=1;c.style.pointerEvents='auto';b.hidden=true;fini=false;
  }
  function passe(a,d,l){x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=l*1.18;trait(a,d);x.strokeStyle='#000';x.lineWidth=l;trait(a,d)}
  function trait(a,d){x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(d[0],d[1]);x.stroke()}
  function propre(){fini=true;c.style.opacity=0;c.style.pointerEvents='none';b.hidden=false}
  function auto(){
    var P=[[-.1,.16],[1.1,.1],[-.1,.42],[1.1,.38],[-.1,.7],[1.1,.66]],t0=null,D=2600,fait=0,N=120,l=H*.36;
    function pos(u){u=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;var s=u*(P.length-1),i=Math.min(P.length-2,Math.floor(s)),f=s-i;
      return[(P[i][0]+(P[i+1][0]-P[i][0])*f)*W,(P[i][1]+(P[i+1][1]-P[i][1])*f)*H]}
    // par petits pas, pour que le trajet reste le même si le téléphone saute des images
    function pas(t){if(t0===null)t0=t;var but=Math.round(Math.min(1,(t-t0)/D)*N);
      for(;fait<but;fait++)passe(pos(fait/N),pos((fait+1)/N),l);
      if(fait<N)anim=requestAnimationFrame(pas);else b.hidden=false}
    anim=requestAnimationFrame(pas);
    // si le navigateur traîne, on termine quand même
    secours=setTimeout(function(){if(fait<N){cancelAnimationFrame(anim);t0=t0===null?0:t0;pas(t0+D)}},4500)}
  function reste(){var d=x.getImageData(0,0,c.width,c.height).data,n=0,t=0;for(var i=3;i<d.length;i+=4*97){t++;if(d[i]>60)n++}return n/t}
  var der=null;
  function pt(e){var r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
  c.addEventListener('pointerdown',function(e){arret();der=pt(e);passe(der,der,90)});
  c.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'?false:!der)return;var p=pt(e);if(der)passe(der,p,90);der=p});
  function fin(){der=null;if(!fini&&reste()<.12)propre()}
  c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);c.addEventListener('pointerleave',fin);
  b.addEventListener('click',function(){arret();mousse()});
  var large=z.clientWidth;
  addEventListener('resize',function(){if(z.clientWidth!==large){large=z.clientWidth;arret();propre()}});
  mousse();setTimeout(auto,700);
})();
