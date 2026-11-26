"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[6350],{26350:(e,t,a)=>{a.d(t,{YM:()=>tL});var r=a(95155),o=a(12115);function i(e){let t=e.replace("#","");(3===t.length||4===t.length)&&(t=t.split("").map(e=>e+e).join(""));let a=t.length>=8?parseInt(t.slice(6,8),16)/255:1;return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,a]}function n(e,t,a){e/=255;let r=Math.max(e,t/=255,a/=255),o=r-Math.min(e,t,a),i=0;return 0!==o&&(i=(r===e?((t-a)/o+6)%6:r===t?(a-e)/o+2:(e-t)/o+4)/6),[i,0===r?0:o/r,r]}function l(e,t,a){let r=Math.floor(6*e),o=6*e-r,i=a*(1-t),n=a*(1-o*t),l=a*(1-(1-o)*t),s=0,u=0,c=0;switch(r%6){case 0:s=a,u=l,c=i;break;case 1:s=n,u=a,c=i;break;case 2:s=i,u=a,c=l;break;case 3:s=i,u=n,c=a;break;case 4:s=l,u=i,c=a;break;case 5:s=a,u=i,c=n}return[Math.round(255*s),Math.round(255*u),Math.round(255*c)]}let s={colorBack:"#00000000",speed:1,repetition:1.5,softness:.05,shiftRed:.3,shiftBlue:.3,distortion:.1,contour:.4,angle:90,shape:0,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0,fit:1},u={name:"chromatic",modes:{dark:{...s,colorTint:"#88ccff2e",shiftRed:.75,shiftBlue:.75,repetition:2,softness:.09,shaderOpacity:1},light:{...s,colorTint:"#66b0ff99",shiftRed:.6,shiftBlue:.6,shaderOpacity:1}}},c={chromatic:u,silver:{name:"silver",modes:{dark:{...s,colorTint:"#ffffff66",shaderOpacity:.88},light:{...s,colorTint:"#ffffff40",shaderOpacity:1}}},gold:{name:"gold",modes:{dark:{...s,colorTint:"#ffcc55cc",speed:.85,shaderOpacity:.92},light:{...s,colorTint:"#f7d488aa",shaderOpacity:1}}}},d=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,h=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,f=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,m=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,p=`#version 300 es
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

