"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[4052],{1529:(e,t,o)=>{o.d(t,{A:()=>v});var r,a,s,i,n=o(52038),l=o(61409),c=o(21755),u=o(15651),d={sphere:c.A,point:c.A,lineStart:function(){d.point=f,d.lineEnd=m},lineEnd:c.A,polygonStart:c.A,polygonEnd:c.A};function m(){d.point=d.lineEnd=c.A}function f(e,t){e*=l.F2,t*=l.F2,a=e,s=(0,l.F8)(t),i=(0,l.gn)(t),d.point=p}function p(e,t){e*=l.F2,t*=l.F2;var o=(0,l.F8)(t),n=(0,l.gn)(t),c=(0,l.tn)(e-a),u=(0,l.gn)(c),d=n*(0,l.F8)(c),m=i*o-s*n*u,f=s*o+i*n*u;r.add((0,l.FP)((0,l.RZ)(d*d+m*m),f)),a=e,s=o,i=n}var h=[null,null],g={type:"LineString",coordinates:h};function v(e,t){return h[0]=e,h[1]=t,r=new n.ph,(0,u.A)(g,d),+r}},4788:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("link-2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]])},7013:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]])},15239:(e,t,o)=>{o.d(t,{default:()=>a.a});var r=o(54652),a=o.n(r)},36100:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("calendar-plus",[["path",{d:"M16 19h6",key:"xwg31i"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M19 16v6",key:"tddt3s"}],["path",{d:"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5",key:"1glfrc"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 2v4",key:"1cmpym"}]])},39464:(e,t,o)=>{o.d(t,{AJ:()=>g});var r=o(12115),a=o(62441),s=o(23844),i=o(11839);let n=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${i.ES}
${i.ZB}
${i.V2}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = 250. / v_responsiveBoxGivenSize;
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${i.Km}

  fragColor = vec4(color, opacity);
}
`,l={measurePerformance:!1,workingSize:512,iterations:40};function c(e){let t=document.createElement("canvas"),o=t.getContext("2d"),r="string"==typeof e&&e.startsWith("blob:");return new Promise((a,s)=>{if(!e||!o)return void s(Error("Invalid file or canvas context"));let i=r&&fetch(e).then(e=>e.headers.get("Content-Type")),n=new Image;n.crossOrigin="anonymous";let c=performance.now();n.onload=async()=>{let r,u=await i;r=u?"image/svg+xml"===u:"string"==typeof e?e.endsWith(".svg")||e.startsWith("data:image/svg+xml"):"image/svg+xml"===e.type;let d=n.width||n.naturalWidth,m=n.height||n.naturalHeight;if(r){let e=d/m;d>m?(d=4096,m=4096/e):(m=4096,d=4096*e),n.width=d,n.height=m}let f=Math.min(d,m),p=l.workingSize/f,h=Math.round(d*p),g=Math.round(m*p);l.measurePerformance&&(console.log("[Processing Mode]"),console.log(`  Original: ${d}\xd7${m}`),console.log(`  Working: ${h}\xd7${g} (${(100*p).toFixed(1)}% scale)`),p<1&&console.log(`  Speedup: ~${Math.round(1/(p*p))}\xd7`)),t.width=d,t.height=m;let v=document.createElement("canvas");v.width=h,v.height=g;let _=v.getContext("2d");_.drawImage(n,0,0,h,g);let x=performance.now(),b=_.getImageData(0,0,h,g).data,y=new Uint8Array(h*g),k=new Uint8Array(h*g),w=0;for(let e=0,t=0;e<b.length;e+=4,t++){let o=+(0!==b[e+3]);y[t]=o,w+=o}let A=[],R=[];for(let e=0;e<g;e++)for(let t=0;t<h;t++){let o=e*h+t;if(y[o])0!==t&&t!==h-1&&0!==e&&e!==g-1&&y[o-1]&&y[o+1]&&y[o-h]&&y[o+h]&&y[o-h-1]&&y[o-h+1]&&y[o+h-1]&&y[o+h+1]?R.push(o):(k[o]=1,A.push(o))}l.measurePerformance&&(console.log(`[Mask Building] Time: ${(performance.now()-x).toFixed(2)}ms`),console.log(`  Shape pixels: ${w} / ${h*g} (${(w/(h*g)*100).toFixed(1)}%)`),console.log(`  Interior pixels: ${R.length}`),console.log(`  Boundary pixels: ${A.length}`));let S=function(e,t,o,r,a,s){let i=o.length,n=new Int32Array(4*i);for(let t=0;t<i;t++){let r=o[t],i=r%a,l=Math.floor(r/a);n[4*t+0]=i<a-1&&e[r+1]?r+1:-1,n[4*t+1]=i>0&&e[r-1]?r-1:-1,n[4*t+2]=l>0&&e[r-a]?r-a:-1,n[4*t+3]=l<s-1&&e[r+a]?r+a:-1}return{interiorPixels:o,boundaryPixels:r,pixelCount:i,neighborIndices:n}}(y,0,new Uint32Array(R),new Uint32Array(A),h,g),B=performance.now(),C=function(e,t,o,r,a){let s=l.iterations,i=new Float32Array(r*a),{interiorPixels:n,neighborIndices:c,pixelCount:u}=e,d=performance.now(),m=[],f=[];for(let e=0;e<u;e++){let t=n[e];(t%r+Math.floor(t/r))%2==0?m.push(e):f.push(e)}for(let e=0;e<s;e++){for(let e of m){let t=n[e],o=c[4*e+0],r=c[4*e+1],a=c[4*e+2],s=c[4*e+3],l=0;o>=0&&(l+=i[o]),r>=0&&(l+=i[r]),a>=0&&(l+=i[a]),s>=0&&(l+=i[s]);let u=(.01+l)/4;i[t]=1.9*u+-.8999999999999999*i[t]}for(let e of f){let t=n[e],o=c[4*e+0],r=c[4*e+1],a=c[4*e+2],s=c[4*e+3],l=0;o>=0&&(l+=i[o]),r>=0&&(l+=i[r]),a>=0&&(l+=i[a]),s>=0&&(l+=i[s]);let u=(.01+l)/4;i[t]=1.9*u+-.8999999999999999*i[t]}}if(l.measurePerformance){let e=performance.now()-d;console.log(`[Optimized Poisson Solver (SOR \u03C9=1.9)]`),console.log(`  Working size: ${r}\xd7${a}`),console.log(`  Iterations: ${s}`),console.log(`  Time: ${e.toFixed(2)}ms`),console.log(`  Interior pixels processed: ${u}`),console.log(`  Speed: ${(s*u/(1e3*e)).toFixed(2)} Mpixels/sec`)}return i}(S,0,0,h,g);l.measurePerformance&&console.log(`[Poisson Solve] Time: ${(performance.now()-B).toFixed(2)}ms`);let U=0;for(let e=0;e<R.length;e++){let t=R[e];C[t]>U&&(U=C[t])}let I=document.createElement("canvas");I.width=h,I.height=g;let V=I.getContext("2d"),F=V.createImageData(h,g);for(let e=0;e<g;e++)for(let t=0;t<h;t++){let o=e*h+t,r=4*o;if(y[o]){let e=255*(1-C[o]/U);F.data[r]=e,F.data[r+1]=e,F.data[r+2]=e,F.data[r+3]=255}else F.data[r]=255,F.data[r+1]=255,F.data[r+2]=255,F.data[r+3]=0}V.putImageData(F,0,0),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(I,0,0,h,g,0,0,d,m);let z=o.getImageData(0,0,d,m),T=document.createElement("canvas");T.width=d,T.height=m;let E=T.getContext("2d");E.drawImage(n,0,0,d,m);let M=E.getImageData(0,0,d,m);for(let e=0;e<z.data.length;e+=4){let t=M.data[e+3],o=z.data[e+3];0===t?(z.data[e]=255,z.data[e+1]=0):(z.data[e]=0===o?0:z.data[e],z.data[e+1]=t),z.data[e+2]=255,z.data[e+3]=255}o.putImageData(z,0,0),t.toBlob(e=>{if(!e)return void s(Error("Failed to create PNG blob"));if(l.measurePerformance){let e=performance.now()-c;if(console.log(`[Total Processing Time] ${e.toFixed(2)}ms`),p<1){let t=e*Math.pow(d*m/(h*g),1.5);console.log(`[Estimated time at full resolution] ~${t.toFixed(0)}ms`),console.log(`[Time saved] ~${(t-e).toFixed(0)}ms (${Math.round(t/e)}\xd7 faster)`)}}a({imageData:z,pngBlob:e})},"image/png")},n.onerror=()=>s(Error("Failed to load image")),n.src="string"==typeof e?e:URL.createObjectURL(e)})}let u={none:0,circle:1,daisy:2,diamond:3,metaballs:4};var d=o(36633);let m="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",f=[];var p=o(95155);let h={name:"Default",params:{...s.J7,scale:.6,speed:1,frame:0,colorBack:"#AAAAAC",colorTint:"#ffffff",distortion:.07,repetition:2,shiftRed:.3,shiftBlue:.3,contour:.4,softness:.1,angle:70,shape:"diamond"}};s.J7,s.J7,s.J7;let g=(0,r.memo)(function({colorBack:e=h.params.colorBack,colorTint:t=h.params.colorTint,speed:o=h.params.speed,frame:i=h.params.frame,image:l="",contour:g=h.params.contour,distortion:v=h.params.distortion,softness:_=h.params.softness,repetition:x=h.params.repetition,shiftRed:b=h.params.shiftRed,shiftBlue:y=h.params.shiftBlue,angle:k=h.params.angle,shape:w=h.params.shape,suspendWhenProcessingImage:A=!1,fit:R=h.params.fit,scale:S=h.params.scale,rotation:B=h.params.rotation,originX:C=h.params.originX,originY:U=h.params.originY,offsetX:I=h.params.offsetX,offsetY:V=h.params.offsetY,worldWidth:F=h.params.worldWidth,worldHeight:z=h.params.worldHeight,...T}){let E,M="string"==typeof l?l:l.src,[L,P]=(0,r.useState)(m);E=A&&"undefined"!=typeof window&&M?function(e,t=null){for(let o of(null===t&&(t=[e]),f))if(function(e,t){if(e===t)return!0;if(!e||!t)return!1;let o=e.length;if(t.length!==o)return!1;for(let r=0;r<o;r++)if(e[r]!==t[r])return!1;return!0}(t,o.keys)){if(Object.prototype.hasOwnProperty.call(o,"error"))throw o.error;if(Object.prototype.hasOwnProperty.call(o,"response"))return o.response;throw o.promise}let o={keys:t,promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{o.response=e}).catch(e=>o.error=e)};throw f.push(o),o.promise}(()=>c(M).then(e=>URL.createObjectURL(e.pngBlob)),[M,"liquid-metal"]):L,(0,r.useLayoutEffect)(()=>{if(A)return;if(!M)return void P(m);let e=!0;return c(M).then(t=>{e&&P(URL.createObjectURL(t.pngBlob))}),()=>{e=!1}},[M,A]);let $={u_colorBack:(0,d.G)(e),u_colorTint:(0,d.G)(t),u_image:E,u_contour:g,u_distortion:v,u_softness:_,u_repetition:x,u_shiftRed:b,u_shiftBlue:y,u_angle:k,u_isImage:!!l,u_shape:u[w],u_fit:s.Tk[R],u_scale:S,u_rotation:B,u_offsetX:I,u_offsetY:V,u_originX:C,u_originY:U,u_worldWidth:F,u_worldHeight:z};return(0,p.jsx)(a.f,{...T,speed:o,frame:i,fragmentShader:n,mipmaps:["u_image"],uniforms:$})})},47937:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("book-open",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]])},54652:(e,t,o)=>{Object.defineProperty(t,"__esModule",{value:!0}),!function(e,t){for(var o in t)Object.defineProperty(e,o,{enumerable:!0,get:t[o]})}(t,{default:function(){return l},getImageProps:function(){return n}});let r=o(28140),a=o(75040),s=o(81356),i=r._(o(71124));function n(e){let{props:t}=(0,a.getImgProps)(e,{defaultLoader:i.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920],imageSizes:[16,32,48,64,96,128,256,384],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1}});for(let[e,o]of Object.entries(t))void 0===o&&delete t[e];return{props:t}}let l=s.Image},71408:(e,t,o)=>{o.d(t,{N:()=>v});var r=o(95155),a=o(12115),s=o(60296),i=o(94416),n=o(59686),l=o(53127);class c extends a.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){let e=this.props.sizeRef.current;e.height=t.offsetHeight||0,e.width=t.offsetWidth||0,e.top=t.offsetTop,e.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function u(e){let{children:t,isPresent:o}=e,s=(0,a.useId)(),i=(0,a.useRef)(null),n=(0,a.useRef)({width:0,height:0,top:0,left:0}),{nonce:u}=(0,a.useContext)(l.Q);return(0,a.useInsertionEffect)(()=>{let{width:e,height:t,top:r,left:a}=n.current;if(o||!i.current||!e||!t)return;i.current.dataset.motionPopId=s;let l=document.createElement("style");return u&&(l.nonce=u),document.head.appendChild(l),l.sheet&&l.sheet.insertRule('\n          [data-motion-pop-id="'.concat(s,'"] {\n            position: absolute !important;\n            width: ').concat(e,"px !important;\n            height: ").concat(t,"px !important;\n            top: ").concat(r,"px !important;\n            left: ").concat(a,"px !important;\n          }\n        ")),()=>{document.head.removeChild(l)}},[o]),(0,r.jsx)(c,{isPresent:o,childRef:i,sizeRef:n,children:a.cloneElement(t,{ref:i})})}let d=e=>{let{children:t,initial:o,isPresent:s,onExitComplete:l,custom:c,presenceAffectsLayout:d,mode:f}=e,p=(0,i.M)(m),h=(0,a.useId)(),g=(0,a.useCallback)(e=>{for(let t of(p.set(e,!0),p.values()))if(!t)return;l&&l()},[p,l]),v=(0,a.useMemo)(()=>({id:h,initial:o,isPresent:s,custom:c,onExitComplete:g,register:e=>(p.set(e,!1),()=>p.delete(e))}),d?[Math.random(),g]:[s,g]);return(0,a.useMemo)(()=>{p.forEach((e,t)=>p.set(t,!1))},[s]),a.useEffect(()=>{s||p.size||!l||l()},[s]),"popLayout"===f&&(t=(0,r.jsx)(u,{isPresent:s,children:t})),(0,r.jsx)(n.t.Provider,{value:v,children:t})};function m(){return new Map}var f=o(75601);let p=e=>e.key||"";function h(e){let t=[];return a.Children.forEach(e,e=>{(0,a.isValidElement)(e)&&t.push(e)}),t}var g=o(86553);let v=e=>{let{children:t,custom:o,initial:n=!0,onExitComplete:l,presenceAffectsLayout:c=!0,mode:u="sync",propagate:m=!1}=e,[v,_]=(0,f.xQ)(m),x=(0,a.useMemo)(()=>h(t),[t]),b=m&&!v?[]:x.map(p),y=(0,a.useRef)(!0),k=(0,a.useRef)(x),w=(0,i.M)(()=>new Map),[A,R]=(0,a.useState)(x),[S,B]=(0,a.useState)(x);(0,g.E)(()=>{y.current=!1,k.current=x;for(let e=0;e<S.length;e++){let t=p(S[e]);b.includes(t)?w.delete(t):!0!==w.get(t)&&w.set(t,!1)}},[S,b.length,b.join("-")]);let C=[];if(x!==A){let e=[...x];for(let t=0;t<S.length;t++){let o=S[t],r=p(o);b.includes(r)||(e.splice(t,0,o),C.push(o))}"wait"===u&&C.length&&(e=C),B(h(e)),R(x);return}let{forceRender:U}=(0,a.useContext)(s.L);return(0,r.jsx)(r.Fragment,{children:S.map(e=>{let t=p(e),a=(!m||!!v)&&(x===S||b.includes(t));return(0,r.jsx)(d,{isPresent:a,initial:(!y.current||!!n)&&void 0,custom:a?void 0:o,presenceAffectsLayout:c,mode:u,onExitComplete:a?void 0:()=>{if(!w.has(t))return;w.set(t,!0);let e=!0;w.forEach(t=>{t||(e=!1)}),e&&(null==U||U(),B(k.current),m&&(null==_||_()),l&&l())},children:e},t)})})}},74570:(e,t,o)=>{o.d(t,{W:()=>i});var r=o(12115),a=o(91037);let s={some:0,all:1};function i(e,{root:t,margin:o,amount:n,once:l=!1}={}){let[c,u]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{if(!e.current||l&&c)return;let r={root:t&&t.current||void 0,margin:o,amount:n};return function(e,t,{root:o,margin:r,amount:i="some"}={}){let n=(0,a.KJ)(e),l=new WeakMap,c=new IntersectionObserver(e=>{e.forEach(e=>{let o=l.get(e.target);if(!!o!==e.isIntersecting)if(e.isIntersecting){let o=t(e);"function"==typeof o?l.set(e.target,o):c.unobserve(e.target)}else"function"==typeof o&&(o(e),l.delete(e.target))})},{root:o,rootMargin:r,threshold:"number"==typeof i?i:s[i]});return n.forEach(e=>c.observe(e)),()=>c.disconnect()}(e.current,()=>(u(!0),l?void 0:()=>u(!1)),r)},[t,e,o,l,n]),c}},75159:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("list-checks",[["path",{d:"M13 5h8",key:"a7qcls"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}]])},79974:(e,t,o)=>{o.d(t,{A:()=>n});var r,a=o(61409),s=o(86902);function i(e,t){return[(0,a.gn)(t)*(0,a.F8)(e),(0,a.F8)(t)]}function n(){return(0,s.A)(i).scale(249.5).clipAngle(90+a.Ni)}r=a.qR,i.invert=function(e,t){var o=(0,a.RZ)(e*e+t*t),s=r(o),i=(0,a.F8)(s),n=(0,a.gn)(s);return[(0,a.FP)(e*i,o*n),(0,a.qR)(o&&t*i/o)]}},92077:(e,t,o)=>{o.d(t,{tH:()=>p});var r=o(12115),a=o(62441),s=o(23844),i=o(36633),n=o(79885),l=o(11839);let c={maxColorCount:5,maxSpots:4},u=`#version 300 es
precision lowp float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colors[${c.maxColorCount}];
uniform float u_colorsCount;
uniform float u_roundness;
uniform float u_thickness;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_aspectRatio;
uniform float u_softness;
uniform float u_intensity;
uniform float u_bloom;
uniform float u_spotSize;
uniform float u_spots;
uniform float u_pulse;
uniform float u_smoke;
uniform float u_smokeSize;

