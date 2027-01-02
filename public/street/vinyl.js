// Orthographic decal projections in body coordinates. The upper half is the
// side elevation (front at left), the lower half is the bonnet, nose at left.
;(()=>{
  const cache=new Map()
  function decal(c){
    if(cache.has(c.id))return cache.get(c.id)
    const sheet=document.createElement('canvas'), ctx=sheet.getContext('2d')
    sheet.width=2048;sheet.height=1024
    ctx.scale(2,2)
    const fill=(d,color,edge,w=2)=>{
      const p=new Path2D(d)
      if(edge){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke(p)}
      ctx.fillStyle=color;ctx.fill(p)
    }
    const label=(str,x,y,size,color,face='Arial Black')=>{
      ctx.fillStyle=color
      ctx.font='italic 1000 '+size+'px "'+face+'", sans-serif'
      ctx.fillText(str,x,y)
    }
    const black='#060708',sand='#ece4c4',blue='#121d45',silver='#a7a5a0',orange='#f4660d', red='#c3221c'
    if(c.id==='p997'){
      const fire=ctx.createLinearGradient(375,228,492,41)
      for(const [a,b] of [[0,'#ffec12'],[.46,'#ff8300'],[.8,'#ff3a00'],[1,'#e71605']])fire.addColorStop(a,b)
      fill('M42 163 Q79 90 154 73 Q193 68 257 48 C235 59 213 73 263 70 Q314 66 367 99 C293 79 284 98 253 106 Q218 85 194 102 L152 118 Q141 111 42 163 M290 235 Q314 217 362 213 C462 206 464 147 398 174 C456 124 522 162 558 132 C620 79 523 92 565 63 Q626 72 673 52 C740 29 769 72 825 59 Q798 75 753 68 Q805 90 868 85 Q849 100 771 95 Q693 80 630 147 L580 231Z',fire,'#e33705',1)
      fill('M380 220 C528 209 462 135 538 164 Q562 177 512 198 Q607 177 555 209 Q509 221 380 220 M574 75 Q618 114 676 63 Q633 105 574 75 M106 98 Q201 53 187 80 Q175 99 106 98 M259 89 Q295 66 339 92Z',black)
      fill('M296 233 L393 220 L578 222 L562 235Z','#ffd822')
      ctx.fillStyle='#252426';ctx.fillRect(0,272,310,222)
      for(let j=0;j<96;j++)for(let k=0;k<69;k++){
        ctx.fillStyle=(j+k)%2?'#19191a':'#303032'
        ctx.fillRect(j*3.2,273+k*3.2,3.2,3.2)
      }
    }else if(c.id==='cayman'){
      const fire=ctx.createLinearGradient(0,51,0,222)
      for(const [a,b] of [[0,'#a30d07'],[.24,'#ed3520'],[.63,'#ff912a'],[1,'#ffed56']])fire.addColorStop(a,b)
      const flame='M63 212 Q75 82 153 89 Q132 60 163 31 Q165 72 211 71 Q196 31 246 18 Q225 42 261 54 Q304 70 284 96 Q287 69 268 78 C245 104 332 127 306 162 Q298 130 271 131 Q318 178 341 204 L489 197 Q495 159 454 142 Q500 136 526 176 C546 118 482 111 521 78 C492 107 572 118 568 171 L594 180 Q605 144 552 139 Q570 119 594 131 Q585 91 560 73 C635 109 592 143 662 155 Q615 106 631 94 Q672 163 694 114 Q678 98 656 75 C635 34 697 41 672 5 C716 38 664 60 733 78 Q723 45 747 39 C742 85 842 78 852 100 C865 54 896 81 918 47 Q939 75 885 111 C871 139 973 130 936 190 Q934 155 910 170 L880 241 L123 241Z'
      fill(flame,fire,'#b4200e',7)
      fill('M242 238 Q275 178 235 123 Q278 149 274 183 L338 215 L491 206 Q546 193 521 150 Q564 155 587 211 L657 211 Q610 169 644 151 Q648 187 731 179 L769 242Z','#ffde40')
      fill('M131 104 Q206 79 207 55 L243 94 L273 110 Q198 92 131 104 M668 57 Q710 117 821 86 L774 129Z','#ffae28')
      for(let j=0;j<9;j++)fill('M'+(335+j*35)+' 222 h3 v4 h-3Z',black)
    }else if(c.id==='gti'){
      fill('M80 48 L490 3 L763 50 Q937 120 622 192 L380 239Z',sand,'#c68226',10)
      fill('M245 200 Q920 137 727 53 Q846 114 245 200',blue)
      label('极速',343,161,112,'#c02119','STKaiti');label('28',592,129,73,sand)
      ctx.strokeStyle=blue;ctx.lineWidth=4;ctx.strokeText('28',592,129)
      label('GReddy',797,71,22,silver)
      fill('M-6 304 Q318 181 509 281 L516 498 Q219 590 -6 461Z',sand,'#d89228',10)
      ctx.save();ctx.translate(259,397);ctx.rotate(Math.PI/2);label('极速',-100,34,101,red,'STKaiti');ctx.restore()
    }else if(c.id==='evo'){
      fill('M78 256 L87 95 L326 16 L231 156 L425 3 L347 100 L550 35 L506 127 L677 38 L559 178 L748 89 L653 192 L778 163 L712 256Z','#fffdf4')
      fill('M515 159 L651 57 L622 105 L692 36 L660 106 L836 57 L709 143 L816 112 L632 222 L691 144 L569 211 L629 135Z','#aa141b')
      fill('M379 91 L463 20 L415 105 L478 65 L342 195Z',blue)
      label('ENKEI',349,203,27,blue);label('HKS',149,412,62,sand)
    }else if(c.id==='se3p'){
      fill('M159 222 L244 99 L528 169 L842 48 L1028 121 L1032 252 L125 252Z','#951221')
      fill('M67 184 L192 61 L390 106 L323 68 L504 95 L602 16 L530 132 L714 33 L667 169 L795 37 L963 0 L788 95 L736 82 L649 210 L665 119 L557 189 L600 148 L476 196 L299 143 L428 209 L185 156Z','#111116','#67636a',4)
      fill('M96 204 L156 94 L270 122 L233 87 L454 129 L395 103 L546 120 L516 163 L318 136 L363 164 L167 134Z','#25242a','#898483',3)
      fill('M68 299 Q312 315 530 243 L470 301 L235 360 L430 323 L97 377 L322 337Z M68 469 Q312 453 530 525 L470 467 L235 408 L430 445 L97 391 L322 431Z',black)
    }else if(c.id==='a80'){
      fill('M68 222 L196 90 Q242 49 373 47 L1010 67 Q765 88 699 139 L1004 103 L452 227Z',silver)
      fill('M100 222 Q83 73 264 64 L923 43 Q801 55 652 158 L339 188 L269 134Z','#0a0d19','#d3c6b6',4)
      fill('M393 156 Q310 121 439 101 L578 84 L480 111 L572 112 L435 142 L494 131Z','#a9250b')
      fill('M390 145 Q340 125 452 108 L421 122 L496 117 L400 139Z','#ff9912')
      for(const d of [-1,1])for(let i=0;i<5;i++){
        const a=384+d*(11+22*i);fill('M22 '+a+' Q310 '+(a-d*20)+' 650 '+(a+d*22)+' L600 '+(a+d*32)+'Z',sand)
      }
    }else if(c.id==='eclipse'){
      for(let j=0;j<6;j++){
        const x=268+51*j
        fill('M'+x+' 68 q-38 49 -6 105 l42 24 -14 -31 q-46 -34 26 -108 l-27 21 5 -19Z',sand)
      }
      // Tiger mask. Each half is drawn from the eye outwards.
      ctx.save();ctx.translate(643,125)
      for(const d of [1,-1]){
        ctx.save();ctx.scale(d,1)
        fill('M-3 -106 L52 -96 L117 -112 L95 -45 L129 -13 L98 9 L125 44 L72 69 L64 97 L9 87 L-3 72Z',orange,black,6)
        fill('M0 13 Q42 32 97 -6 L77 14 L121 43 L49 43 L67 64 L31 50 L14 92 L0 74Z',sand,black,4)
        fill('M6 -32 L42 -47 L72 -48 L68 -24 L37 -13 L15 -18Z','#fff8dd',black,6)
        fill('M11 -32 L41 -38 L33 -13 L18 -14Z M8 -114 L27 -55 L28 -86 L62 -103 L37 -57 L84 -78 L53 -44 L34 -42 L5 -24Z M112 -47 L95 -14 L63 2Z M110 43 L48 24 L69 46Z M0 12 L25 13 L0 32Z M0 63 L30 41 L56 42 L36 86 L0 77Z',black)
        fill('M28 52 L45 47 L35 79Z',sand)
        ctx.restore()
      }
      ctx.restore()
      for(let i=0;i<8;i++)fill('M'+(68+i*44)+' 264 l-31 31 15 71 -8 -64 49 -31 -7 18 39 -42Z M'+(68+i*44)+' 504 l-31 -31 15 -71 -8 64 49 31 -7 -18 39 42Z',sand)
    }
    const texture=new window.__g.THREE.CanvasTexture(sheet)
    texture.anisotropy=4
    cache.set(c.id,texture)
    return texture
  }
  Street.skin=c=>({wrapArt:{value:c.wrap?decal(c):null},wrapOn:{value:+(c.wrap&&c.setup.vinyl===3||false)},halfBody:{value:c.body.L*.5}})
  Street.wrapShader=`
    uniform sampler2D wrapArt;
    uniform float wrapOn,halfBody;
    vec3 coat(vec3 base, vec3 point, vec3 normal, float metalPaint) {
      if(wrapOn<.5||metalPaint<.5)return base;
      vec2 uv=vec2(.5-point.x/(2.*halfBody),.5+point.y/2.24);
      vec4 flank=texture2D(wrapArt,clamp(uv,vec2(.005,.506),vec2(.995,.99)));
      vec4 bonnet=texture2D(wrapArt,vec2(uv.x*1.83,.25-point.z*.257));
      float side=smoothstep(.57,.75,abs(point.z));
      float up=smoothstep(.5,.8,normal.y)*smoothstep(.85,1.08,point.x);
      float tail=smoothstep(1.7,2.1,-point.x);
      vec4 art=mix(flank,bonnet,up*(1.-side));
      return mix(base,pow(art.rgb,vec3(2.2)),art.a*max(side,max(tail*abs(point.z),up))*(1.-smoothstep(.97,1.07,point.y)));
    }`

  // Pixel-sharp object-space Fast & Furious liveries (ZERO UV distortion, works in Showroom & City!)
  Street.ffLiveryShader = (carId) => {
    if (carId === 'r34ff') {
      // Brian O'Conner's 2 Fast 2 Furious Silver + Twin Electric-Blue Center Stripes + Iconic Side Decals
      return `
        vec3 ffCol = vec3(0.58, 0.63, 0.70); // Bayside Platinum Silver (linear)
        vec3 ffBlue = vec3(0.012, 0.17, 0.92); // Electric 2F2F Royal Blue
        vec3 ffDark = vec3(0.015, 0.03, 0.08);
        float ax = vFFPos.x;
        float ay = vFFPos.y;
        float az = abs(vFFPos.z);
        // Laser-straight twin center racing stripes across bumper -> hood -> roof -> trunk (skip interior!)
        float onTop = (smoothstep(0.32, 0.62, abs(vFFN.y)) * step(0.45, ay) + smoothstep(0.48, 0.85, abs(vFFN.x)) * step(az, 0.30) * step(ay, 0.92)) * (1.0 - step(0.36, az));
        onTop = clamp(onTop, 0.0, 1.0);
        float mainSt = 1.0 - smoothstep(0.068, 0.075, abs(az - 0.128));
        float pinSt  = 1.0 - smoothstep(0.008, 0.013, abs(az - 0.232));
        float topMask = clamp(mainSt + pinSt, 0.0, 1.0) * onTop;
        // Authentic 2F2F horizontal sill bars + sleek swept rear-quarter diagonal stripes (strictly OUTER body flank!)
        float onSide = smoothstep(0.52, 0.78, abs(vFFN.z)) * smoothstep(0.76, 0.84, az);
        float diag = ax + ay * 0.78;
        float barLo = (1.0 - smoothstep(0.052, 0.060, abs(ay - 0.34))) * smoothstep(-1.74, -1.66, ax) * (1.0 - smoothstep(1.52, 1.62, ax));
        float barHi = (1.0 - smoothstep(0.024, 0.030, abs(ay - 0.455))) * smoothstep(-1.68, -1.60, ax) * (1.0 - smoothstep(1.32, 1.42, ax));
        float q1 = (1.0 - smoothstep(0.058, 0.066, abs(diag + 0.56))) * smoothstep(0.28, 0.33, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
        float q2 = (1.0 - smoothstep(0.038, 0.046, abs(diag + 0.92))) * smoothstep(0.30, 0.35, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
        float q3 = (1.0 - smoothstep(0.030, 0.038, abs(diag + 1.18))) * smoothstep(0.34, 0.39, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
        float f1 = (1.0 - smoothstep(0.038, 0.046, abs(diag - 1.32))) * smoothstep(0.24, 0.29, ay) * (1.0 - smoothstep(0.68, 0.74, ay));
        float sideBlue = clamp(barLo + barHi + q1 + q2 + q3 + f1, 0.0, 1.0) * onSide;
        ffCol = mix(ffCol, ffBlue, clamp(topMask + sideBlue, 0.0, 1.0));
        ffCol = mix(ffCol, ffDark, (1.0 - smoothstep(0.006, 0.011, abs(az - 0.214))) * onTop * 0.42);
        diffuseColor.rgb = ffCol;
      `
    }
    if (carId === 'eclipse95') {
      // Brian O'Conner's F&F 1 Mitsubishi Eclipse: Candy Lime Green + Twill Carbon Hood + Crisp Geometric Racing Spears
      return `
        vec3 ffLime = vec3(0.11, 0.64, 0.018); // Iconic F&F 1 Candy Lime Green (linear)
        vec3 ffSilver = vec3(0.62, 0.67, 0.73);
        vec3 ffBlue = vec3(0.015, 0.32, 0.95);
        vec3 ffBlack = vec3(0.014, 0.017, 0.022);
        float ax = vFFPos.x;
        float ay = vFFPos.y;
        float az = abs(vFFPos.z);
        // 2x2 diagonal twill weave carbon hood (cleanly covers center hood panel)
        float onHood = smoothstep(0.42, 0.65, vFFN.y) * smoothstep(0.56, 0.64, ax) * (1.0 - smoothstep(0.60, 0.68, az)) * (1.0 - smoothstep(0.95, 1.03, ay));
        float weave = 0.5 + 0.5 * sin((ax + az) * 180.0) * sin((ax - az) * 180.0);
        vec3 carbonCol = mix(vec3(0.018, 0.021, 0.026), vec3(0.058, 0.066, 0.078), weave);
        // Razor-sharp F&F 1 geometric angular silver & blue spears on outer flanks only
        float onSide = smoothstep(0.48, 0.76, abs(vFFN.z)) * smoothstep(0.70, 0.78, az);
        float lineY = 0.40 + 0.14 * smoothstep(-1.45, 1.10, -ax);
        float spearSilver = (1.0 - smoothstep(0.065, 0.076, abs(ay - lineY))) * smoothstep(-1.82, -1.60, ax) * (1.0 - smoothstep(1.18, 1.42, ax));
        float chevron1 = (1.0 - smoothstep(0.044, 0.052, abs((ax - 0.12) + (ay - 0.46) * 1.35))) * smoothstep(0.24, 0.30, ay) * (1.0 - smoothstep(0.78, 0.84, ay));
        float chevron2 = (1.0 - smoothstep(0.052, 0.060, abs((ax + 0.68) + (ay - 0.54) * 1.25))) * smoothstep(0.24, 0.30, ay) * (1.0 - smoothstep(0.90, 0.96, ay));
        float chevron3 = (1.0 - smoothstep(0.036, 0.044, abs((ax + 1.22) + (ay - 0.60) * 1.15))) * smoothstep(0.32, 0.38, ay) * (1.0 - smoothstep(0.92, 0.98, ay));
        float skirtBlue = (1.0 - smoothstep(0.026, 0.034, abs(ay - 0.22))) * smoothstep(-1.05, -0.96, ax) * (1.0 - smoothstep(0.96, 1.05, ax));
        float silverMask = clamp(spearSilver + chevron1, 0.0, 1.0) * onSide;
        float blueMask = clamp(chevron2 + chevron3 + skirtBlue, 0.0, 1.0) * onSide;
        float blackOutline = clamp(
          (1.0 - smoothstep(0.078, 0.090, abs(ay - lineY))) * smoothstep(-1.84, -1.60, ax) * (1.0 - smoothstep(1.18, 1.44, ax))
          + (1.0 - smoothstep(0.064, 0.074, abs((ax + 0.68) + (ay - 0.54) * 1.25))) * smoothstep(0.23, 0.30, ay) * (1.0 - smoothstep(0.91, 0.97, ay)),
          0.0, 1.0
        ) * onSide;
        vec3 col = ffLime;
        col = mix(col, ffBlack, blackOutline * 0.85);
        col = mix(col, ffSilver, silverMask);
        col = mix(col, ffBlue, blueMask);
        col = mix(col, carbonCol, onHood);
        diffuseColor.rgb = col;
      `
    }
    return ''
  }

  // Unified zero-stutter object-space shader for BOTH iconic Fast & Furious liveries (mode 3/7)
  // AND custom street decals (1=Le Mans Stripes, 2=Underground Bolts, 4=JDM Drift, 5=Blacklist Flames, 6=Carbon Hood+Roof)
  // plus Chameleon iridescence angle shift! Compiles once per material, switches instantaneously via uniforms.
  const UNIVERSAL_DECAL_GLSL = `
    vec3 baseCol = diffuseColor.rgb;
    float ax = vFFPos.x;
    float ay = vFFPos.y;
    float az = abs(vFFPos.z);
    if (uChameleon > 0.5) {
      vec3 vDir = normalize(-vFFViewPos);
      float fres = pow(1.0 - clamp(abs(dot(normalize(vFFViewN), vDir)), 0.0, 1.0), 1.8);
      vec3 shiftA = vec3(baseCol.b * 0.85 + 0.12, baseCol.r * 0.65 + 0.18, baseCol.g * 0.9 + 0.25);
      vec3 shiftB = vec3(0.42, 0.06, 0.68);
      baseCol = mix(baseCol, mix(shiftA, shiftB, 0.45), fres * 0.72);
    }
    if (uDecalMode > 0.5 && uDecalMode < 1.5) {
      // 1: Dual Le Mans Racing Stripes + Pinstripes across nose, hood, roof, trunk
      float onTop = (smoothstep(0.32, 0.64, abs(vFFN.y)) * step(0.42, ay)
        + smoothstep(0.48, 0.84, abs(vFFN.x)) * step(az, 0.34) * step(ay, 0.94)) * (1.0 - step(0.38, az));
      float mainSt = 1.0 - smoothstep(0.072, 0.080, abs(az - 0.132));
      float pinSt  = 1.0 - smoothstep(0.010, 0.016, abs(az - 0.238));
      float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));
      vec3 stripeCol = luma > 0.42 ? vec3(0.03, 0.035, 0.045) : vec3(0.86, 0.89, 0.94);
      baseCol = mix(baseCol, stripeCol, clamp(mainSt + pinSt, 0.0, 1.0) * clamp(onTop, 0.0, 1.0));
    } else if (uDecalMode >= 1.5 && uDecalMode < 2.5) {
      // 2: Underground 2 Neon-Silver Lightning Slashes + Rocker Strip
      float onSide = smoothstep(0.46, 0.76, abs(vFFN.z)) * smoothstep(0.68, 0.78, az);
      float diag = ax * 0.85 + ay * 1.15;
      float bolt1 = (1.0 - smoothstep(0.056, 0.066, abs(diag - 0.48))) * smoothstep(0.22, 0.30, ay) * (1.0 - smoothstep(0.88, 0.96, ay));
      float bolt2 = (1.0 - smoothstep(0.042, 0.052, abs(diag + 0.12))) * smoothstep(0.24, 0.32, ay) * (1.0 - smoothstep(0.92, 0.98, ay));
      float bolt3 = (1.0 - smoothstep(0.034, 0.044, abs(diag + 0.68))) * smoothstep(0.28, 0.36, ay) * (1.0 - smoothstep(0.92, 0.98, ay));
      float sill = (1.0 - smoothstep(0.034, 0.044, abs(ay - 0.28))) * smoothstep(-1.62, -1.52, ax) * (1.0 - smoothstep(1.38, 1.48, ax));
      baseCol = mix(baseCol, vec3(0.02, 0.025, 0.035), clamp(bolt1 + bolt2 + sill, 0.0, 1.0) * onSide * 0.55);
      baseCol = mix(baseCol, vec3(0.04, 0.78, 0.98), clamp(bolt2 + sill, 0.0, 1.0) * onSide);
      baseCol = mix(baseCol, vec3(0.82, 0.86, 0.92), clamp(bolt1 + bolt3, 0.0, 1.0) * onSide);
    } else if (uDecalMode >= 2.5 && uDecalMode < 3.5) {
      // 3: Iconic 2 Fast 2 Furious R34 Skyline GT-R Silver + Twin Electric-Blue Stripes
      vec3 ffCol = vec3(0.58, 0.63, 0.70);
      vec3 ffBlue = vec3(0.012, 0.17, 0.92);
      vec3 ffDark = vec3(0.015, 0.03, 0.08);
      float onTop = (smoothstep(0.32, 0.62, abs(vFFN.y)) * step(0.45, ay) + smoothstep(0.48, 0.85, abs(vFFN.x)) * step(az, 0.30) * step(ay, 0.92)) * (1.0 - step(0.36, az));
      onTop = clamp(onTop, 0.0, 1.0);
      float mainSt = 1.0 - smoothstep(0.068, 0.075, abs(az - 0.128));
      float pinSt  = 1.0 - smoothstep(0.008, 0.013, abs(az - 0.232));
      float topMask = clamp(mainSt + pinSt, 0.0, 1.0) * onTop;
      float onSide = smoothstep(0.52, 0.78, abs(vFFN.z)) * smoothstep(0.76, 0.84, az);
      float diag = ax + ay * 0.78;
      float barLo = (1.0 - smoothstep(0.052, 0.060, abs(ay - 0.34))) * smoothstep(-1.74, -1.66, ax) * (1.0 - smoothstep(1.52, 1.62, ax));
      float barHi = (1.0 - smoothstep(0.024, 0.030, abs(ay - 0.455))) * smoothstep(-1.68, -1.60, ax) * (1.0 - smoothstep(1.32, 1.42, ax));
      float q1 = (1.0 - smoothstep(0.058, 0.066, abs(diag + 0.56))) * smoothstep(0.28, 0.33, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
      float q2 = (1.0 - smoothstep(0.038, 0.046, abs(diag + 0.92))) * smoothstep(0.30, 0.35, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
      float q3 = (1.0 - smoothstep(0.030, 0.038, abs(diag + 1.18))) * smoothstep(0.34, 0.39, ay) * (1.0 - smoothstep(0.95, 1.00, ay));
      float f1 = (1.0 - smoothstep(0.038, 0.046, abs(diag - 1.32))) * smoothstep(0.24, 0.29, ay) * (1.0 - smoothstep(0.68, 0.74, ay));
      float sideBlue = clamp(barLo + barHi + q1 + q2 + q3 + f1, 0.0, 1.0) * onSide;
      ffCol = mix(ffCol, ffBlue, clamp(topMask + sideBlue, 0.0, 1.0));
      ffCol = mix(ffCol, ffDark, (1.0 - smoothstep(0.006, 0.011, abs(az - 0.214))) * onTop * 0.42);
      baseCol = ffCol;
    } else if (uDecalMode >= 3.5 && uDecalMode < 4.5) {
      // 4: JDM Drift / Street Team Graphics + Carbon Hood
      float onHood = smoothstep(0.42, 0.68, vFFN.y) * smoothstep(0.55, 0.65, ax) * (1.0 - smoothstep(0.62, 0.70, az)) * (1.0 - smoothstep(0.98, 1.08, ay));
      float weave = 0.5 + 0.5 * sin((ax + az) * 185.0) * sin((ax - az) * 185.0);
      vec3 carb = mix(vec3(0.018, 0.021, 0.026), vec3(0.062, 0.070, 0.082), weave);
      float onSide = smoothstep(0.46, 0.76, abs(vFFN.z)) * smoothstep(0.68, 0.78, az);
      float rearSplit = smoothstep(-0.25, 0.08, -ax + (ay - 0.5) * 0.95);
      float chev1 = (1.0 - smoothstep(0.042, 0.052, abs((ax + 0.10) - (ay - 0.48) * 1.15))) * smoothstep(0.22, 0.30, ay) * (1.0 - smoothstep(0.94, 1.0, ay));
      float chev2 = (1.0 - smoothstep(0.026, 0.036, abs((ax - 0.18) - (ay - 0.48) * 1.15))) * smoothstep(0.22, 0.30, ay) * (1.0 - smoothstep(0.92, 0.98, ay));
      // Crisp geometric sponsor-stack blocks on lower front door
      float doorX = smoothstep(0.05, 0.12, ax) * (1.0 - smoothstep(0.72, 0.78, ax));
      float stack = (step(0.55, fract(ay * 13.0)) * smoothstep(0.28, 0.31, ay) * (1.0 - smoothstep(0.62, 0.65, ay))) * doorX;
      baseCol = mix(baseCol, vec3(0.035, 0.04, 0.052), rearSplit * onSide * 0.82);
      baseCol = mix(baseCol, vec3(0.92, 0.14, 0.18), chev1 * onSide);
      baseCol = mix(baseCol, vec3(0.92, 0.94, 0.96), clamp(chev2 + stack * 0.88, 0.0, 1.0) * onSide);
      baseCol = mix(baseCol, carb, onHood);
    } else if (uDecalMode >= 4.5 && uDecalMode < 5.5) {
      // 5: Blacklist Hot-Rod Tribal Flames (layered gold -> orange -> crimson)
      float onSide = smoothstep(0.45, 0.75, abs(vFFN.z)) * smoothstep(0.68, 0.78, az);
      float onHood = smoothstep(0.40, 0.68, vFFN.y) * smoothstep(0.52, 0.68, ax) * (1.0 - smoothstep(0.66, 0.76, az));
      float wave1 = sin(ax * 6.5 + ay * 9.0) * 0.085 + sin(ax * 13.0 - ay * 6.0) * 0.04;
      float tongue = smoothstep(-0.85, 0.65, ax + wave1 * 3.8) * (1.0 - smoothstep(0.55 + wave1, 0.72 + wave1, ay)) * smoothstep(0.18, 0.28, ay);
      float inner = smoothstep(-0.35, 0.95, ax + wave1 * 3.2) * (1.0 - smoothstep(0.44 + wave1 * 0.7, 0.56 + wave1 * 0.7, ay)) * smoothstep(0.20, 0.30, ay);
      vec3 flameCol = mix(vec3(0.78, 0.04, 0.02), vec3(1.0, 0.42, 0.02), smoothstep(0.1, 0.7, tongue));
      flameCol = mix(flameCol, vec3(1.0, 0.88, 0.14), inner);
      float hWave = sin(az * 14.0 + ax * 5.0) * 0.16;
      float hFlame = smoothstep(0.82 + hWave, 1.48 + hWave, ax) * onHood;
      baseCol = mix(baseCol, flameCol, clamp(tongue * onSide + hFlame * 0.92, 0.0, 1.0));
    } else if (uDecalMode >= 5.5 && uDecalMode < 6.5) {
      // 6: Full 2x2 Twill Carbon Fiber Hood + Roof + Trunk Center Insert
      float onTop = smoothstep(0.44, 0.72, vFFN.y) * (1.0 - smoothstep(0.58, 0.68, az));
      float weave = 0.5 + 0.5 * sin((ax + az) * 195.0) * sin((ax - az) * 195.0);
      vec3 carb = mix(vec3(0.016, 0.019, 0.024), vec3(0.068, 0.076, 0.088), weave);
      float pin = (1.0 - smoothstep(0.008, 0.016, abs(az - 0.61))) * smoothstep(0.44, 0.72, vFFN.y);
      baseCol = mix(baseCol, carb, onTop);
      baseCol = mix(baseCol, vec3(0.88, 0.12, 0.16), pin * 0.85);
    } else if (uDecalMode >= 6.5) {
      // 7: Iconic F&F 1 Brian O'Conner Mitsubishi Eclipse GSX
      vec3 ffLime = vec3(0.11, 0.64, 0.018);
      vec3 ffSilver = vec3(0.62, 0.67, 0.73);
      vec3 ffBlue = vec3(0.015, 0.32, 0.95);
      vec3 ffBlack = vec3(0.014, 0.017, 0.022);
      float onHood = smoothstep(0.42, 0.65, vFFN.y) * smoothstep(0.56, 0.64, ax) * (1.0 - smoothstep(0.60, 0.68, az)) * (1.0 - smoothstep(0.95, 1.03, ay));
      float weave = 0.5 + 0.5 * sin((ax + az) * 180.0) * sin((ax - az) * 180.0);
      vec3 carbonCol = mix(vec3(0.018, 0.021, 0.026), vec3(0.058, 0.066, 0.078), weave);
      float onSide = smoothstep(0.48, 0.76, abs(vFFN.z)) * smoothstep(0.70, 0.78, az);
      float lineY = 0.40 + 0.14 * smoothstep(-1.45, 1.10, -ax);
      float spearSilver = (1.0 - smoothstep(0.065, 0.076, abs(ay - lineY))) * smoothstep(-1.82, -1.60, ax) * (1.0 - smoothstep(1.18, 1.42, ax));
      float chevron1 = (1.0 - smoothstep(0.044, 0.052, abs((ax - 0.12) + (ay - 0.46) * 1.35))) * smoothstep(0.24, 0.30, ay) * (1.0 - smoothstep(0.78, 0.84, ay));
      float chevron2 = (1.0 - smoothstep(0.052, 0.060, abs((ax + 0.68) + (ay - 0.54) * 1.25))) * smoothstep(0.24, 0.30, ay) * (1.0 - smoothstep(0.90, 0.96, ay));
      float chevron3 = (1.0 - smoothstep(0.036, 0.044, abs((ax + 1.22) + (ay - 0.60) * 1.15))) * smoothstep(0.32, 0.38, ay) * (1.0 - smoothstep(0.92, 0.98, ay));
      float skirtBlue = (1.0 - smoothstep(0.026, 0.034, abs(ay - 0.22))) * smoothstep(-1.05, -0.96, ax) * (1.0 - smoothstep(0.96, 1.05, ax));
      float silverMask = clamp(spearSilver + chevron1, 0.0, 1.0) * onSide;
      float blueMask = clamp(chevron2 + chevron3 + skirtBlue, 0.0, 1.0) * onSide;
      float blackOutline = clamp(
        (1.0 - smoothstep(0.078, 0.090, abs(ay - lineY))) * smoothstep(-1.84, -1.60, ax) * (1.0 - smoothstep(1.18, 1.44, ax))
        + (1.0 - smoothstep(0.064, 0.074, abs((ax + 0.68) + (ay - 0.54) * 1.25))) * smoothstep(0.23, 0.30, ay) * (1.0 - smoothstep(0.91, 0.97, ay)),
        0.0, 1.0
      ) * onSide;
      vec3 col = ffLime;
      col = mix(col, ffBlack, blackOutline * 0.85);
      col = mix(col, ffSilver, silverMask);
      col = mix(col, ffBlue, blueMask);
      col = mix(col, carbonCol, onHood);
      baseCol = col;
    }
    diffuseColor.rgb = baseCol;
  `

  Street.installPaintDecalShader = (mat, decalMode = 0, chameleon = 0) => {
    if (!mat) return
    mat.userData.uDecalMode = mat.userData.uDecalMode || { value: 0 }
    mat.userData.uChameleon = mat.userData.uChameleon || { value: 0 }
    mat.userData.uDecalMode.value = decalMode
    mat.userData.uChameleon.value = chameleon
    if (mat.userData._hasUniversalDecal) return
    mat.userData._hasUniversalDecal = true
    const prevCompile = mat.onBeforeCompile
    mat.onBeforeCompile = function (sh, r) {
      if (typeof prevCompile === 'function') prevCompile.call(this, sh, r)
      sh.uniforms.uDecalMode = mat.userData.uDecalMode
      sh.uniforms.uChameleon = mat.userData.uChameleon
      if (!sh.vertexShader.includes('vFFPos')) {
        sh.vertexShader = sh.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vFFPos; varying vec3 vFFN; varying vec3 vFFViewPos; varying vec3 vFFViewN;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFFPos = transformed; vFFN = normalize(normal); vFFViewPos = (modelViewMatrix * vec4(transformed, 1.0)).xyz; vFFViewN = normalize(normalMatrix * normal);')
      }
      if (!sh.fragmentShader.includes('uDecalMode')) {
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float uDecalMode; uniform float uChameleon;\nvarying vec3 vFFPos; varying vec3 vFFN; varying vec3 vFFViewPos; varying vec3 vFFViewN;')
          .replace('#include <color_fragment>', '#include <color_fragment>\n{\n' + UNIVERSAL_DECAL_GLSL + '\n}')
      }
    }
    const prevKey = mat.customProgramCacheKey
    mat.customProgramCacheKey = function () {
      let base = ''
      try { base = typeof prevKey === 'function' ? prevKey.call(this) : '' } catch {}
      return base + '_uniDecalV1'
    }
    mat.needsUpdate = true
  }

  Street.resolveDecalUniform = (carId, vinylMode) => {
    if (vinylMode === 3) {
      if (carId === 'r34ff') return 3
      if (carId === 'eclipse95') return 7
      return 0 // factory GLB texture handles MW/F&F livery
    }
    if (vinylMode === 1 || vinylMode === 2 || vinylMode === 4 || vinylMode === 5 || vinylMode === 6) return vinylMode
    return 0
  }

  Street.applyFFLiveryStudio = (mat, carId, vinylMode, chameleon = 0) => {
    const code = Street.resolveDecalUniform(carId, vinylMode)
    Street.installPaintDecalShader(mat, code, chameleon)
    if (code === 3 || code === 7) {
      mat.map = null
      mat.color.setHex(0xffffff)
    }
  }
})()