${d}
${h}
${m}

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
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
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

  ${f}

  fragColor = vec4(color, opacity);
}
`,g=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;function x(e,t,a){let r=e.createShader(t);if(!r)throw Error("metal-fx: gl.createShader returned null");if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`metal-fx: shader compile failed: ${t??"(no info log)"}`)}return r}let v=null,w=null,b=null,y=["u_resolution","u_time","u_pixelRatio","u_colorBack","u_colorTint","u_repetition","u_softness","u_shiftRed","u_shiftBlue","u_distortion","u_contour","u_angle","u_shape","u_isImage","u_image","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_imageAspectRatio"];function M(e){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let t=x(e,e.VERTEX_SHADER,g),a=x(e,e.FRAGMENT_SHADER,p),r=function(e,t,a){let r=e.createProgram();if(!r)throw Error("metal-fx: gl.createProgram returned null");if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),Error(`metal-fx: program link failed: ${t??"(no info log)"}`)}return r}(e,t,a);e.useProgram(r);let o=e.createBuffer();if(!o)throw Error("metal-fx: gl.createBuffer returned null");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let i=e.getAttribLocation(r,"a_position");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let n={};for(let t of y)n[t]=e.getUniformLocation(r,t);let l=e.createTexture();return l&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n.u_image&&e.uniform1i(n.u_image,0)),{program:r,buffer:o,uniforms:n,dummyTexture:l}}function _(){let e,t;if(v)return v;let a=Math.min(2,"u">typeof window&&window.devicePixelRatio||1),r=Math.round(96*a),o="u">typeof OffscreenCanvas;if(o)t=(e=new OffscreenCanvas(r,r)).getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});else{let a=document.createElement("canvas");a.width=r,a.height=r,t=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0}),e=a}if(!t)throw Error("metal-fx: WebGL2 not supported");let{program:i,buffer:n,uniforms:l,dummyTexture:s}=M(t);return e.addEventListener("webglcontextlost",e=>{e.preventDefault(),v&&(v.contextLost=!0)},!1),e.addEventListener("webglcontextrestored",()=>{if(!v)return;let e=M(v.gl);v.program=e.program,v.buffer=e.buffer,v.uniforms=e.uniforms,v.dummyTexture=e.dummyTexture,v.presetDirty=!0,v.contextLost=!1,null==b||b()},!1),v={glCanvas:e,gl:t,program:i,buffer:n,uniforms:l,dummyTexture:s,preset:c.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:o,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:a,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(r*r*4),glowPixelsW:r,glowPixelsH:r}}let R=0,k={bx:0,by:0};function T(e,t,a){if(!v)return k.bx=0,k.by=0,k;let{glCanvas:r}=v,o=r.width,i=r.height,n=e.dpr,l=e.cssWidth*n,s=e.cssHeight*n,u=o/(140*n)*l/e.shaderScale,c=i/(40*n)*s/e.shaderScale;u>o&&(u=o),c>i&&(c=i);let d=(i-c)/2,h=(o-u)/2+t/e.cssWidth*u,f=d+a/e.cssHeight*c;return k.bx=Math.round(h),k.by=Math.round(i-1-f),k}let C={r:0,g:0,b:0,lum:0,count:0};function S(e,t,a,r,o,i){let n=Math.max(1,0|i),l=Math.max(0,r-n),s=Math.min(t,r+n+1),u=Math.max(0,o-n),c=Math.min(a,o+n+1);C.r=0,C.g=0,C.b=0,C.lum=0,C.count=0;for(let a=u;a<c;a++){let r=a*t;for(let t=l;t<s;t++){let a=(r+t)*4;C.r+=e[a],C.g+=e[a+1],C.b+=e[a+2],C.lum+=(.2126*e[a]+.7152*e[a+1]+.0722*e[a+2])/255,C.count++}}return C}let O={r:255,g:255,b:255};function B(e,t,a,r){if(!v)return 0;let o=T(e,t,a),i=S(v.glowPixels,v.glowPixelsW,v.glowPixelsH,o.bx,o.by,r);return i.count>0?i.lum/i.count:0}function E(e,t,a,r){if(!v)return O.r=255,O.g=255,O.b=255,O;let o=T(e,t,a),i=S(v.glowPixels,v.glowPixelsW,v.glowPixelsH,o.bx,o.by,r);return 0===i.count?(O.r=255,O.g=255,O.b=255):(O.r=i.r/i.count,O.g=i.g/i.count,O.b=i.b/i.count),O}let A={x:0,y:0};function I(e=512){return{xy:new Float32Array(2*e),n:0}}function F(e,t,a,r,o,i,n=I()){o=Math.max(0,Math.min(o,Math.min(a,r)/2));let l=60+Math.ceil(2*(a+r)/1.5)+8;n.xy.length<2*l&&(n.xy=new Float32Array(2*l));let s=n.xy,u=0,c=(e,t)=>{i?(i(e,t,A),s[2*u]=A.x,s[2*u+1]=A.y):(s[2*u]=e,s[2*u+1]=t),u++},d=(e,t,a,r)=>{let o=Math.max(1,Math.ceil(Math.hypot(a-e,r-t)/1.5));for(let i=0;i<o;i++){let n=i/o;c(e+(a-e)*n,t+(r-t)*n)}},h=(e,t,a,r)=>{for(let i=0;i<=14;i++){let n=a+i/14*(r-a);c(e+o*Math.cos(n),t+o*Math.sin(n))}};return d(e+o,t,e+a-o,t),h(e+a-o,t+o,-Math.PI/2,0),d(e+a,t+o,e+a,t+r-o),h(e+a-o,t+r-o,0,Math.PI/2),d(e+a-o,t+r,e+o,t+r),h(e+o,t+r-o,Math.PI/2,Math.PI),d(e,t+r-o,e,t+o),h(e+o,t+o,Math.PI,1.5*Math.PI),n.n=u,n}function P(e,t){let a=!1;void 0!==t.mask&&(e.mask=t.mask),void 0!==t.cssWidth&&t.cssWidth!==e.cssWidth&&(e.cssWidth=t.cssWidth,a=!0),void 0!==t.cssHeight&&t.cssHeight!==e.cssHeight&&(e.cssHeight=t.cssHeight,a=!0),void 0!==t.cornerRadius&&(e.cornerRadius=t.cornerRadius),void 0!==t.scale&&(e.scale=t.scale),void 0!==t.kind&&t.kind!==e.kind&&(e.kind=t.kind,void 0===t.shaderScale&&(e.shaderScale=("circle"===t.kind?1.3:1.6)*e.scale),void 0===t.ringCssPx&&(e.ringCssPx=("circle"===t.kind?2:1)*e.scale)),void 0!==t.shaderScale&&(e.shaderScale=t.shaderScale),void 0!==t.ringCssPx&&(e.ringCssPx=t.ringCssPx),void 0!==t.opacityMul&&(e.opacityMul=t.opacityMul),void 0!==t.glowGain&&(e.glowGain=t.glowGain),void 0!==t.paused&&t.paused!==e.paused&&(e.paused=t.paused,t.paused?W(e):e.frozen=null,t.paused||!v||0!==v.rafId||null!==v.pausedAtMs||v.contextLost||$()),a&&z(e)}b=()=>{v&&v.instances.size>0&&null===v.pausedAtMs&&$()},"u">typeof document&&document.addEventListener("visibilitychange",()=>{!v||null!==v.pausedAtMs||v.contextLost||(document.hidden?X():v.instances.size>0&&$())});let U=null;function L(e,t){U&&v&&e.visible&&!e.paused&&v.glowQueue.includes(e)&&(e.glowFast=!!U(e,t))}function z(e){e.dpr="u">typeof window&&window.devicePixelRatio||1;let t=e.overscan,a=Math.max(1,Math.round((e.cssWidth+2*t)*e.dpr)),r=Math.max(1,Math.round((e.cssHeight+2*t)*e.dpr));e.canvas.width!==a&&(e.canvas.width=a),e.canvas.height!==r&&(e.canvas.height=r);let o=e.canvas.style;t>0?(o.left=`${-t}px`,o.top=`${-t}px`,o.width=`calc(100% + ${2*t}px)`,o.height=`calc(100% + ${2*t}px)`,o.borderRadius="0"):""!==o.left&&(o.left="",o.top="",o.width="100%",o.height="100%",o.borderRadius="")}let V=I();function N(e,t,a,r,o,i,n,l){let{xy:s,n:u}=F(t,a,r,o,i,n,V);e.beginPath();for(let t=0;t<u;t++)0===t?e.moveTo(s[0]*l,s[1]*l):e.lineTo(s[2*t]*l,s[2*t+1]*l);e.closePath()}function W(e){if(!v)return null;let t=v.frameBitmap??v.glCanvas,a=v.glCanvas.width,r=v.glCanvas.height;if(a<1||r<1)return null;let o=e.frozen;o||(e.frozen=o=document.createElement("canvas")),(o.width!==a||o.height!==r)&&(o.width=a,o.height=r);let i=o.getContext("2d");return i?(i.clearRect(0,0,a,r),i.drawImage(t,0,0),o):(e.frozen=null,null)}function D(e){var t,a;if(!v)return;let r=(e.paused?e.frozen??W(e):null)??v.frameBitmap??v.glCanvas,o=e.dpr,i=e.canvas.width,n=e.canvas.height;if(i<1||n<1)return;let l=Math.max(1,Math.round(e.cssWidth*o)),s=Math.max(1,Math.round(e.cssHeight*o)),u=e.overscan*o,c=r.width,d=r.height,h=140*o,f=40*o,m=c/h*l/e.shaderScale,p=d/f*s/e.shaderScale;m>c&&(m=c),p>d&&(p=d);let g=Math.max(0,(c-m)/2),x=Math.max(0,(d-p)/2),w=e.opacityMul*v.preset.shaderOpacity,b=e.ctx;b.clearRect(0,0,i,n);let y=e.deform;if(e.mask){if(w<1&&(b.globalAlpha=w),b.drawImage(r,g,x,m,p,0,0,i,n),w<1&&(b.globalAlpha=1),e.wantRaw){let t=e.rawCanvas;t||(e.rawCanvas=t=document.createElement("canvas")),(t.width!==i||t.height!==n)&&(t.width=i,t.height=n);let a=t.getContext("2d");a&&(a.clearRect(0,0,i,n),a.drawImage(e.canvas,0,0))}b.save(),b.globalCompositeOperation="destination-in",b.fillStyle="#000",e.mask(b,i,n,o),b.restore(),b.globalCompositeOperation="source-over"}else if(y){let t=e.cssWidth,a=e.cssHeight,h=e.cornerRadius,f=e.ringCssPx,g=e.deformLayers;b.save(),b.translate(u,u);let x=l/m,v=s/p,M=Math.min(c,m*(l+2*u)/l),_=Math.min(d,p*(s+2*u)/s),R=Math.max(0,(c-M)/2),k=Math.max(0,(d-_)/2),T=M*x,C=_*v;if(w<1&&(b.globalAlpha=w),b.drawImage(r,R,k,M,_,l/2-T/2,s/2-C/2,T,C),w<1&&(b.globalAlpha=1),b.globalCompositeOperation="destination-in",N(b,0,0,t,a,h,y,o),b.fillStyle="#000",b.fill(),b.globalCompositeOperation="destination-out",N(b,f,f,t-2*f,a-2*f,Math.max(0,h-f),y,o),b.fill(),e.wantRing){let c=e.ringCanvas;c||(e.ringCanvas=c=document.createElement("canvas")),(c.width!==i||c.height!==n)&&(c.width=i,c.height=n);let d=c.getContext("2d");d&&(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,i,n),d.translate(u,u),w<1&&(d.globalAlpha=w),d.drawImage(r,R,k,M,_,l/2-T/2,s/2-C/2,T,C),d.globalAlpha=1,d.globalCompositeOperation="destination-out",N(d,f,f,t-2*f,a-2*f,Math.max(0,h-f),y,o),d.fillStyle="#000",d.fill(),d.globalCompositeOperation="source-over",d.setTransform(1,0,0,1,0,0))}if(null!=g&&g.hairline){let e=g.hairline;b.globalCompositeOperation="destination-over",N(b,e.inset,e.inset,t-2*e.inset,a-2*e.inset,Math.max(0,h-e.inset),y,o),b.lineWidth=e.width*o,b.strokeStyle=e.color,b.stroke()}if(null!=g&&g.fill&&(b.globalCompositeOperation="destination-over",N(b,0,0,t,a,h,y,o),b.fillStyle=g.fill,b.fill()),null!=g&&g.rim){let e=g.rim;b.globalCompositeOperation="source-over",b.save(),N(b,0,0,t,a,h,y,o),b.clip();let r=e.inset+e.width/2;N(b,r,r,t-2*r,a-2*r,Math.max(0,h-r),y,o),b.lineWidth=e.width*o,b.strokeStyle=e.color,b.stroke(),b.restore()}b.restore(),b.globalCompositeOperation="source-over"}else w<1&&(b.globalAlpha=w),b.drawImage(r,g,x,m,p,0,0,i,n),w<1&&(b.globalAlpha=1),function(e){let{ctx:t,dpr:a,canvas:r}=e,o=e.ringCssPx*a,i=r.width,n=r.height,l=Math.max(0,(e.cornerRadius-e.ringCssPx)*a);t.save(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.beginPath(),t.roundRect(o,o,i-2*o,n-2*o,l),t.fill(),t.restore()}(e);if(null==(t=e.onComposite)||t.call(e),e.onFirstCopy){let t=e.onFirstCopy;e.onFirstCopy=void 0,t()}null==(a=e.onAfterFrame)||a.call(e)}let H=0;function G(e){var t;if(!v)return;if(v.contextLost){v.rafId=0;return}let a=!1;for(let e of v.instances)if(e.visible&&(!e.paused||!e.everCopied)){a=!0;break}if(!a){v.rafId=0;return}if(v.rafId=requestAnimationFrame(G),e-H<66){if(U)for(let t of v.glowQueue)t.glowFast&&t.visible&&!t.paused&&(t.glowFast=!!U(t,e));return}for(let a of(H=e,function(e){if(!v)return;let{gl:t,uniforms:a,preset:r,glCanvas:o}=v,n=(e-v.startMs-v.pausedMs)/1e3*r.speed;t.viewport(0,0,o.width,o.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),v.presetDirty&&function(){if(!v)return;let{gl:e,uniforms:t,preset:a,glCanvas:r,dpr:o}=v;t.u_resolution&&e.uniform2f(t.u_resolution,r.width,r.height),t.u_pixelRatio&&e.uniform1f(t.u_pixelRatio,o),t.u_colorBack&&e.uniform4fv(t.u_colorBack,i(a.colorBack)),t.u_colorTint&&e.uniform4fv(t.u_colorTint,i(a.colorTint)),t.u_repetition&&e.uniform1f(t.u_repetition,a.repetition),t.u_softness&&e.uniform1f(t.u_softness,a.softness),t.u_shiftRed&&e.uniform1f(t.u_shiftRed,a.shiftRed),t.u_shiftBlue&&e.uniform1f(t.u_shiftBlue,a.shiftBlue),t.u_distortion&&e.uniform1f(t.u_distortion,a.distortion),t.u_contour&&e.uniform1f(t.u_contour,a.contour),t.u_angle&&e.uniform1f(t.u_angle,a.angle),t.u_shape&&e.uniform1f(t.u_shape,a.shape),t.u_isImage&&e.uniform1i(t.u_isImage,0),t.u_imageAspectRatio&&e.uniform1f(t.u_imageAspectRatio,1),t.u_originX&&e.uniform1f(t.u_originX,a.originX),t.u_originY&&e.uniform1f(t.u_originY,a.originY),t.u_worldWidth&&e.uniform1f(t.u_worldWidth,a.worldWidth),t.u_worldHeight&&e.uniform1f(t.u_worldHeight,a.worldHeight),t.u_fit&&e.uniform1f(t.u_fit,a.fit),t.u_scale&&e.uniform1f(t.u_scale,a.scale),t.u_rotation&&e.uniform1f(t.u_rotation,a.rotation),t.u_offsetX&&e.uniform1f(t.u_offsetX,a.offsetX),t.u_offsetY&&e.uniform1f(t.u_offsetY,a.offsetY),v.presetDirty=!1}(),a.u_time&&t.uniform1f(a.u_time,n),t.drawArrays(t.TRIANGLES,0,6),v.frameCount++}(e),function(){if(!v)return;let e=performance.now();if(e-R<1500)return;R=e;let{gl:t,glCanvas:a}=v,r=a.width,o=a.height;(v.glowPixelsW!==r||v.glowPixelsH!==o)&&(v.glowPixelsW=r,v.glowPixelsH=o,v.glowPixels=new Uint8Array(r*o*4)),t.readPixels(0,0,r,o,t.RGBA,t.UNSIGNED_BYTE,v.glowPixels)}(),v.useOffscreen&&(null==(t=v.frameBitmap)||t.close(),v.frameBitmap=v.glCanvas.transferToImageBitmap()),v.instances))a.visible&&(a.paused&&a.everCopied||(D(a),a.everCopied=!0));if(U&&v.glowQueue.length>0&&++v.glowSkip%1==0)for(let t of v.glowQueue)t.visible&&!t.paused&&(t.glowFast=!!U(t,e))}function $(){v&&0===v.rafId&&(v.rafId=requestAnimationFrame(G))}function X(){v&&(0!==v.rafId&&cancelAnimationFrame(v.rafId),v.rafId=0)}let Y={linear:e=>e,smoothstep:e=>e*e*(3-2*e)};function j(e,t,a,r=Y.linear){return{from:e,to:t,dur:a,ease:r,startMs:-1,val:e,done:!1}}function q(e,t){e.startMs=t,e.val=e.from,e.done=!1}function Q(e,t){if(e.done||e.startMs<0)return e.val;let a=Math.min(1,(t-e.startMs)/e.dur);return e.val=e.from+(e.to-e.from)*e.ease(a),a>=1&&(e.done=!0),e.val}let J={...Object.freeze({haloOpMul:2,extraIntensity:3.51,peakOp:.85,baseOp:.34,inset:1.5,extraOutward:1,wanderRange:15,wanderLerp:.0075,fadeRate:.00875,lumLo:.08,lumHi:.32,minDwellMs:1500,relocFadeMs:300,relocFadeOutMs:450,pointGain:2.5,haloHalfLen:7.8,extraHalfLen:9.13952/3,haloStrokeXl:26.4,haloStrokeLg:15.6,haloStrokeMd:7.2,haloStrokeSm:3,haloBlurXl:8.4,haloBlurLg:4.8,haloBlurMd:2.1,haloBlurSm:.9,haloOpXl:.385,haloOpLg:.595,haloOpMd:.7,haloOpSm:.7,extraStrokeOuter:4/3,extraStrokeCore:2/3,extraBlurOuter:2/3,extraBlurCore:.45,extraFadeR:13/3,extraOpOuter:.85})},K=new Set,Z={...Object.freeze({enabled:!0,reach:56,fadeMs:200,cursor:!0,cursorDistance:186,cursorStrength:3.35,cursorDiffuse:1.4,cursorFalloff:37,cursorDepth:.4,cursorEdge:0,cursorReach:11.5,cursorBlur:.5,cursorZoom:3,spill:!1,spillRadius:48,spillStrength:.55,spillOffset:.35,spillLumGain:.7,spillSaturation:1.3,spillInside:.5,spillBlur:0,catchLight:!1,catchFollow:.25,catchGain:1})},ee=!1,et=0,ea=0,er=0,eo=!1,ei=0,en=0,el=NaN,es=NaN,eu=0,ec=0,ed=0,eh=0,ef=null,em={d:0,nx:0,ny:0,k:1,left:0,top:0},ep={x:0,y:0},eg={r:255,g:255,b:255},ex=null,ev="",ew=-1,eb=-1,ey=!1;function eM(){return ee||performance.now(),!1}let e_=!0,eR=!1;function ek(e){e_="mouse"===e.pointerType||""===e.pointerType,eR=!1,el=eu=e.clientX,es=ec=e.clientY,eB&&eO&&(e_&&eV(el,es)||eW()),eS()}function eT(){eR=!0,eW()}function eC(){el=es=NaN,eS()}function eS(){eo&&0===ei&&(en=performance.now(),ei=requestAnimationFrame(eH))}let eO=null,eB=!1,eE=!1,eA="",eI=null,eF="",eP=/^(INPUT|TEXTAREA|SELECT)$/,eU=new WeakMap,eL=0,ez=null;function eV(e,t,a=!1){let r=performance.now();if(!a&&eE&&r-eL<12)return!0;eL=r;let o=document.elementFromPoint(e,t);if(!o)return eN(),!1;if(o===ez&&eE)return!0;ez=o;let i=eU.get(o);if(void 0===i){if(i=!function(e){let t=e;for(;t&&t!==document.body;){if(eP.test(t.tagName)||t.isContentEditable)return!0;t=t.parentElement}return!1}(o)){let e=getComputedStyle(o).cursor;i="auto"===e||"default"===e||"none"===e}eU.set(o,i)}if(!i)return eN(),!1;if(!eE){let e=document.documentElement;eA=e.style.cursor,e.style.cursor="none",eE=!0}return o!==eI&&(eI&&(eI.style.cursor=eF,eI=null,eF=""),"none"!==getComputedStyle(o).cursor&&(eI=o,eF=o.style.cursor,o.style.cursor="none")),!0}function eN(){eI&&(eI.isConnected&&(eI.style.cursor=eF),eI=null,eF=""),eE&&(document.documentElement.style.cursor=eA,eE=!1,eA=""),ez=null,eU=new WeakMap}function eW(){eN(),eO&&eB&&(eO.style.display="none",eB=!1)}function eD(){ex&&ey&&(ex.style.display="none",ex.style.opacity="0",ey=!1)}function eH(e){if(ei=0,!eo)return;let t=performance.now();try{!function(e){let t=Math.min(.05,Math.max(.001,(e-en)/1e3));en=e;let a=null,r=0,o=0;if(Z.enabled&&v&&!Number.isNaN(el)){let e=1/0,t=Math.max(1,Z.reach),i=Z.cursor&&eM()?Math.max(1,Z.cursorDistance):0,n=Math.max(t,i);for(let t of v.instances){if(!t.visible||!t.canvas.isConnected)continue;let r=t.canvas.getBoundingClientRect();if(r.width<=0)continue;let o=t.overscan,i=r.width/(t.cssWidth+2*o),l=r.left+o*i,s=r.top+o*i,u=n*i;if(el<l-u||el>l+t.cssWidth*i+u||es<s-u||es>s+t.cssHeight*i+u)continue;let c=function(e,t,a,r,o,i,n){let l="circle"===i?Math.min(a,r)/2:Math.max(0,Math.min(o,Math.min(a,r)/2)),s=a/2,u=r/2,c=Math.max(0,a/2-l),d=Math.max(0,r/2-l),h=Math.max(-c,Math.min(c,e-s)),f=Math.max(-d,Math.min(d,t-u)),m=e-s-h,p=t-u-f,g=Math.hypot(m,p);if(g>1e-6)return n.x=s+h+m/g*l,n.y=u+f+p/g*l,g-l;let x=a-e,v=r-t,w=Math.min(e,x,t,v);return w===e?(n.x=0,n.y=t):w===x?(n.x=a,n.y=t):w===t?(n.x=e,n.y=0):(n.x=e,n.y=r),-w}((el-l)/i,(es-s)/i,t.cssWidth,t.cssHeight,t.cornerRadius,t.kind,ep),d=Math.abs(c);d<=n&&d<e&&(e=d,a=t,em.d=c,em.nx=ep.x,em.ny=ep.y,em.k=i,em.left=l,em.top=s)}if(a){if(e<=t){let a=1-e/t;r=a*a*(3-2*a)}e<=i&&(o=Math.min(1,(1-e/i)*3)),a.mask&&(em.nx=a.cssWidth/2,em.ny=a.cssHeight/2,a.wantRaw=!0)}}let i=1-Math.exp(-(1e3*t)/(Math.max(1,Z.fadeMs)/3));if(ed+=(r-ed)*i,eh+=(o-eh)*i,a&&a!==ef&&(ef&&(ef.cursorLight=null,L(ef,e)),ef=a),!a&&ed<.002&&eh<.002){ed=0,eh=0,ef&&(ef.cursorLight=null,L(ef,e),ef=null),eD(),eW();return}if(ef){if(Z.catchLight){let e=ef.cursorLight??(ef.cursorLight={x:0,y:0,w:0});e.x=em.nx,e.y=em.ny,e.w=ed}else ef.cursorLight&&(ef.cursorLight=null);if(L(ef,e),Z.cursor&&eh>.002&&e_&&!eR&&!Number.isNaN(el)&&eM()&&function(){if(eO)return!0;let e=document.createElement("div");e.className="metal-fx-cursor",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483001;will-change:transform;transform-origin:0 0;display:none";let t=document.createElement("canvas");t.style.display="block",e.appendChild(t),document.body.appendChild(e);let a=t.getContext("2d"),r=document.createElement("canvas"),o=r.getContext("2d");return a&&o?(eO=e,!0):(e.remove(),!1)}()&&eV(el,es)||eW(),Z.spill){let e=function(){if(ex)return ex;let e=document.createElement("div");return e.className="metal-fx-cursor-spill",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;border-radius:50%;mix-blend-mode:plus-lighter;will-change:transform,opacity;opacity:0;display:none",document.body.appendChild(e),ex=e,e}(),t=E(ef,em.nx,em.ny,2),a=B(ef,em.nx,em.ny,3),r=Math.max(t.r,t.g,t.b)||1,o=n(255*t.r/r,255*t.g/r,255*t.b/r),[i,s,u]=l(o[0],Math.min(1,o[1]*Z.spillSaturation),1);eg.r+=(i-eg.r)*.15,eg.g+=(s-eg.g)*.15,eg.b+=(u-eg.b)*.15;let c=6*Math.round(eg.r/6),d=6*Math.round(eg.g/6),h=6*Math.round(eg.b/6),f=`radial-gradient(closest-side, rgba(${c},${d},${h},1) 0%, rgba(${c},${d},${h},0.35) 45%, rgba(${c},${d},${h},0) 100%)`;f!==ev&&(ev=f,e.style.background=f);let m=Math.max(1,Z.spillRadius*em.k);m!==ew&&(ew=m,e.style.width=`${(2*m).toFixed(1)}px`,e.style.height=`${(2*m).toFixed(1)}px`),Z.spillBlur!==eb&&(eb=Z.spillBlur,e.style.filter=Z.spillBlur>0?`blur(${Z.spillBlur}px)`:"");let p=em.left+em.nx*em.k,g=em.top+em.ny*em.k,x=eu+(p-eu)*Z.spillOffset,v=ec+(g-ec)*Z.spillOffset;e.style.transform=`translate3d(${(x-m).toFixed(2)}px,${(v-m).toFixed(2)}px,0)`;let w=Math.min(1,Math.max(0,a/.3)),b=1-Z.spillLumGain+Z.spillLumGain*w,y=em.d<0?Z.spillInside:1,M=Math.max(0,Math.min(1,Z.spillStrength*ed*b*y));ey||(e.style.display="",ey=!0),e.style.opacity=M.toFixed(3)}else eD();ei=requestAnimationFrame(eH)}}(e)}catch(e){ee=!0,eW(),eD(),ef&&(ef.cursorLight=null,ef=null),"u">typeof console&&console.warn("metal-fx: cursor light disabled after error",e);return}performance.now()-t>6?++ea>=20&&(ea=0,et=performance.now()+5e3,eW()):ea>0&&ea--}let eG=new Map;function e$(e,t,a,r){if(r<=.05)return e;let o=new Float32Array(e.length);for(let i of function(e,t){let a=Math.floor(Math.sqrt(12*e*e/3+1));a%2==0&&a--;let r=a+2,o=Math.round((12*e*e-3*a*a-4*t*a-3*t)/(-4*a-4)),i=[];for(let e=0;e<t;e++)i.push(e<o?a:r);return i}(r,3)){let r=(i-1)/2;(function(e,t,a,r,o){let i=1/(o+o+1);for(let n=0;n<r;n++){let r=n*a,l=0;for(let t=-o;t<=o;t++)l+=e[r+Math.min(a-1,Math.max(0,t))];for(let n=0;n<a;n++){t[r+n]=l*i;let s=r+Math.max(0,n-o);l+=e[r+Math.min(a-1,n+o+1)]-e[s]}}})(e,o,t,a,r),function(e,t,a,r,o){let i=1/(o+o+1);for(let n=0;n<a;n++){let l=0;for(let t=-o;t<=o;t++)l+=e[Math.min(r-1,Math.max(0,t))*a+n];for(let s=0;s<r;s++){t[s*a+n]=l*i;let u=Math.max(0,s-o)*a+n;l+=e[Math.min(r-1,s+o+1)*a+n]-e[u]}}}(o,e,t,a,r)}return e}function eX(e,t,a,r,o){let i=0;for(let t of e)i=Math.max(i,(t.stroke/2+3*t.blur)*a);let n=Math.ceil(i)+1,l=2*t+2*n,s=2*n,u=Math.ceil(l*r),c=Math.ceil(s*r),d=new Float32Array(u*c);for(let o of e){let e=function(e,t,a,r,o,i,n){let l=document.createElement("canvas");l.width=a,l.height=r;let s=l.getContext("2d",{willReadFrequently:!0}),u=new Float32Array(a*r);if(!s)return u;s.scale(o,o),s.strokeStyle="#fff",s.lineCap="round",s.lineJoin="round",s.lineWidth=t,s.beginPath(),s.moveTo(i-e,n),s.lineTo(i+e,n),s.stroke();let c=s.getImageData(0,0,a,r).data;for(let e=0,t=3;e<u.length;e++,t+=4)u[e]=c[t]/255;return u}(t,o.stroke*a,u,c,r,n,n);e=e$(e,u,c,o.blur*a*r);let i=o.opacity;for(let t=0;t<d.length;t++){let a=e[t]*i;d[t]=d[t]+a*(1-d[t])}}if(o>0){let e=n*r,t=n*r,i=o*a*r;for(let a=0;a<c;a++)for(let r=0;r<u;r++){let o,n=Math.hypot(r+.5-e,a+.5-t)/i;o=n<=.3?1:n<=.65?1-(n-.3)/.35*.75:n<1?.25*(1-(n-.65)/.35):0,d[a*u+r]*=o}}let h=document.createElement("canvas");h.width=u,h.height=c;let f=h.getContext("2d"),m=new Uint8ClampedArray(u*c);for(let e=0;e<d.length;e++)m[e]=Math.round(255*Math.min(1,d[e]));if(f){let e=f.createImageData(u,c),t=e.data;for(let e=0,a=0;e<d.length;e++,a+=4)t[a]=255,t[a+1]=255,t[a+2]=255,t[a+3]=m[e];f.putImageData(e,0,0)}return{canvas:h,alpha:m,w:l,h:s,ax:n,ay:n}}function eY(){return[J.haloStrokeXl,J.haloStrokeLg,J.haloStrokeMd,J.haloStrokeSm,J.haloBlurXl,J.haloBlurLg,J.haloBlurMd,J.haloBlurSm,J.haloOpXl,J.haloOpLg,J.haloOpMd,J.haloOpSm,J.extraStrokeOuter,J.extraStrokeCore,J.extraBlurOuter,J.extraBlurCore,J.extraFadeR,J.extraOpOuter].join(",")}function ej(e,t,a,r,o){var i;let n=t<<16|a<<8|r;if(o.canvas&&o.tint===n&&o.src===e)return o.canvas;let l=o.canvas,s=o.img;l&&s&&o.src===e||((l=document.createElement("canvas")).width=e.canvas.width,l.height=e.canvas.height,s=(null==(i=l.getContext("2d"))?void 0:i.createImageData(l.width,l.height))??null);let u=l.getContext("2d");if(u&&s){let o=s.data,i=e.alpha;for(let e=0,n=0;e<i.length;e++,n+=4)o[n]=t,o[n+1]=a,o[n+2]=r,o[n+3]=i[e];u.putImageData(s,0,0)}return o.canvas=l,o.img=s,o.tint=n,o.src=e,l}function eq(e,t,a){let r=Math.max(0,Math.min(a,Math.min(e,t)/2));return 2*Math.max(0,e-2*r)+2*Math.max(0,t-2*r)+2*Math.PI*r}function eQ(e,t,a,r){return"circle"===r?2*Math.PI*Math.max(0,Math.min(a,Math.min(e,t)/2)):eq(e,t,a)}function eJ(e,t,a,r,o,i,n,l){let s=l||{x:0,y:0},u=Math.max(0,Math.min(r,Math.min(t,a)/2));if("circle"===n){let r=2*Math.PI*u;if(r<=1e-4)return s.x=.5*t,s.y=.5*a,s;let n=-Math.PI/2+(e=(e%r+r)%r)/r*Math.PI*2,l=Math.max(0,u-o+i);return s.x=.5*t+l*Math.cos(n),s.y=.5*a+l*Math.sin(n),s}let c=Math.max(0,t-2*u),d=Math.max(0,a-2*u),h=Math.PI*u/2,f=2*(c+d)+4*h,m=Math.max(0,u-o+i),p=e=(e%f+f)%f;if(p<c)return s.x=u+p,s.y=o-i,s;if((p-=c)<h){let e=-Math.PI/2+Math.PI/2*(h>0?p/h:0);return s.x=t-u+m*Math.cos(e),s.y=u+m*Math.sin(e),s}if((p-=h)<d)return s.x=t-o+i,s.y=u+p,s;if((p-=d)<h){let e=Math.PI/2*(h>0?p/h:0);return s.x=t-u+m*Math.cos(e),s.y=a-u+m*Math.sin(e),s}if((p-=h)<c)return s.x=t-u-p,s.y=a-o+i,s;if((p-=c)<h){let e=Math.PI/2+Math.PI/2*(h>0?p/h:0);return s.x=u+m*Math.cos(e),s.y=a-u+m*Math.sin(e),s}if((p-=h)<d)return s.x=o-i,s.y=a-u-p,s;p-=d;let g=Math.PI+Math.PI/2*(h>0?p/h:0);return s.x=u+m*Math.cos(g),s.y=u+m*Math.sin(g),s}let eK={x:0,y:0},eZ={x:0,y:0};function e0(e,t,a){if(e===t)return a<e?0:1;let r=Math.max(0,Math.min(1,(a-e)/(t-e)));return r*r*(3-2*r)}let e1=1e3/15*120,e2=1e3/15,e5={x:0,y:0};function e3(e,t){let{width:a,height:r}=t,o=t.scale??1,i=Math.min(3,"u">typeof window&&window.devicePixelRatio||1),n=eQ(a,r,t.cornerRadius,t.kind)/eq(140,40,20),l=Math.max(1,J.haloHalfLen*n),s=Math.max(.6,J.extraHalfLen*n),u=function(e,t,a){let r=`h|${e.toFixed(2)}|${t}|${a}|${eY()}`,o=eG.get(r);return o||(o=eX([{stroke:J.haloStrokeXl,blur:J.haloBlurXl,opacity:J.haloOpXl},{stroke:J.haloStrokeLg,blur:J.haloBlurLg,opacity:J.haloOpLg},{stroke:J.haloStrokeMd,blur:J.haloBlurMd,opacity:J.haloOpMd},{stroke:J.haloStrokeSm,blur:J.haloBlurSm,opacity:J.haloOpSm}],e,t,a,0),eG.set(r,o)),o}(l,o,i),c=function(e,t,a){let r=`e|${e.toFixed(2)}|${t}|${a}|${eY()}`,o=eG.get(r);return o||(o=eX([{stroke:J.extraStrokeOuter,blur:J.extraBlurOuter,opacity:J.extraOpOuter},{stroke:J.extraStrokeCore,blur:J.extraBlurCore,opacity:1}],e,t,a,J.extraFadeR),eG.set(r,o)),o}(s,o,i),d=Math.ceil(Math.max(u.ay,c.ay)+J.extraOutward*n*o+2),h=document.createElement("div");h.className="metal-fx-glow-svg",h.setAttribute("aria-hidden","true");let f=document.createElement("div");f.className="metal-fx-glow-env",f.style.cssText="position:absolute;inset:0;pointer-events:none;opacity:0";let m=document.createElement("canvas");m.className="metal-fx-glow-canvas";let p=a+2*d,g=r+2*d;m.width=Math.ceil(p*i),m.height=Math.ceil(g*i),m.style.cssText=`position:absolute;left:${-d}px;top:${-d}px;width:${p}px;height:${g}px;pointer-events:none`,f.appendChild(m),h.appendChild(f),e.appendChild(h);let x=m.getContext("2d",{willReadFrequently:!!t.maskDataUrl});if(!x)throw Error("metal-fx: glow canvas 2D context unavailable");let v={wrap:h,env:f,canvas:m,ctx:x,surroundPath:null,bandPath:null,maskAlpha:null,maskReady:!1,margin:d,dpr:i,halo:u,extra:c,haloTint:{canvas:null,img:null,tint:-1,src:null},extraTint:{canvas:null,img:null,tint:-1,src:null},mO:I(),mI:I(),maskSum:NaN,maskDeformed:!1,deform:null,width:a,height:r,cornerRadius:t.cornerRadius,kind:t.kind,scale:o,perim:function(e){if(e.samplePoints&&e.samplePoints.length>0)return e.samplePoints.map((e,t)=>({x:e.x,y:e.y,arc:t}));let t=eQ(e.width,e.height,e.cornerRadius,e.kind),a=J.inset*(e.scale??1),r=[];for(let o=0;o<16;o++){let i=o/16*t,n=eJ(i,e.width,e.height,e.cornerRadius,a,0,e.kind);r.push({x:n.x,y:n.y,arc:i})}return r}(t),pointMode:!!(t.samplePoints&&t.samplePoints.length>0),currentIdx:0,appearedAt:0,glowOpacity:0,relocTween:null,relocNextIdx:-1,relocMul:0,envClock:0,cursorMode:!1,cursorArc:0,cursorTargetArc:0,lastTickMs:0,wanderS:0,wanderTargetS:0,wanderFrames:0,tintFrom:{r:255,g:255,b:255},tintTarget:{r:255,g:255,b:255},tintTween:null,tintHoldUntil:0,dX:NaN,dY:NaN,dAng:NaN,dEX:NaN,dEY:NaN,dHOp:NaN,dEOp:NaN,dHaloTint:"",dExtraTint:"",dirty:!0,dEnv:-1};if(t.maskDataUrl){let e=new Image;e.onload=()=>{let t=document.createElement("canvas");t.width=m.width,t.height=m.height;let o=t.getContext("2d",{willReadFrequently:!0});if(!o)return;o.scale(i,i),o.drawImage(e,d,d,a,r);let n=o.getImageData(0,0,t.width,t.height).data,l=t.width*t.height,s=new Float32Array(l);for(let e=0,t=3;e<l;e++,t+=4)s[e]=n[t]/255;let u=e$(Float32Array.from(s),t.width,t.height,3.5*i),c=0;for(let e=0;e<l;e++)u[e]>c&&(c=u[e]);let h=c>0?.5/c:0,f=new Uint8ClampedArray(l);for(let e=0;e<l;e++)f[e]=Math.round(255*Math.max(s[e],u[e]*h));v.maskAlpha=f,v.maskReady=!0,v.dirty=!0},e.src=t.maskDataUrl}else e4(v,null);return v}function e4(e,t){if(e.pointMode)return;let{margin:a,width:r,height:o,cornerRadius:i}=e,n="circle"===e.kind?2:1;F(0,0,r,o,i,t,e.mO),F(n,n,r-2*n,o-2*n,Math.max(0,i-n),t,e.mI);let l=new Path2D;e6(l,e.mO,a);let s=new Path2D;e6(s,e.mO,a),e6(s,e.mI,a);let u=new Path2D;u.rect(0,0,r+2*a,o+2*a),u.addPath(l),e.surroundPath=u,e.bandPath=s,e.maskReady=!0}function e6(e,t,a){let r=t.xy;for(let o=0;o<t.n;o++){let t=r[2*o]+a,i=r[2*o+1]+a;0===o?e.moveTo(t,i):e.lineTo(t,i)}e.closePath()}let e8=[255,255,255];function e9(e){if("#"===e[0])return e8[0]=parseInt(e.slice(1,3),16),e8[1]=parseInt(e.slice(3,5),16),e8[2]=parseInt(e.slice(5,7),16),e8;let t=4,a=0,r=0;for(;t<e.length&&r<3;){let o=e.charCodeAt(t++);o>=48&&o<=57?a=10*a+(o-48):(44===o||41===o)&&(e8[r++]=a,a=0)}return e8}let e7=Object.freeze({offsetY:1,blur:.5,alpha:.9,color:"#ffffff"});function te(e,t,a){let r=t.xy;for(let o=0;o<t.n;o++){let t=r[2*o]+a,i=r[2*o+1]+a;0===o?e.moveTo(t,i):e.lineTo(t,i)}e.closePath()}function tt(e,t,a=!1){let{width:r,height:o,cornerRadius:i,ring:n,margin:l,dpr:s}=e;F(0,0,r,o,i,t,e.mO),F(n,n,r-2*n,o-2*n,Math.max(0,i-n),t,e.mI);let u=0,c=e.mO.xy;for(let t=0;t<e.mO.n;t+=4)u+=1.37*c[2*t]+c[2*t+1];if(!a&&u===e.sum)return;e.sum=u;let{sctx:d,scratch:h,ctx:f,canvas:m,opts:p}=e,g=h.width,x=h.height;d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,g,x),d.scale(s,s),d.fillStyle="#fff",d.beginPath(),te(d,e.mO,l),te(d,e.mI,l),d.fill("evenodd");let v=d.getImageData(0,0,g,x).data,w=g*x,b=new Float32Array(w);for(let e=0,t=3;e<w;e++,t+=4)b[e]=v[t]/255;let y=Math.round(p.offsetY*s)*g,M=new Float32Array(w);if(y>=0)for(let e=0;e<w;e++)M[e]=Math.max(0,b[e]-(e>=y?b[e-y]:0));else for(let e=0;e<w;e++)M[e]=Math.max(0,b[e]-(e-y<w?b[e-y]:0));let _=e$(M,g,x,p.blur*s),R=parseInt(p.color.slice(1,3),16),k=parseInt(p.color.slice(3,5),16),T=parseInt(p.color.slice(5,7),16),C=f.createImageData(g,x),S=C.data;for(let e=0,t=0;e<w;e++,t+=4)S[t]=R,S[t+1]=k,S[t+2]=T,S[t+3]=Math.round(255*Math.min(1,_[e]*b[e]*p.alpha));f.setTransform(1,0,0,1,0,0),f.putImageData(C,0,0)}function ta(e){e&&e.canvas.remove()}let tr=new Set(["INPUT","TEXTAREA","SELECT","OPTION"]);function to(e,t,a,r,o,i){let n=Math.max(0,Math.min(i,.5*r,.5*o)),l=e.roundRect;if("function"==typeof l)return void l.call(e,t,a,r,o,n);e.moveTo(t+n,a),e.lineTo(t+r-n,a),e.quadraticCurveTo(t+r,a,t+r,a+n),e.lineTo(t+r,a+o-n),e.quadraticCurveTo(t+r,a+o,t+r-n,a+o),e.lineTo(t+n,a+o),e.quadraticCurveTo(t,a+o,t,a+o-n),e.lineTo(t,a+n),e.quadraticCurveTo(t,a,t+n,a)}function ti(e,t,a,r,o){if(!o.flipX&&!o.flipY)return void e.drawImage(t,o.sx??0,o.sy??0,a,r,o.x,o.y,o.w,o.h);e.save(),o.flipX&&(e.translate(o.x+o.w,0),e.scale(-1,1)),o.flipY&&(e.translate(0,o.y+o.h),e.scale(1,-1)),e.drawImage(t,o.sx??0,o.sy??0,a,r,o.flipX?0:o.x,o.flipY?0:o.y,o.w,o.h),e.restore()}function tn(e,t,a,r,o,i,n){let l=0|n;if(l<1||r<=2*l||o<=2*l){e.beginPath(),to(e,t,a,r,o,i),e.clip();return}e.beginPath(),to(e,t,a,r,o,i),to(e,t+l,a+l,r-2*l,o-2*l,Math.max(0,i-l)),e.clip("evenodd")}function tl(e){let t=getComputedStyle(e),a=[parseFloat(t.borderTopLeftRadius)||0,parseFloat(t.borderTopRightRadius)||0,parseFloat(t.borderBottomRightRadius)||0,parseFloat(t.borderBottomLeftRadius)||0].filter(e=>e>0);return a.length?Math.min.apply(null,a):0}function ts(e){let t=getComputedStyle(e),a=Math.max(parseFloat(t.borderTopWidth)||0,parseFloat(t.borderRightWidth)||0,parseFloat(t.borderBottomWidth)||0,parseFloat(t.borderLeftWidth)||0),r=0,o=0,i=t.boxShadow;if(i&&"none"!==i){let e=i.replace(/rgba?\([^)]*\)/g,e=>e.replace(/,/g,"\0")).split(/,\s*/),t=1/0,a=1/0;for(let r of e){let e=r.match(/-?\d+(?:\.\d+)?px/g);if(!e||e.length<4)continue;let o=parseFloat(e[3]);o>0&&(/\binset\b/.test(r)?o<t&&(t=o):o<a&&(a=o))}Number.isFinite(t)&&(r=t),Number.isFinite(a)&&(o=a)}let n=Math.max(a,o);return{width:Math.max(a,r,o)||1,outerCssPx:n}}function tu(e){e.cornerRadius=tl(e.el);let t=ts(e.el);e.hairlineWidth=t.width,e.hairlineOuterCssPx=t.outerCssPx}let tc=new Set,td={...Object.freeze({enabled:!0,radius:11.5,strength:.57,penumbra:.55,falloff:.21,edgeFade:.7,softness:.24,repaintMs:36})},th=null,tf=0,tm=0,tp=!1;function tg(){0!==tf||typeof requestAnimationFrame>"u"||(tf=requestAnimationFrame(e=>{if(tf=0,e-tm<td.repaintMs)return void tg();tm=e,tk()}))}let tx=!1;function tv(e){if(th={x:e.clientX,y:e.clientY},!td.enabled)return;let t=function(e,t){let a=td.radius;for(let r of tc){let o=r.anchorEl.getBoundingClientRect(),i=r.el.getBoundingClientRect(),n=Math.min(o.left,i.left)-a,l=Math.max(o.right,i.right)+a,s=Math.min(o.top,i.top)-a,u=Math.max(o.bottom,i.bottom)+a;if(e>=n&&e<=l&&t>=s&&t<=u)return!0}return!1}(e.clientX,e.clientY);(t||tx)&&tg(),tx=t}function tw(){th=null,tx&&tg(),tx=!1}function tb(e){typeof document>"u"||e===tp||(tp=e,e?(document.addEventListener("pointermove",tv,{passive:!0}),document.addEventListener("pointerleave",tw),window.addEventListener("blur",tw)):(document.removeEventListener("pointermove",tv),document.removeEventListener("pointerleave",tw),window.removeEventListener("blur",tw),th=null))}let ty=null,tM=null,t_=null,tR=null;function tk(){if(0===tc.size)return;let e="u">typeof window&&window.devicePixelRatio||1,t=new Map;for(let o of tc){var a,r;let i=o.el.getBoundingClientRect(),n=t.get(o.anchorEl);if(n||(n=o.anchorEl.getBoundingClientRect(),t.set(o.anchorEl,n)),i.width<1||i.height<1||n.width<1||n.height<1)continue;let l=o.el.hasAttribute("data-metal-fx-text");if(l&&!o.glyphStyled&&(o.canvas.style.filter="blur(0.4px) saturate(1.35) brightness(1.2)",o.glyphStyled=!0),(Math.min((a=n).bottom,i.bottom)-Math.max(a.top,i.top)<1||Math.max(a.left-i.right,i.left-a.right,0)>32)&&!(!(Math.min((r=n).right,i.right)-Math.max(r.left,i.left)<1)&&32>=Math.max(r.top-i.bottom,i.top-r.bottom,0))){1!==o.canvas.width&&(o.canvas.width=1,o.canvas.height=1),1!==o.strokeCanvas.width&&(o.strokeCanvas.width=1,o.strokeCanvas.height=1);continue}let s=l&&!!o.anchor.mask;s&&!o.anchor.wantRaw&&(o.anchor.wantRaw=!0),o.anchor.wantRing||(o.anchor.wantRing=!0);let u=!!o.anchor.deform&&!!o.anchor.ringCanvas,c=s&&o.anchor.rawCanvas?o.anchor.rawCanvas:u?o.anchor.ringCanvas:o.anchor.canvas,d=Math.round(o.anchor.overscan*e),h=d,f=d,m=(0|c.width)-2*d,p=(0|c.height)-2*d;if(o.anchor.mask&&!s){let e=function(e,t,a,r,o){if(r<1||o<1)return null;let i=e.getContext("2d");if(!i)return null;let n=i.getImageData(t,a,r,o).data,l=r,s=o,u=-1,c=-1;for(let e=0;e<o;e++){let t=e*r;for(let a=0;a<r;a++)n[(t+a)*4+3]>8&&(a<l&&(l=a),a>u&&(u=a),e<s&&(s=e),e>c&&(c=e))}return u<0?null:{x:t+l,y:a+s,w:u-l+1,h:c-s+1}}(c,h,f,m,p);e&&(h=e.x,f=e.y,m=e.w,p=e.h)}if(m<4||p<4)continue;let g=(n.left+n.right)*.5,x=(n.top+n.bottom)*.5,v=(i.left+i.right)*.5,w=(i.top+i.bottom)*.5,b=g-v,y=x-w,M=Math.max(n.left-i.right,i.left-n.right,0)>=Math.max(n.top-i.bottom,i.top-n.bottom,0),_=1-Math.min(1,function(e,t){let a=Math.max(e.left-t.right,t.left-e.right,0),r=Math.max(e.top-t.bottom,t.top-e.bottom,0);return Math.sqrt(a*a+r*r)}(n,i)/12),R=Math.min(3.6,(.55+.44999999999999996*(_=_*_*(3-2*_)))*1.3*.7)*o.strength,k=n.left>=i.left&&n.right<=i.right&&n.top>=i.top&&n.bottom<=i.bottom?[!0,!1]:[M],T=o.anchor.scale??1,C=Math.max(1,Math.round(Math.max(+T,o.hairlineWidth)*e)),S=Math.max(1,Math.round(Math.max(+T,o.hairlineWidth)*e)),O=o.hairlineOuterCssPx;o.wrap.style.inset=`${-O}px`,o.wrap.style.borderRadius=`${Math.max(0,o.cornerRadius)}px`;let B=Math.max(1,Math.round((i.width+2*O)*e)),E=Math.max(1,Math.round((i.height+2*O)*e));o.canvas.width!==B&&(o.canvas.width=B),o.canvas.height!==E&&(o.canvas.height=E),o.strokeCanvas.width!==B&&(o.strokeCanvas.width=B),o.strokeCanvas.height!==E&&(o.strokeCanvas.height=E);let A=o.ctx;A.setTransform(1,0,0,1,0,0),A.clearRect(0,0,B,E);let I=o.strokeCtx;for(let[t,a]of(I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,B,E),k.entries())){let r,s,u,d,g=t>0&&(ty||(ty=document.createElement("canvas"),tM=document.createElement("canvas"),t_=ty.getContext("2d",{alpha:!0}),tR=tM.getContext("2d",{alpha:!0})),!!t_&&!!tR&&!!ty&&!!tM&&(ty.width!==B&&(ty.width=B,tM.width=B),ty.height!==E&&(ty.height=E,tM.height=E),t_.setTransform(1,0,0,1,0,0),tR.setTransform(1,0,0,1,0,0),t_.globalCompositeOperation="source-over",tR.globalCompositeOperation="source-over",t_.clearRect(0,0,B,E),tR.clearRect(0,0,B,E),!0)),x=g?t_:A,v=g?tR:I,w=Math.min((l?18:12)*e,Math.max(B,E));a?(r=b>0?B:0,u=b>0?B-w:w,s=.5*E,d=.5*E):(s=y>0?E:0,d=y>0?E-w:w,r=.5*B,u=.5*B);let M=A.createLinearGradient(r,s,u,d);M.addColorStop(0,"rgba(0,0,0,1)"),M.addColorStop(.5,"rgba(0,0,0,0.85)"),M.addColorStop(1,"rgba(0,0,0,0)");let _=m/e,k=l?Math.max(1,Math.min(a?B:E,Math.round(a?m:p))):Math.max(1,Math.round(235*Math.max(.1,_/140)*e)),T,F,P,U,L=!1,z=!1;if(a){let t=Math.max(n.top,i.top),a=Math.min(n.bottom,i.bottom);L=!0,T=b>0?B-k:0,F=Math.round((t-i.top+O)*e),P=k,U=Math.max(1,Math.round((a-t)*e))}else{let t=Math.max(n.left,i.left),a=Math.min(n.right,i.right);z=!0,T=Math.round((t-i.left+O)*e),F=y>0?E-k:0,P=Math.max(1,Math.round((a-t)*e)),U=k}let V={x:T,y:F,w:P,h:U,flipX:L,flipY:z,sx:h,sy:f},N={x:0,y:0,w:B,h:E,r:Math.max(0,o.cornerRadius*e)};(function(e,t,a,r,o,i,n,l,s,u,c,d){let h=d??Math.max(1,Math.round(24*c)),f=Math.max(0,n),m=!0;for(let n=0;n<3&&f>1e-4;n++){let n=Math.min(1,f);e.save(),function(e,t,a,r,o,i,n){if(r<=2*n||o<=2*n){e.beginPath(),to(e,t,a,r,o,i),e.clip();return}e.beginPath(),to(e,t,a,r,o,i),to(e,t+n,a+n,r-2*n,o-2*n,Math.max(0,i-n)),e.clip("evenodd")}(e,u.x,u.y,u.w,u.h,u.r,h),e.globalCompositeOperation=m?"source-over":"lighter",m=!1,e.globalAlpha=n,ti(e,t,a,r,s),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=l,e.fillRect(0,0,o,i),e.restore(),f-=n}})(x,c,m,p,B,E,l?Math.min(1,.7*R):Math.min(3.6,2.535*R*.35),M,V,N,e,l?Math.max(B,E):void 0),l||(function(e,t,a,r,o,i,n,l,s,u,c,d){let h=.52*l,f=!0;for(let l=0;l<3&&h>1e-4;l++){let l=Math.min(1,h);e.save(),tn(e,n.x,n.y,n.w,n.h,n.r,s),e.globalCompositeOperation=f?"source-over":"lighter",f=!1,e.globalAlpha=l,ti(e,t,a,r,d),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=u,e.fillRect(0,0,o,i),e.restore(),h-=l}}(v,c,m,p,B,E,N,R,C,M,0,V),function(e,t,a,r,o,i,n,l){let s=e.createLinearGradient(r,o,i,n);s.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),s.addColorStop(.5,`rgba(255,255,255,${(.45*l).toFixed(3)})`),s.addColorStop(1,"rgba(255,255,255,0)"),e.save(),tn(e,t.x,t.y,t.w,t.h,t.r,a),e.globalCompositeOperation="lighter",e.lineWidth=2*a,e.strokeStyle=s,e.beginPath(),to(e,t.x,t.y,t.w,t.h,t.r),e.stroke(),e.restore()}(v,N,S,r,s,u,d,Math.min(.85,.044*R))),g&&(A.globalCompositeOperation="lighter",A.drawImage(ty,0,0),I.globalCompositeOperation="lighter",I.drawImage(tM,0,0))}for(let t of k)!function(e,t,a,r,o,i,n,l,s){let u,c,d,h,f,m;if(!th||!td.enabled||td.strength<=0)return;let p=td.radius;if(o){let e=a.left>=r.right;u=e?r.right:a.right,c=e?a.left:r.left,d=th.x,h=th.y,f=Math.max(a.top,r.top),m=Math.min(a.bottom,r.bottom)}else{let e=a.top>=r.bottom;u=e?r.bottom:a.bottom,c=e?a.top:r.top,d=th.y,h=th.x,f=Math.max(a.left,r.left),m=Math.min(a.right,r.right)}let g=Math.min(u,c),x=Math.max(u,c),v=Math.max(1,x-g);if(d<g-p||d>x+p||h<f-p||h>m+p)return;let w=Math.max(0,Math.min(1,Math.abs(d-u)/v)),b=Math.max(.5,p*td.edgeFade),y=Math.min(1,Math.min(d-(g-p),x+p-d)/b),M=Math.min(1,Math.min(h-(f-p),m+p-h)/b),_=td.strength*(1-td.falloff*w)*y*M;if(_<=.001)return;let R=p*s*(1+td.penumbra*w),k=o?(h-r.top+l)*s:(h-r.left+l)*s,T=Math.max(.001,.5-Math.max(0,Math.min(.5,(1-td.softness)*.5))),C=Math.max(0,Math.floor(k-R)),S=Math.min(o?n:i,Math.ceil(k+R));if(S<=C)return;let O=new Float32Array(S-C);for(let e=C;e<S;e++){let t=(e+.5-(k-R))/(2*R),a=t<T?t/T:t>1-T?(1-t)/T:1;O[e-C]=1-_*Math.max(0,Math.min(1,a))}for(let a of[e,t]){let e=o?0:C,t=o?C:0,r=o?i:S-C,l=o?S-C:n,s=a.getImageData(e,t,r,l),u=s.data;if(o)for(let e=0;e<l;e++){let t=O[e];if(!(t>=.999))for(let a=e*r*4+3,o=(e+1)*r*4;a<o;a+=4)u[a]=u[a]*t}else for(let e=0;e<l;e++)for(let t=0;t<r;t++){let a=O[t];if(a>=.999)continue;let o=(e*r+t)*4+3;u[o]=u[o]*a}a.putImageData(s,e,t)}}(A,I,n,i,t,B,E,O,e);A.globalCompositeOperation="source-over",I.globalCompositeOperation="source-over"}}let tT=!1,tC=0;function tS(){tT||(tT=!0,typeof requestAnimationFrame>"u"||requestAnimationFrame(e=>{tT=!1,e-tC<66||(tC=e,tk())}))}let tO="metal-fx-styles",tB=`
.metal-fx-root {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: visible;
  background: #272727;
  color: #f8f8f8;
}
.metal-fx-root[data-theme='light'] {
  background: #ffffff;
  color: #1d1d1d;
}