uniform sampler2D u_noiseTexture;

in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_patternUV;

out vec4 fragColor;

${l.ES}

float beat(float time) {
  float first = pow(abs(sin(time * TWO_PI)), 10.);
  float second = pow(abs(sin((time - .15) * TWO_PI)), 10.);

  return clamp(first + 0.6 * second, 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float roundedBox(vec2 uv, vec2 halfSize, float distance, float cornerDistance, float thickness, float softness) {
  float borderDistance = abs(distance);
  float aa = 2. * fwidth(distance);
  float border = 1. - sst(min(mix(thickness, -thickness, softness), thickness + aa), max(mix(thickness, -thickness, softness), thickness + aa), borderDistance);
  float cornerFadeCircles = 0.;
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv + halfSize) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(-halfSize.x, halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - vec2(halfSize.x, -halfSize.y)) / thickness)));
  cornerFadeCircles = mix(1., cornerFadeCircles, sst(0., 1., length((uv - halfSize) / thickness)));
  aa = fwidth(cornerDistance);
  float cornerFade = sst(0., mix(aa, thickness, softness), cornerDistance);
  cornerFade *= cornerFadeCircles;
  border += cornerFade;
  return border;
}

${l.CJ}

float randomG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomG(i);
  float b = randomG(i + vec2(1.0, 0.0));
  float c = randomG(i + vec2(0.0, 1.0));
  float d = randomG(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

void main() {
  const float firstFrameOffset = 109.;
  float t = 1.2 * (u_time + firstFrameOffset);

  vec2 borderUV = v_responsiveUV;
  float pulse = u_pulse * beat(.18 * u_time);

  float canvasRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 halfSize = vec2(.5);
  borderUV.x *= max(canvasRatio, 1.);
  borderUV.y /= min(canvasRatio, 1.);
  halfSize.x *= max(canvasRatio, 1.);
  halfSize.y /= min(canvasRatio, 1.);

  float mL = u_marginLeft;
  float mR = u_marginRight;
  float mT = u_marginTop;
  float mB = u_marginBottom;
  float mX = mL + mR;
  float mY = mT + mB;

  if (u_aspectRatio > 0.) {
    float shapeRatio = canvasRatio * (1. - mX) / max(1. - mY, 1e-6);
    float freeX = shapeRatio > 1. ? (1. - mX) * (1. - 1. / max(abs(shapeRatio), 1e-6)) : 0.;
    float freeY = shapeRatio < 1. ? (1. - mY) * (1. - shapeRatio) : 0.;
    mL += freeX * 0.5;
    mR += freeX * 0.5;
    mT += freeY * 0.5;
    mB += freeY * 0.5;
    mX = mL + mR;
    mY = mT + mB;
  }

  float thickness = .5 * u_thickness * min(halfSize.x, halfSize.y);

  halfSize.x *= (1. - mX);
  halfSize.y *= (1. - mY);

  vec2 centerShift = vec2(
  (mL - mR) * max(canvasRatio, 1.) * 0.5,
  (mB - mT) / min(canvasRatio, 1.) * 0.5
  );

  borderUV -= centerShift;
  halfSize -= mix(thickness, 0., u_softness);

  float radius = mix(0., min(halfSize.x, halfSize.y), u_roundness);
  vec2 d = abs(borderUV) - halfSize + radius;
  float outsideDistance = length(max(d, .0001)) - radius;
  float insideDistance = min(max(d.x, d.y), .0001);
  float cornerDistance = abs(min(max(d.x, d.y) - .45 * radius, .0));
  float distance = outsideDistance + insideDistance;

  float borderThickness = mix(thickness, 3. * thickness, u_softness);
  float border = roundedBox(borderUV, halfSize, distance, cornerDistance, borderThickness, u_softness);
  border = pow(border, 1. + u_softness);

  vec2 smokeUV = .3 * u_smokeSize * v_patternUV;
  float smoke = clamp(3. * valueNoise(2.7 * smokeUV + .5 * t), 0., 1.);
  smoke -= valueNoise(3.4 * smokeUV - .5 * t);
  float smokeThickness = thickness + .2;
  smokeThickness = min(.4, max(smokeThickness, .1));
  smoke *= roundedBox(borderUV, halfSize, distance, cornerDistance, smokeThickness, 1.);
  smoke = 30. * smoke * smoke;
  smoke *= mix(0., .5, pow(u_smoke, 2.));
  smoke *= mix(1., pulse, u_pulse);
  smoke = clamp(smoke, 0., 1.);
  border += smoke;

  border = clamp(border, 0., 1.);

  vec3 blendColor = vec3(0.);
  float blendAlpha = 0.;
  vec3 addColor = vec3(0.);
  float addAlpha = 0.;

  float bloom = 4. * u_bloom;
  float intensity = 1. + (1. + 4. * u_softness) * u_intensity;

  float angle = atan(borderUV.y, borderUV.x) / TWO_PI;

  for (int colorIdx = 0; colorIdx < ${c.maxColorCount}; colorIdx++) {
    if (colorIdx >= int(u_colorsCount)) break;
    float colorIdxF = float(colorIdx);

    vec3 c = u_colors[colorIdx].rgb * u_colors[colorIdx].a;
    float a = u_colors[colorIdx].a;

    for (int spotIdx = 0; spotIdx < ${c.maxSpots}; spotIdx++) {
      if (spotIdx >= int(u_spots)) break;
      float spotIdxF = float(spotIdx);

      vec2 randVal = randomGB(vec2(spotIdxF * 10. + 2., 40. + colorIdxF));

      float time = (.1 + .15 * abs(sin(spotIdxF * (2. + colorIdxF)) * cos(spotIdxF * (2. + 2.5 * colorIdxF)))) * t + randVal.x * 3.;
      time *= mix(1., -1., step(.5, randVal.y));

      float mask = .5 + .5 * mix(
      sin(t + spotIdxF * (5. - 1.5 * colorIdxF)),
      cos(t + spotIdxF * (3. + 1.3 * colorIdxF)),
      step(mod(colorIdxF, 2.), .5)
      );

      float p = clamp(2. * u_pulse - randVal.x, 0., 1.);
      mask = mix(mask, pulse, p);

      float atg1 = fract(angle + time);
      float spotSize = .05 + .6 * pow(u_spotSize, 2.) + .05 * randVal.x;
      spotSize = mix(spotSize, .1, p);
      float sector = sst(.5 - spotSize, .5, atg1) * (1. - sst(.5, .5 + spotSize, atg1));

      sector *= mask;
      sector *= border;
      sector *= intensity;
      sector = clamp(sector, 0., 1.);

      vec3 srcColor = c * sector;
      float srcAlpha = a * sector;

      blendColor += ((1. - blendAlpha) * srcColor);
      blendAlpha = blendAlpha + (1. - blendAlpha) * srcAlpha;
      addColor += srcColor;
      addAlpha += srcAlpha;
    }
  }

  vec3 accumColor = mix(blendColor, addColor, bloom);
  float accumAlpha = mix(blendAlpha, addAlpha, bloom);
  accumAlpha = clamp(accumAlpha, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  vec3 color = accumColor + (1. - accumAlpha) * bgColor;
  float opacity = accumAlpha + (1. - accumAlpha) * u_colorBack.a;

  ${l.Km}

  fragColor = vec4(color, opacity);
}`,d={auto:0,square:1};var m=o(95155);let f={name:"Default",params:{...s.J7,speed:1,frame:0,scale:.6,colorBack:"#000000",colors:["#0dc1fd","#d915ef","#ff3f2ecc"],roundness:.25,thickness:.1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,aspectRatio:"auto",softness:.75,intensity:.2,bloom:.25,spots:5,spotSize:.5,pulse:.25,smoke:.3,smokeSize:.6}};s.J7,s.J7,s.J7;let p=(0,r.memo)(function({speed:e=f.params.speed,frame:t=f.params.frame,colors:o=f.params.colors,colorBack:r=f.params.colorBack,roundness:l=f.params.roundness,thickness:c=f.params.thickness,aspectRatio:p=f.params.aspectRatio,softness:h=f.params.softness,bloom:g=f.params.bloom,intensity:v=f.params.intensity,spots:_=f.params.spots,spotSize:x=f.params.spotSize,pulse:b=f.params.pulse,smoke:y=f.params.smoke,smokeSize:k=f.params.smokeSize,margin:w,marginLeft:A=w??f.params.marginLeft,marginRight:R=w??f.params.marginRight,marginTop:S=w??f.params.marginTop,marginBottom:B=w??f.params.marginBottom,fit:C=f.params.fit,rotation:U=f.params.rotation,scale:I=f.params.scale,originX:V=f.params.originX,originY:F=f.params.originY,offsetX:z=f.params.offsetX,offsetY:T=f.params.offsetY,worldWidth:E=f.params.worldWidth,worldHeight:M=f.params.worldHeight,...L}){let P={u_colorBack:(0,i.G)(r),u_colors:o.map(i.G),u_colorsCount:o.length,u_roundness:l,u_thickness:c,u_marginLeft:A,u_marginRight:R,u_marginTop:S,u_marginBottom:B,u_aspectRatio:d[p],u_softness:h,u_intensity:v,u_bloom:g,u_spots:_,u_spotSize:x,u_pulse:b,u_smoke:y,u_smokeSize:k,u_noiseTexture:(0,n.R)(),u_fit:s.Tk[C],u_rotation:U,u_scale:I,u_offsetX:z,u_offsetY:T,u_originX:V,u_originY:F,u_worldWidth:E,u_worldHeight:M};return(0,m.jsx)(a.f,{...L,speed:e,frame:t,fragmentShader:u,uniforms:P})},function(e,t){for(let o in e){if("colors"===o){let o=Array.isArray(e.colors),r=Array.isArray(t.colors);if(!o||!r){if(!1===Object.is(e.colors,t.colors))return!1;continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((e,o)=>e===t.colors?.[o]))return!1;continue}if(!1===Object.is(e[o],t[o]))return!1}return!0})},94684:(e,t,o)=>{o.d(t,{A:()=>r});let r=(0,o(71847).A)("github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]])}}]);