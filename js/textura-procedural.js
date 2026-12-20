/* Archivo: generador procedural original de la textura del deck.
   Ya NO se carga en la web; se sustituyó por img/deck-*.webp (mismas texturas, pregeneradas). */
/* ===== textura procedural de coextruido ===== */
function hash(ix,iy,s){let h=Math.imul(ix,374761393)+Math.imul(iy,668265263)+Math.imul(s,1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967295}
function noise(x,y,s,P){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const y0=P?((iy%P)+P)%P:iy,y1=P?(((iy+1)%P)+P)%P:iy+1;
  const a=hash(ix,y0,s),b=hash(ix+1,y0,s),c=hash(ix,y1,s),d=hash(ix+1,y1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function texture(k,w=440,h=1760){
  const C=COL[k],s=C.seed,cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const ctx=cv.getContext('2d'),im=ctx.createImageData(w,h),D=im.data,H=new Float32Array(w+1),L=new Float32Array(w+1);
  for(let y=0;y<h;y++){
    for(let x=0;x<=w;x++){
      const Y=y/h,u=x+7*noise(x*.006,Y*2,s,2)+1.5*noise(x*.03,Y*9,s+1,9);
      const t=.62*noise(u*.05,Y*2,s+2,2)+.3*noise(u*.2,Y*9,s+3,9)+.08*noise(u*.7,Y*53,s+4,53);
      const d=Math.abs(.7*noise(u*.07,Y*2,s+5,2)+.3*noise(u*.16,Y*5,s+8,5)-.5);
      L[x]=d<.028?1-d/.028:0; H[x]=t-.15*L[x];
    }
    for(let x=0;x<w;x++){
      const sh=(H[x+1]-H[x])*1.5, big=noise(x*.004,y/h,s+6,1)-.5, sp=0;
      const lum=.95+.12*(H[x]-.5)+.06*big+sh+(hash(x,y,s+9)-.5)*.035, li=L[x]*.25;
      const i=(y*w+x)*4;
      for(let c=0;c<3;c++){const v=(C.base[c]*(1-li)+C.line[c]*li)*lum;D[i+c]=v<0?0:v>255?255:v}
      D[i+3]=255;
    }
  }
  ctx.putImageData(im,0,0);return cv;
}
const TEX={},TEXH={};
function ensure(k){if(TEX[k])return;const cv=texture(k);TEX[k]=cv.toDataURL('image/jpeg',.9);
  const r=document.createElement('canvas');r.width=cv.height;r.height=cv.width;const c=r.getContext('2d');c.translate(r.width,0);c.rotate(Math.PI/2);c.drawImage(cv,0,0);TEXH[k]=r.toDataURL('image/jpeg',.9)}