.metal-fx-root::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  box-shadow: inset 0 0 50px 0 rgba(255, 255, 255, 0.02);
}
.metal-fx-root[data-theme='light']::before {
  box-shadow: inset 0 0 50px 0 rgba(0, 0, 0, 0.02);
}

.metal-fx-root::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light']::after {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}
/* Circle variant gets a thicker outer rim than the button variant. */
.metal-fx-root[data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light'][data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.06);
}

.metal-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
}

/* The inner spacer — defines the inset geometry where the metal ring meets
   the interior (3 px for Button, 1-2 px for Circle) and carries the Circle dark
   hairline ('box-shadow: inset' rules below). Intentionally transparent so
   the wrapper's background propagates through to the punched shader centre,
   giving consumers a single surface tone to override. See "Single-surface
   background" in the file header for the rationale. */
.metal-fx-inner {
  position: absolute;
  inset: 3px;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}

.metal-fx-root[data-variant='button'][data-shape='pill'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 20px) - 3px);
}
.metal-fx-root[data-variant='button'][data-shape='circle'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 16px) - 3px);
}
.metal-fx-root[data-variant='circle'][data-shape='pill'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 20px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
.metal-fx-root[data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 16px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
/* Circle-variant hairline alpha — light mode.
   Source-of-truth: index.html L2261-2267. The 0.45-alpha black inset that
   reads as a single-pixel frame against the dark interior is too heavy
   on a #ffffff inner: it ends up looking like a hard 2-px black ring
   against the iridescent shader. Suppressed entirely (alpha 0) — the
   shader's own iridescent rim already defines the silhouette in light
   mode, so an extra dark hairline only competes with it. The rule is
   kept (rather than deleted) as a tunable hook in case a future variant
   wants to re-introduce a soft edge. NOTE: we keep the dark-mode inset
   and border-radius values because — unlike index.html — our renderer
   does NOT overscan the canvas in light mode, so there is no 1-px gap
   between inner element and shader to compensate for. */
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='pill'] .metal-fx-inner,
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0);
}

