"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6666],{15239:(e,o,t)=>{t.d(o,{default:()=>s.a});var a=t(54652),s=t.n(a)},41407:(e,o,t)=>{t.d(o,{I:()=>n});var a=t(12115),s=t(98662),r=t(14741);function n(){r.r.current||(0,s.U)();let[e]=(0,a.useState)(r.O.current);return e}},54652:(e,o,t)=>{Object.defineProperty(o,"__esModule",{value:!0}),!function(e,o){for(var t in o)Object.defineProperty(e,t,{enumerable:!0,get:o[t]})}(o,{default:function(){return l},getImageProps:function(){return i}});let a=t(28140),s=t(75040),r=t(81356),n=a._(t(71124));function i(e){let{props:o}=(0,s.getImgProps)(e,{defaultLoader:n.default,imgConf:{deviceSizes:[640,750,828,1080,1200,1920],imageSizes:[16,32,48,64,96,128,256,384],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1}});for(let[e,t]of Object.entries(o))void 0===t&&delete o[e];return{props:o}}let l=r.Image},71408:(e,o,t)=>{t.d(o,{N:()=>_});var a=t(95155),s=t(12115),r=t(60296),n=t(94416),i=t(59686),l=t(53127);class c extends s.Component{getSnapshotBeforeUpdate(e){let o=this.props.childRef.current;if(o&&e.isPresent&&!this.props.isPresent){let e=this.props.sizeRef.current;e.height=o.offsetHeight||0,e.width=o.offsetWidth||0,e.top=o.offsetTop,e.left=o.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function m(e){let{children:o,isPresent:t}=e,r=(0,s.useId)(),n=(0,s.useRef)(null),i=(0,s.useRef)({width:0,height:0,top:0,left:0}),{nonce:m}=(0,s.useContext)(l.Q);return(0,s.useInsertionEffect)(()=>{let{width:e,height:o,top:a,left:s}=i.current;if(t||!n.current||!e||!o)return;n.current.dataset.motionPopId=r;let l=document.createElement("style");return m&&(l.nonce=m),document.head.appendChild(l),l.sheet&&l.sheet.insertRule('\n          [data-motion-pop-id="'.concat(r,'"] {\n            position: absolute !important;\n            width: ').concat(e,"px !important;\n            height: ").concat(o,"px !important;\n            top: ").concat(a,"px !important;\n            left: ").concat(s,"px !important;\n          }\n        ")),()=>{document.head.removeChild(l)}},[t]),(0,a.jsx)(c,{isPresent:t,childRef:n,sizeRef:i,children:s.cloneElement(o,{ref:n})})}let f=e=>{let{children:o,initial:t,isPresent:r,onExitComplete:l,custom:c,presenceAffectsLayout:f,mode:d}=e,p=(0,n.M)(u),h=(0,s.useId)(),x=(0,s.useCallback)(e=>{for(let o of(p.set(e,!0),p.values()))if(!o)return;l&&l()},[p,l]),_=(0,s.useMemo)(()=>({id:h,initial:t,isPresent:r,custom:c,onExitComplete:x,register:e=>(p.set(e,!1),()=>p.delete(e))}),f?[Math.random(),x]:[r,x]);return(0,s.useMemo)(()=>{p.forEach((e,o)=>p.set(o,!1))},[r]),s.useEffect(()=>{r||p.size||!l||l()},[r]),"popLayout"===d&&(o=(0,a.jsx)(m,{isPresent:r,children:o})),(0,a.jsx)(i.t.Provider,{value:_,children:o})};function u(){return new Map}var d=t(75601);let p=e=>e.key||"";function h(e){let o=[];return s.Children.forEach(e,e=>{(0,s.isValidElement)(e)&&o.push(e)}),o}var x=t(86553);let _=e=>{let{children:o,custom:t,initial:i=!0,onExitComplete:l,presenceAffectsLayout:c=!0,mode:m="sync",propagate:u=!1}=e,[_,v]=(0,d.xQ)(u),g=(0,s.useMemo)(()=>h(o),[o]),k=u&&!_?[]:g.map(p),b=(0,s.useRef)(!0),S=(0,s.useRef)(g),C=(0,n.M)(()=>new Map),[z,R]=(0,s.useState)(g),[I,y]=(0,s.useState)(g);(0,x.E)(()=>{b.current=!1,S.current=g;for(let e=0;e<I.length;e++){let o=p(I[e]);k.includes(o)?C.delete(o):!0!==C.get(o)&&C.set(o,!1)}},[I,k.length,k.join("-")]);let F=[];if(g!==z){let e=[...g];for(let o=0;o<I.length;o++){let t=I[o],a=p(t);k.includes(a)||(e.splice(o,0,t),F.push(t))}"wait"===m&&F.length&&(e=F),y(h(e)),R(g);return}let{forceRender:B}=(0,s.useContext)(r.L);return(0,a.jsx)(a.Fragment,{children:I.map(e=>{let o=p(e),s=(!u||!!_)&&(g===I||k.includes(o));return(0,a.jsx)(f,{isPresent:s,initial:(!b.current||!!i)&&void 0,custom:s?void 0:t,presenceAffectsLayout:c,mode:m,onExitComplete:s?void 0:()=>{if(!C.has(o))return;C.set(o,!0);let e=!0;C.forEach(o=>{o||(e=!1)}),e&&(null==B||B(),y(S.current),u&&(null==v||v()),l&&l())},children:e},o)})})}},92077:(e,o,t)=>{t.d(o,{tH:()=>p});var a=t(12115),s=t(62441),r=t(23844),n=t(36633),i=t(79885),l=t(11839);let c={maxColorCount:5,maxSpots:4},m=`#version 300 es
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
}`,f={auto:0,square:1};var u=t(95155);let d={name:"Default",params:{...r.J7,speed:1,frame:0,scale:.6,colorBack:"#000000",colors:["#0dc1fd","#d915ef","#ff3f2ecc"],roundness:.25,thickness:.1,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,aspectRatio:"auto",softness:.75,intensity:.2,bloom:.25,spots:5,spotSize:.5,pulse:.25,smoke:.3,smokeSize:.6}};r.J7,r.J7,r.J7;let p=(0,a.memo)(function({speed:e=d.params.speed,frame:o=d.params.frame,colors:t=d.params.colors,colorBack:a=d.params.colorBack,roundness:l=d.params.roundness,thickness:c=d.params.thickness,aspectRatio:p=d.params.aspectRatio,softness:h=d.params.softness,bloom:x=d.params.bloom,intensity:_=d.params.intensity,spots:v=d.params.spots,spotSize:g=d.params.spotSize,pulse:k=d.params.pulse,smoke:b=d.params.smoke,smokeSize:S=d.params.smokeSize,margin:C,marginLeft:z=C??d.params.marginLeft,marginRight:R=C??d.params.marginRight,marginTop:I=C??d.params.marginTop,marginBottom:y=C??d.params.marginBottom,fit:F=d.params.fit,rotation:B=d.params.rotation,scale:A=d.params.scale,originX:T=d.params.originX,originY:V=d.params.originY,offsetX:w=d.params.offsetX,offsetY:U=d.params.offsetY,worldWidth:D=d.params.worldWidth,worldHeight:L=d.params.worldHeight,...E}){let P={u_colorBack:(0,n.G)(a),u_colors:t.map(n.G),u_colorsCount:t.length,u_roundness:l,u_thickness:c,u_marginLeft:z,u_marginRight:R,u_marginTop:I,u_marginBottom:y,u_aspectRatio:f[p],u_softness:h,u_intensity:_,u_bloom:x,u_spots:v,u_spotSize:g,u_pulse:k,u_smoke:b,u_smokeSize:S,u_noiseTexture:(0,i.R)(),u_fit:r.Tk[F],u_rotation:B,u_scale:A,u_offsetX:w,u_offsetY:U,u_originX:T,u_originY:V,u_worldWidth:D,u_worldHeight:L};return(0,u.jsx)(s.f,{...E,speed:e,frame:o,fragmentShader:m,uniforms:P})},function(e,o){for(let t in e){if("colors"===t){let t=Array.isArray(e.colors),a=Array.isArray(o.colors);if(!t||!a){if(!1===Object.is(e.colors,o.colors))return!1;continue}if(e.colors?.length!==o.colors?.length||!e.colors?.every((e,t)=>e===o.colors?.[t]))return!1;continue}if(!1===Object.is(e[t],o[t]))return!1}return!0})}}]);