/* ─── Combined glow SVG (z=3) ──────────────────────────────────────────────
   Single SVG per instance that holds BOTH the wide-halo group
   (#mfx_haloTravel) and the catch-light group (#mfx_extraTravel), exactly
   mirroring canonical's _buildGlowSvgInner (index.html L8078). One
   mix-blend-mode: screen lifts the combined composite onto the shader
   ring; per-frame opacity attributes on each inner group still drive the
   independent fade-in / fade-out cycles for the halo and the catch-light.

   Why a single SVG: the circle variant anchors halo + catch-light at the same
   perimeter point, so they overlap in the bright zone. Two separately-
   screened SVGs would double-screen the overlap (A + B + C - AB - AC -
   BC + ABC instead of A + B + C - AB - AC once both groups composite
   in source-over inside one SVG and then screen against the host once).
   That overlap looked muted versus canonical specifically on the circle
   variant where both layers travel together.

   Source-of-truth opacity: #btnGlowSvg drops to 0.7 in dark and 0.2746 in
   light (index.html L632/L643). */
.metal-fx-glow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 3;
  pointer-events: none;
  opacity: 0.7;
}
.metal-fx-root[data-theme='light'] .metal-fx-glow-svg {
  /* Light-mode 1-px overscan mirrors .btn-glow-svg in metal.html so the
     halo stays glued to the visible silhouette (the shader ring there sits
     1 px outside the host's padding box). */
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  mix-blend-mode: multiply;
  /* Source-of-truth: html[data-theme="light"] #btnGlowSvg { opacity: 0.2746 }
     → −35 % from 0.4225 from the original 0.7 dark-mode opacity. */
  opacity: 0.2746;
  filter: saturate(5.355) brightness(0.78);
}
/* Circle light-mode small variants (e.g. 36\xd736 send button): the geometrically
   shrunk halo loses density when multiplied against #ffffff. Mirror the
   canonical override at index.html L2316 — bump saturation + drop brightness
   so the small glow holds together visually. */
.metal-fx-root[data-variant='circle'][data-shape='circle'][data-theme='light'] .metal-fx-glow-svg {
  filter: saturate(7.5) brightness(0.6);
}

/* The wrapped child — hoisted into z=5 so it sits above every overlay, with
   normalized chrome so consumer button styles don't fight the metal frame. */
.metal-fx-content {
  position: relative;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
}
.metal-fx-content > * {
  pointer-events: auto;
}
.metal-fx-root[data-normalize='true'] .metal-fx-content > * {
  background: transparent !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  /* Sizing: we deliberately DO NOT force \`width: 100%; height: 100%\` on the
     child here. That used to be the contract ("the wrapper is the visible
     button surface; the child stretches to fill it"), but it created a cyclic
     percentage dependency: the wrapper is \`inline-flex\` with no intrinsic
     size, .metal-fx-content is \`width/height: 100%\` of the wrapper, and the
     child was \`100%\` of .metal-fx-content. With nothing breaking the cycle,
     icon-only / class-sized children collapsed.

     The new contract: the child sizes itself (intrinsic content, CSS class,
     or inline style — all work), and the wrapper's \`inline-flex\` wraps it
     tightly. Consumers who want a metal frame BIGGER than the child (e.g.
     padding around an icon) size <MetalFx style={{ width, height }}> AND
     explicitly set width/height on the child to fill (or accept that the
     child renders at its intrinsic size, centered).

     Typography is intentionally NOT touched. We used to apply
     \`color: inherit; font: inherit;\` here to "match" the wrapper, but
     \`font: inherit\` is a shorthand that overrides font-family, font-size,
     font-weight, AND line-height on the child — which (a) shrank the
     button height (line-height changes propagate through the flex
     content box) and (b) scaled em-based icons / font-icons inside the
     child to whatever the wrapper inherited. The wrapper now stays out
     of the child's typography entirely; consumers who want typographic
     normalization can apply it themselves on the child element. */
}

[data-metal-fx-reflection] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
  isolation: isolate;
}
.metal-fx-reflection-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: blur(4px) saturate(1.2) brightness(1.58);
}
.metal-fx-reflection-stroke-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: saturate(1.35) brightness(1.75);
}
/* Hosts that participate as reflection targets need positioning + isolation
   so the wrap composites only against the host (not the parent stack). The
   wrap injects these inline as well, but stating them here keeps reflections
   working on hosts that already have other inline styles applied. */
[data-metal-fx-reflect-host] {
  isolation: isolate;
}
`,tE=!1;!function(){if(tE||typeof document>"u")return;if(document.getElementById(tO)){tE=!0;return}let e=document.createElement("style");e.id=tO,e.textContent=tB,document.head.appendChild(e),tE=!0}();let tA={position:"absolute",inset:0,width:"100%",height:"100%"},tI={position:"absolute",inset:3},tF={position:"absolute",inset:0,pointerEvents:"none",zIndex:3,borderRadius:"inherit"},tP={position:"absolute",inset:0,pointerEvents:"none",zIndex:4},tU=new Map;U=(e,t)=>{let a=tU.get(e);return!!a&&function(e,t,a,r,o="dark"){var i,s;let u,c,d,h,f,m,p,g,{width:x,height:w,cornerRadius:b,perim:y}=e;if(0===y.length)return!1;let M=-1,_=e.currentIdx,R=0;for(let a=0;a<y.length;a++){let r=y[a],o=B(t,r.x,r.y,2);o>M&&(M=o,_=a),a===e.currentIdx&&(R=o)}let k=e.appearedAt>0&&a-e.appearedAt<J.minDwellMs,C=J.baseOp+(J.peakOp-J.baseOp)*e0(J.lumLo,J.lumHi,R),S=!k&&M-R>.05,A=t.cursorLight,I=Z.enabled&&Z.catchLight&&!e.pointMode&&!!A&&A.w>.02,F=eQ(x,w,b,e.kind);I&&(e.cursorTargetArc=function(e,t,a,r,o,i){let n=Math.max(0,Math.min(o,Math.min(a,r)/2));if("circle"===i){let o=2*Math.PI*n;return o<=1e-4?0:((Math.atan2(t-r/2,e-a/2)+Math.PI/2)/(2*Math.PI)*o%o+o)%o}let l=Math.max(0,a-2*n),s=Math.max(0,r-2*n),u=Math.PI*n/2,c=Math.PI/2,d=l+u,h=d+s,f=h+u,m=f+l,p=m+u,g=e>=n&&e<=a-n,x=t>=n&&t<=r-n;if(g&&x){let o=a-e,i=r-t,l=Math.min(e,o,t,i);return l===t?e-n:l===o?d+(t-n):l===i?f+(a-n-e):p+(r-n-t)}return g?t<r/2?e-n:f+(a-n-e):x?e>a/2?d+(t-n):p+(r-n-t):e>a/2&&t<r/2?l+(Math.atan2(t-n,e-(a-n))+c)/c*u:e>a/2?h+Math.atan2(t-(r-n),e-(a-n))/c*u:t>r/2?m+(Math.atan2(t-(r-n),e-n)-c)/c*u:p+s+(Math.atan2(t-n,e-n)+Math.PI)/c*u}(A.x,A.y,x,w,b,e.kind));let P=I?Math.min(1,J.peakOp*Z.catchGain*A.w):0,U=e.lastTickMs>0?Math.min(200,Math.max(.5,a-e.lastTickMs)):e2;e.lastTickMs=a,e.envClock+=Math.min(U,34);let L=e=>1-Math.pow(1-e,U/e2),z=Math.max(1,J.relocFadeMs),V=Math.max(1,J.relocFadeOutMs),N=()=>{e.appearedAt=a,e.wanderS=0,e.wanderTargetS=0,e.wanderFrames=0,e.relocTween=j(0,1,z,Y.smoothstep),q(e.relocTween,e.envClock)},W=t=>{e.relocNextIdx=t,e.relocTween=j(1,0,V,Y.smoothstep),q(e.relocTween,e.envClock)};if(null!=(i=e.relocTween)&&i.done&&0===e.relocTween.to){let a=e.relocNextIdx;if(-2!==a||I||(a=-3),-3===a)e.cursorMode=!1,e.appearedAt=0,e.relocTween=null;else if(-2===a)e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=P,N();else{e.currentIdx=a;let r=y[e.currentIdx],o=B(t,r.x,r.y,2);e.glowOpacity=J.baseOp+(J.peakOp-J.baseOp)*e0(J.lumLo,J.lumHi,o),N()}}if((!e.relocTween||e.relocTween.done)&&(0===e.appearedAt?(I?(e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=P):(e.cursorMode=!1,e.currentIdx=_,e.glowOpacity=C),N()):I!==e.cursorMode?W(I?-2:-3):!e.cursorMode&&S&&W(_)),e.cursorMode){I&&(e.glowOpacity=P);let t=1-Math.pow(1-Math.max(.01,Math.min(1,Z.catchFollow)),U/(1e3/60)),a=e.cursorTargetArc-e.cursorArc;a=(a%F+1.5*F)%F-F/2,e.cursorArc+=a*t}else e.glowOpacity+=(C-e.glowOpacity)*L(J.fadeRate);e.glowOpacity=Math.max(0,Math.min(1,e.glowOpacity)),e.relocMul=e.relocTween?Q(e.relocTween,e.envClock):1;let D=eQ(x,w,b,e.kind)/eq(140,40,20),H=J.wanderRange*D;if(e.wanderFrames+=U,e.wanderFrames>=e1&&(e.wanderTargetS=(2*Math.random()-1)*H,e.wanderFrames=0),e.wanderS+=(e.wanderTargetS-e.wanderS)*L(J.wanderLerp),e.pointMode){let t=y[e.currentIdx];u=t.x+e.wanderS,c=t.y,d=0,h=u,f=c}else{let t=e.cursorMode?e.cursorArc:y[e.currentIdx].arc+e.wanderS,a=J.inset*e.scale;eJ(t,x,w,b,a,0,e.kind,e5),u=e5.x,c=e5.y,eJ(t-.1,x,w,b,a,0,s=e.kind,eK),eJ(t+.1,x,w,b,a,0,s,eZ),d=Math.atan2(eZ.y-eK.y,eZ.x-eK.x),eJ(t,x,w,b,a,J.extraOutward*D*e.scale,e.kind,e5),h=e5.x,f=e5.y}e.deform&&(e.deform(u,c,e5),u=e5.x,c=e5.y,e.deform(h,f,e5),h=e5.x,f=e5.y);let G="light"===o,$=G?function(e,t,a,r){if(!v)return O.r=255,O.g=255,O.b=255,O;let o=T(e,t,a),{glowPixels:i,glowPixelsW:n,glowPixelsH:l}=v,s=Math.max(0,o.bx-2),u=Math.min(n,o.bx+2+1),c=Math.max(0,o.by-2),d=Math.min(l,o.by+2+1),h=-1;O.r=255,O.g=255,O.b=255;for(let e=c;e<d;e++){let t=e*n;for(let e=s;e<u;e++){let a=(t+e)*4,r=i[a],o=i[a+1],n=i[a+2],l=Math.max(r,o,n),s=Math.min(r,o,n),u=(l>0?(l-s)/l:0)*(.35+l/255*.65);u>h&&(h=u,O.r=r,O.g=o,O.b=n)}}return O}(t,u,c,0):E(t,u,c,2);e.tintTween?e.tintTween.done&&(G?(e.tintFrom={r:e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*e.tintTween.val,g:e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*e.tintTween.val,b:e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*e.tintTween.val},e.tintTarget={...$},e.tintTween=j(0,1,400),q(e.tintTween,a)):a>=e.tintHoldUntil&&(e.tintFrom={...e.tintTarget},e.tintTarget={...$},e.tintTween=j(0,1,400),q(e.tintTween,a),e.tintHoldUntil=a+2e3)):(e.tintFrom={...$},e.tintTarget={...$},e.tintTween=j(0,1,400),q(e.tintTween,a),e.tintHoldUntil=G?0:a+2e3),Q(e.tintTween,a);let X=e.tintTween.val;if(G)m=Math.round(e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*X),p=Math.round(e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*X),g=Math.round(e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*X);else{let t=e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*X,a=e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*X,r=e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*X,o=Math.max(t,a,r)||1;m=Math.round(t/o*255),p=Math.round(a/o*255),g=Math.round(r/o*255)}let K=`rgb(${m},${p},${g})`,ee="#ffffff";if(G){let e=n(m,p,g),[t,a,r]=l(e[0],Math.min(1,2.625*e[1]),Math.max(.31,1.008*e[2]));ee=`rgb(${t},${a},${r})`}let et=Math.max(0,Math.min(1,r))*(e.pointMode?J.pointGain:1),ea=Math.min(1,e.glowOpacity*J.haloOpMul*et),er=Math.min(1,e.glowOpacity*J.extraIntensity*et);if(Math.abs(e.relocMul-e.dEnv)>.002){let t=e.relocMul>=.998&&e.dEnv<.998;e.dEnv=e.relocMul,e.env.style.opacity=e.relocMul.toFixed(3),t&&(e.dirty=!0)}let eo=!!(e.relocTween&&!e.relocTween.done)||e.cursorMode,ei=!(.25>Math.abs(u-e.dX)&&.25>Math.abs(c-e.dY)&&.01>Math.abs(d-e.dAng)&&.25>Math.abs(h-e.dEX)&&.25>Math.abs(f-e.dEY)),en=!(.004>Math.abs(ea-e.dHOp)&&.004>Math.abs(er-e.dEOp)),el=K!==e.dHaloTint||ee!==e.dExtraTint;return(e.dirty||ei||en||el)&&(e.dX=u,e.dY=c,e.dAng=d,e.dEX=h,e.dEY=f,e.dHOp=ea,e.dEOp=er,e.dHaloTint=K,e.dExtraTint=ee,e.dirty=!1,function(e,t,a,r,o,i,n,l,s,u){let{ctx:c,canvas:d,dpr:h,margin:f}=e;if(c.setTransform(1,0,0,1,0,0),c.globalCompositeOperation="source-over",c.globalAlpha=1,c.clearRect(0,0,d.width,d.height),n<=.002&&l<=.002||!e.maskReady)return;let m=n>.002?ej(e.halo,...e9(s),e.haloTint):null,p=l>.002?"#ffffff"===u?e.extra.canvas:ej(e.extra,...e9(u),e.extraTint):null,g=s=>{m&&(c.save(),c.translate(t+f,a+f),c.rotate(r),c.globalAlpha=n*s,c.drawImage(m,-e.halo.ax,-e.halo.ay,e.halo.w,e.halo.h),c.restore()),p&&(c.save(),c.translate(o+f,i+f),c.rotate(r),c.globalAlpha=l*s,c.drawImage(p,-e.extra.ax,-e.extra.ay,e.extra.w,e.extra.h),c.restore())};if(!e.pointMode&&e.surroundPath&&e.bandPath){c.save(),c.scale(h,h),c.clip(e.surroundPath,"evenodd"),g(.5),c.restore(),c.save(),c.scale(h,h),c.clip(e.bandPath,"evenodd"),g(1),c.restore();return}c.save(),c.scale(h,h),g(1),c.restore();let x=e.maskAlpha;if(!x)return;let v=c.getImageData(0,0,d.width,d.height),w=v.data;for(let e=0,t=3;e<x.length;e++,t+=4){let a=x[e];if(255!==a){if(0===a){w[t]=0;continue}w[t]=(w[t]*a+127)/255}}c.putImageData(v,0,0)}(e,u,c,d,h,f,ea,er,K,ee)),eo}(a.handles,e,t,e.opacityMul*e.glowGain,a.themeRef.current)};let tL=(0,o.forwardRef)(function({children:e,variant:t="button",preset:a="chromatic",theme:i="auto",strength:n=1,glowGain:l=1,paused:s=!1,borderRadius:u,normalizeHostStyles:d=!0,reflectionTargets:h,disableGlow:f=!1,innerShadow:m,shaderScale:p,ringCssPx:g,scale:x=1,mask:b,glowMode:y="mask",className:M,style:R,...k},T){let C=(0,o.useRef)(null),S=(0,o.useRef)(null),O=(0,o.useRef)(null),B=(0,o.useRef)(null),E=(0,o.useRef)(null),A=(0,o.useRef)(null),U=(0,o.useRef)(null),L=(0,o.useRef)(null),V=(0,o.useRef)("dark"),N=(0,o.useRef)(0),[W,H]=(0,o.useState)(!1),G=function(e){let[t,a]=(0,o.useState)(()=>"auto"!==e?e:typeof window>"u"||!window.matchMedia||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return(0,o.useEffect)(()=>{if("auto"!==e)return void a(e);if(typeof window>"u"||!window.matchMedia)return;let t=window.matchMedia("(prefers-color-scheme: dark)"),r=()=>a(t.matches?"dark":"light");return r(),t.addEventListener("change",r),()=>t.removeEventListener("change",r)},[e]),t}(i),Y=(0,o.useMemo)(()=>(function(){var e;if(null!==w)return w;if(typeof document>"u")return w=!1;try{let t=document.createElement("canvas").getContext("webgl2");w=!!t,null==(e=null==t?void 0:t.getExtension("WEBGL_lose_context"))||e.loseContext()}catch{w=!1}return w})(),[]);V.current=G;let j="circle"===t?"circle":"pill";(0,o.useImperativeHandle)(T,()=>C.current,[]);let q=(e,t)=>"circle"===j?Math.min(e,t)/2:Math.min("number"==typeof u?u:(()=>{var e;let t=null==(e=A.current)?void 0:e.firstElementChild;if(t){let e=parseFloat(getComputedStyle(t).borderTopLeftRadius);if(Number.isFinite(e)&&e>0)return e}return N.current})(),Math.min(e,t)/2);(0,o.useEffect)(()=>{Y&&function(e,t){let a=_();a.preset=c[e].modes[t],a.presetDirty=!0}(a,G)},[a,G,Y]),(0,o.useEffect)(()=>{let e=U.current;e&&P(e,{mask:b??null})},[b]),(0,o.useEffect)(()=>{let e=U.current;e&&P(e,{paused:s})},[s]),(0,o.useEffect)(()=>{let e=U.current;if(!e)return;let t={};void 0!==p&&(t.shaderScale=p),void 0!==g&&(t.ringCssPx=g),void 0!==x&&(t.scale=x),Object.keys(t).length>0&&P(e,t)},[p,g,x]),(0,o.useLayoutEffect)(()=>{var e,t;let a,r=S.current,o=C.current,i=O.current;if(!r||!o||!Y)return;{let e=parseFloat(getComputedStyle(o).borderTopLeftRadius);N.current=Number.isFinite(e)?e:0}let n=()=>{let e=o.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),a=Math.max(1,Math.round(e.height));return{cssWidth:t,cssHeight:a,cornerRadius:q(t,a)}},l=n();U.current=function(e){let t=_(),a=e.hostCanvas.getContext("2d",{alpha:!0});if(!a)throw Error("metal-fx: canvas 2D context unavailable");let r=e.scale??1,o={canvas:e.hostCanvas,ctx:a,cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius,kind:e.kind,ringCssPx:e.ringCssPx??("circle"===e.kind?2:1)*r,shaderScale:e.shaderScale??("circle"===e.kind?1.3:1.6)*r,opacityMul:e.opacityMul??1,glowGain:e.glowGain??1,visible:!0,paused:e.paused??!1,everCopied:!1,frozen:null,dpr:"u">typeof window&&window.devicePixelRatio||1,scale:r,onAfterFrame:e.onAfterFrame,onComposite:e.onComposite,onFirstCopy:e.onFirstCopy,mask:e.mask??null,deform:null,deformLayers:null,overscan:0,cursorLight:null,glowFast:!1,rawCanvas:null,wantRaw:!1,ringCanvas:null,wantRing:!1};return z(o),t.instances.add(o),0===t.rafId&&null===t.pausedAtMs&&$(),o}({onComposite:()=>{let e=U.current,t=L.current;e&&t&&function(e,t){if(e.deform=t,!e.pointMode)if(t){let a=function(e,t){if(!e)return 0;F(0,0,t.width,t.height,t.cornerRadius,e,t.mO);let a=0,r=t.mO.xy;for(let e=0;e<t.mO.n;e+=4)a+=1.37*r[2*e]+r[2*e+1];return a}(t,e);a!==e.maskSum&&(e.maskSum=a,e4(e,t),e.maskDeformed=!0,e.dirty=!0)}else e.maskDeformed&&(e.maskSum=NaN,e4(e,null),e.maskDeformed=!1,e.dirty=!0)}(t,e.deform);let a=E.current;e&&a&&tt(a,e.deform)},hostCanvas:r,cssWidth:l.cssWidth,cssHeight:l.cssHeight,cornerRadius:l.cornerRadius,kind:j,paused:s,shaderScale:p,ringCssPx:g,scale:x,mask:b??null,onFirstCopy:()=>H(!0)}),o.style.setProperty("--mfx-radius",`${l.cornerRadius}px`),o.style.borderRadius=`${l.cornerRadius}px`;let u=(e,t)=>{if(!b||"ring"===y)return{};let a=window.devicePixelRatio||1,r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*a)),r.height=Math.max(1,Math.round(t*a));let o=r.getContext("2d");if(!o)return{};o.fillStyle="#fff",b(o,r.width,r.height,a);let i=o.getImageData(0,0,r.width,r.height).data,n=[],l=Math.max(1,Math.round(2*a));for(let e=l>>1;e<r.height;e+=l)for(let t=l>>1;t<r.width;t+=l)i[(e*r.width+t)*4+3]>128&&n.push({x:t/a,y:e/a});return{samplePoints:n,maskDataUrl:r.toDataURL("image/png")}};i&&(L.current=e3(i,{width:l.cssWidth,height:l.cssHeight,cornerRadius:l.cornerRadius,kind:j,scale:x,...u(l.cssWidth,l.cssHeight)}));let c=e=>{var t;if(!i)return;let a=L.current;i.innerHTML="",L.current=e3(i,{width:e.cssWidth,height:e.cssHeight,cornerRadius:e.cornerRadius,kind:j,scale:x,...u(e.cssWidth,e.cssHeight)}),a&&(t=L.current,a.pointMode===t.pointMode&&(t.currentIdx=Math.min(a.currentIdx,Math.max(0,t.perim.length-1)),t.appearedAt=a.appearedAt,t.glowOpacity=a.glowOpacity,t.relocTween=a.relocTween,t.relocNextIdx=a.relocNextIdx,t.relocMul=a.relocMul,t.envClock=a.envClock,t.cursorMode=a.cursorMode,t.cursorArc=a.cursorArc,t.cursorTargetArc=a.cursorTargetArc,t.lastTickMs=a.lastTickMs,t.wanderS=a.wanderS,t.wanderTargetS=a.wanderTargetS,t.wanderFrames=a.wanderFrames,t.tintFrom=a.tintFrom,t.tintTarget=a.tintTarget,t.tintTween=a.tintTween,t.tintHoldUntil=a.tintHoldUntil,t.dEnv=a.relocMul,t.env.style.opacity=a.relocMul.toFixed(3)));let r=U.current;r&&L.current&&tU.set(r,{handles:L.current,themeRef:V})},d=e=>{let t=B.current,a=U.current;ta(E.current),E.current=null;let r=m?!0===m?e7:{...e7,...m}:null;t&&a&&r&&(E.current=function(e,t,a){let r=Math.min(3,"u">typeof window&&window.devicePixelRatio||1),o=Math.ceil(3*a.blur+Math.abs(a.offsetY)+1),i=t.width+2*o,n=t.height+2*o,l=document.createElement("canvas");l.className="metal-fx-rim-canvas",l.setAttribute("aria-hidden","true"),l.width=Math.ceil(i*r),l.height=Math.ceil(n*r),l.style.cssText=`position:absolute;left:${-o}px;top:${-o}px;width:${i}px;height:${n}px;pointer-events:none`;let s=l.getContext("2d"),u=document.createElement("canvas");u.width=l.width,u.height=l.height;let c=u.getContext("2d",{willReadFrequently:!0});if(!s||!c)return null;e.appendChild(l);let d={canvas:l,ctx:s,scratch:u,sctx:c,width:t.width,height:t.height,cornerRadius:t.cornerRadius,kind:t.kind,ring:t.ring,margin:o,dpr:r,opts:a,mO:I(),mI:I(),sum:NaN};return tt(d,null,!0),d}(t,{width:e.cssWidth,height:e.cssHeight,cornerRadius:e.cornerRadius,kind:j,ring:a.ringCssPx},r))};d(l);let h=0,f=l.cssWidth,w=l.cssHeight,M=l.cornerRadius,R=new ResizeObserver(()=>{0===h&&(h=requestAnimationFrame(()=>{h=0;let e=n(),t=U.current;!t||.5>Math.abs(e.cssWidth-f)&&.5>Math.abs(e.cssHeight-w)&&.5>Math.abs(e.cornerRadius-M)||(f=e.cssWidth,w=e.cssHeight,M=e.cornerRadius,P(t,{cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius}),o.style.setProperty("--mfx-radius",`${e.cornerRadius}px`),o.style.borderRadius=`${e.cornerRadius}px`,c(e),d(e))}))});R.observe(o);let k=null,T=()=>{let e=U.current;if(e&&("u">typeof window&&window.devicePixelRatio||1)!==e.dpr&&(z(e),D(e),1)){let e=n();c(e),d(e)}A()},A=()=>{null==k||k.removeEventListener("change",T),null==(k="function"==typeof window.matchMedia?window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`):null)||k.addEventListener("change",T)};A();let W=(e=e=>{e&&U.current&&c(n())},K.add(e),()=>{K.delete(e)}),G=null;return"u">typeof IntersectionObserver&&(G=new IntersectionObserver(e=>{let t=U.current;if(t)for(let r of e){var a;t.visible=a=r.isIntersecting,a&&v&&0===v.rafId&&null===v.pausedAtMs&&!v.contextLost&&$()}},{rootMargin:"64px"})).observe(o),U.current&&L.current&&(tU.set(U.current,{handles:L.current,themeRef:V}),t=U.current,v&&(v.glowQueue.includes(t)||v.glowQueue.push(t))),er++,eo||0===er||typeof document>"u"||(a="(pointer: fine)","function"==typeof window.matchMedia&&window.matchMedia(a).matches&&(eo=!0,document.addEventListener("pointermove",ek,{passive:!0}),document.addEventListener("pointerleave",eC),document.addEventListener("pointercancel",eC),document.addEventListener("keydown",eT,{passive:!0}),document.addEventListener("visibilitychange",eC),window.addEventListener("blur",eC))),function(){let e=globalThis;e.__MFX_DEBUG__&&(e.__mfxGlow=tU)}(),()=>{0===(er=Math.max(0,er-1))&&eo&&(eo=!1,document.removeEventListener("pointermove",ek),document.removeEventListener("pointerleave",eC),document.removeEventListener("pointercancel",eC),document.removeEventListener("keydown",eT),document.removeEventListener("visibilitychange",eC),window.removeEventListener("blur",eC),0!==ei&&(cancelAnimationFrame(ei),ei=0),ef&&(ef.cursorLight=null,ef=null),ed=0,eh=0,ex&&(ex.remove(),ex=null,ev="",ew=-1,eb=-1,ey=!1),eW(),eO&&(eO.remove(),eO=null)),ta(E.current),E.current=null,R.disconnect(),null==k||k.removeEventListener("change",T),null==G||G.disconnect(),W(),0!==h&&cancelAnimationFrame(h);let e=U.current;e&&(tU.delete(e),function(e){if(!v)return;let t=v.glowQueue.indexOf(e);-1!==t&&v.glowQueue.splice(t,1)}(e),function(e){if(!v)return;v.instances.delete(e);let t=v.glowQueue.indexOf(e);-1!==t&&v.glowQueue.splice(t,1),0===v.instances.size&&(X(),function(){var e;if(!v)return;let{gl:t,program:a,buffer:r,frameBitmap:o,dummyTexture:i}=v;try{null==o||o.close(),t.deleteBuffer(r),t.deleteProgram(a),i&&t.deleteTexture(i),null==(e=t.getExtension("WEBGL_lose_context"))||e.loseContext()}catch{}v=null}())}(e)),U.current=null,L.current=null,i&&(i.innerHTML="")}},[j]),(0,o.useEffect)(()=>{let e=U.current;e&&P(e,{opacityMul:Math.max(0,Math.min(1,n)),glowGain:Math.max(0,l)})},[n,l,t]),(0,o.useEffect)(()=>{let e=U.current,t=C.current;if(!e||!t||!h||"dark"!==G)return;e.onAfterFrame=tS;let a=h.flatMap(e=>{let t="current"in e?e:e.ref,a="current"in e?1:e.strength??1;return t.current?[{el:t.current,strength:a}]:[]});for(let{el:r,strength:o}of a)!function(e,t,a,r=1){if(typeof document>"u"||tr.has(e.tagName))return;for(let t of tc)if(t.el===e)return t.strength=r,t;let o=document.createElement("div");o.setAttribute("data-metal-fx-reflection",""),o.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="metal-fx-reflection-canvas";let n=i.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!n)return;let l=document.createElement("canvas");l.className="metal-fx-reflection-stroke-canvas";let s=l.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!s)return;o.appendChild(i),o.appendChild(l);let u=getComputedStyle(e),c=!1;"static"===u.position&&(e.style.position="relative",c=!0);let d=!1;"isolate"!==u.isolation&&(e.style.isolation="isolate",d=!0),e.setAttribute("data-metal-fx-reflect-host",""),e.insertBefore(o,e.firstChild);let h=ts(e),f={el:e,anchor:t,anchorEl:a,strength:r,wrap:o,canvas:i,ctx:n,strokeCanvas:l,strokeCtx:s,cornerRadius:tl(e),hairlineWidth:h.width,hairlineOuterCssPx:h.outerCssPx,appliedPositionRelative:c,appliedIsolation:d,resizeObserver:null,mutationObserver:null};"u">typeof ResizeObserver&&(f.resizeObserver=new ResizeObserver(()=>tu(f)),f.resizeObserver.observe(f.el)),"u">typeof MutationObserver&&(f.mutationObserver=new MutationObserver(()=>tu(f)),f.mutationObserver.observe(f.el,{attributes:!0,attributeFilter:["style","class"]})),tc.add(f),tb(!0)}(r,e,t,o);return()=>{for(let{el:t}of(e.onAfterFrame=void 0,a))!function(e){for(let t of tc)if(t.el===e){(function(e){var t,a;null==(t=e.resizeObserver)||t.disconnect(),e.resizeObserver=null,null==(a=e.mutationObserver)||a.disconnect(),e.mutationObserver=null})(t),t.canvas.width=0,t.canvas.height=0,t.strokeCanvas.width=0,t.strokeCanvas.height=0,t.wrap.parentNode===t.el&&t.el.removeChild(t.wrap),t.el.removeAttribute("data-metal-fx-reflect-host"),t.appliedPositionRelative&&(t.el.style.position=""),t.appliedIsolation&&(t.el.style.isolation=""),tc.delete(t),0===tc.size&&tb(!1);return}}(t)}},[h,G]),(0,o.useEffect)(()=>{let e=C.current,t=U.current;if(!e||!t)return;let a=q(t.cssWidth,t.cssHeight);P(t,{cornerRadius:a}),e.style.setProperty("--mfx-radius",`${a}px`),e.style.borderRadius=`${a}px`},[u,G,t,j]);let Q=(0,o.useMemo)(()=>({...R,"--mfx-strength":String(Math.min(1,Math.max(0,n))),opacity:+!!W,visibility:W?"visible":"hidden",transition:W?"opacity 0.15s ease-out":"none"}),[R,n,W]);return Y?(0,r.jsxs)("div",{...k,ref:C,className:M?`metal-fx-root ${M}`:"metal-fx-root","data-variant":t,"data-shape":j,"data-theme":G,"data-paused":s?"true":void 0,"data-normalize":d?"true":"false",style:Q,children:[(0,r.jsx)("canvas",{ref:S,className:"metal-fx-canvas",style:tA}),(0,r.jsx)("div",{className:"metal-fx-inner","aria-hidden":"true",style:tI}),(0,r.jsx)("div",{ref:O,"aria-hidden":"true",style:{...tF,display:f?"none":void 0}}),m?(0,r.jsx)("div",{ref:B,"aria-hidden":"true",style:tP}):null,(0,r.jsx)("div",{ref:A,className:"metal-fx-content",children:e})]}):(0,r.jsx)("div",{...k,ref:C,className:M?`metal-fx-fallback ${M}`:"metal-fx-fallback","data-metal-fx-unsupported":"",style:{display:"inline-flex",...R},children:e})});tL.displayName="MetalFx",Object.freeze({metalOpacity:.62,shaderScale:2.8,glowGain:2.5,innerShadow:{offsetY:1,blur:.5,alpha:.9}}),Object.freeze({metalOpacity:.8,shaderScale:1.6,core:Object.freeze({r:46,blur:100,a:.94,size:49}),gradient:0,glow:.41}),Object.freeze({enabled:!0,applyTo:"ring",strength:.74,fadeInMs:200,fadeOutMs:350,smoothMs:140,reach:36,blob:13,liquidBlob:10,maxDisp:9,gain:.6,pressGain:.55,pullGain:.49,press:5,liquid:7.5,liquidReach:8,liquidStiffness:53,liquidDamping:9,stiffness:260,damping:13,mass:1,follow:.32,mapRes:2,smooth:.25})}}]);