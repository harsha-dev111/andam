/* Andam rule engine. Pure functions: same inputs and rule version give the same look. */
{
const T=globalThis.VT, find=(l,id)=>l.find(x=>(x.id??x[0])===id), lab=(l,id)=>{const f=find(l,id);return f?(f.label??f[1]):''};
const RULES='2.0';
const blank=()=>({v:1,adult:false,method:'quiz',name:'',tone:null,toneSource:'',under:null,type:null,traits:[],concerns:[],acne:null,acneMore:[],avoid:[],avoidOther:'',
 occ1:null,occ2:null,occOther:'',date:'',outfit:{cat:null,sub:null,c1:null,c2:null,fabric:null,emb:null,embc:null,form:null,jewel:null,neck:null,hair:null},
 env:{loc:null,time:null,light:null,level:null,dur:null,temp:null,hum:null,expo:null,ac:null,sweat:null,rain:null},photo:[],
 pref:{intensity:null,finish:null,coverage:null,lip:null,eye:null,cheek:null,colour:null,family:null,skill:null,budget:null},
 owned:[],off:[],on:[],pick:{},face:'a',showUnchecked:false,avoidWhy:null,learn:{depth:0,under:0,wear:0,paused:[],notes:[],finish:null,dir:null,not:null}});

/* Five-question skin check. Q4 can now settle a disagreement between Q1 and Q2. */
const quiz=a=>{
 if(a[0]==null||a[1]==null)return null;
 const s={dry:0,normal:0,oily:0,combination:0};s[a[0]]+=3;s[a[1]]+=3;
 if(a[3]==='often')s.dry+=2;if(a[3]==='sometimes')s.dry+=1;
 const r=Object.entries(s).sort((x,y)=>y[1]-x[1]),lead=r[0][1]-r[1][1],traits=[];
 if(a[2]==='often')traits.push('sensitive');if(a[4]==='yes')traits.push('dehydrated');
 const pair=[a[0],a[1]].sort().join();
 if(a[0]===a[1])return{type:r[0][0],sure:true,traits,why:'Your answers point the same way.'};
 if(lead>=2)return{type:r[0][0],sure:false,traits,why:'Your answers were mixed, and frequent flaking tipped it. Change it if it feels wrong.'};
 if(pair==='dry,oily')return{type:'combination',sure:false,traits,why:'You described both dryness and shine, so combination is our best guess. Change it if it feels wrong.'};
 return{type:r[0][0],sure:false,traits,why:'Your answers were mixed, so treat this as a starting point and change it if it feels wrong.'};
};

const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toH=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,p)=>{const x=hx(a),y=hx(b);return toH(x.map((v,i)=>v+(y[i]-v)*p))};
const lab3=h=>{let[r,g,b]=hx(h).map(v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92});
 const f=v=>v>.008856?Math.cbrt(v):7.787*v+16/116,x=f((r*.4124+g*.3576+b*.1805)/.95047),y=f(r*.2126+g*.7152+b*.0722),z=f((r*.0193+g*.1192+b*.9505)/1.08883);
 return[116*y-16,500*(x-y),200*(y-z)]};
const estimate=hex=>{const L=lab3(hex),d=T.tones.map(t=>{const q=lab3(t.hex);return[t.id,Math.hypot((L[0]-q[0]),(L[1]-q[1])*.5,(L[2]-q[2])*.5)]}).sort((a,b)=>a[1]-b[1]);
 const hue=Math.atan2(L[2],L[1])*180/Math.PI;
 const u=L[1]<5&&L[2]>8?['olive','neutral_warm']:hue>66?['warm','olive']:hue>58?['neutral_warm','warm']:hue>50?['neutral','neutral_warm']:hue>42?['neutral_cool','neutral']:['cool','neutral_cool'];
 return{tone:d[0][0],alt:d[1][0],under:u,L:L[0]}};

const LIPS={ /* family: light, medium, deep skin */
 nude_w:['#C08A6E','#A9654A','#824330'],nude_n:['#BF8579','#A2625A','#7D413C'],nude_c:['#B97F82','#9B5B66','#753C4A'],
 rose_w:['#C9665A','#AE4C42','#8E3A32'],rose_n:['#C2606A','#A5455A','#86324A'],rose_c:['#BC5474','#9A3C60','#7B2B4E'],
 bold_w:['#C93A24','#B3301C','#93240F'],bold_n:['#BD1E33','#A3182B','#861221'],bold_c:['#AE1546','#93103D','#760C32'],
 rose:['#C2606A','#A5455A','#86324A'],berry:['#A8325E','#8C2450','#6E1A41'],terracotta:['#C4694A','#A84E32','#863820'],plum:['#8E3E6B','#722E58','#571F44'],red:['#BD1E33','#A3182B','#861221'],coral:['#E0705C','#CB5440','#A93E2C'],nude:['#C08A6E','#A2625A','#7D413C']};
const LN={nude_w:'caramel nude',nude_n:'rosewood nude',nude_c:'mauve nude',rose_w:'terracotta rose',rose_n:'warm rose',rose_c:'berry rose',bold_w:'brick red',bold_n:'true red',bold_c:'wine red',rose:'rose',berry:'berry',terracotta:'terracotta',plum:'plum',red:'classic red',coral:'coral',nude:'brown nude'};
const METAL={gold:['Gold','#C79A45'],bronze:['Bronze','#9A6236'],copper:['Copper','#B5653C'],rosegold:['Rose gold','#C08372'],silver:['Silver','#AFB3BC'],pewter:['Pewter','#7E7B86'],champagne:['Champagne','#DCC19B']};
const LVL={barely:0,natural:1,minimal:2,soft:3,full:4,bridal:5,editorial:6};

const build=S=>{
 const s={...blank(),...S,outfit:{...blank().outfit,...S.outfit},env:{...blank().env,...S.env},pref:{...blank().pref,...S.pref},learn:{...blank().learn,...S.learn}};
 const occ=find(T.occ,s.occ1)||find(T.occ,'daily'),occ2=s.occ2&&s.occ2!==occ.id?find(T.occ,s.occ2):null,d=occ.d;
 const assumed=[],notes=[],known=[];
 const get=(v,def,name)=>{if(v&&v!=='unsure'&&v!=='not_sure'){known.push(name);return v}assumed.push(name);return def};
 /* skin */
 const tone0=s.tone||5;if(s.tone)known.push('Skin tone');else assumed.push('Skin tone');
 const tone=Math.max(1,Math.min(10,tone0+s.learn.depth));
 let under=get(s.under,'neutral','Undertone');
 const ul=['cool','neutral_cool','neutral','neutral_warm','warm'];
 if(s.learn.under&&under!=='olive')under=ul[Math.max(0,Math.min(4,ul.indexOf(under)+s.learn.under))];
 const type=get(s.type,'combination','Skin type');
 const has=x=>s.traits.includes(x)||s.concerns.includes(x);
 const sens=has('sensitive')||has('barrier'),dehyd=has('dehydrated'),acne=has('acne_prone')||has('active_acne')||['mild','moderate','high'].includes(s.acne),highAcne=s.acne==='high'||s.acneMore.includes('deep');
 const oily=type==='oily',dry=type==='dry',combo=type==='combination';
 /* setting */
 const e={loc:get(s.env.loc,d.loc==='not_sure'?'mixed':d.loc,'Location'),time:get(s.env.time,d.time,'Time of day'),light:get(s.env.light,d.light==='unsure'?'mixed':d.light,'Main light'),level:s.env.level||'medium',dur:get(s.env.dur,d.dur,'Event length'),temp:get(s.env.temp,'warm','Temperature'),hum:get(s.env.hum,'moderate','Humidity'),ac:get(s.env.ac,'mixed','Air conditioning'),sweat:get(s.env.sweat,d.sweat,'Activity'),rain:s.env.rain||'no'};
 e.expo=s.env.expo||(e.loc==='outdoor'?'outdoors':e.loc==='indoor'?'indoors':'transitions');
 const photo=s.photo.length?s.photo:(assumed.push('Photography'),d.photo==='none'?['none']:[d.photo]);if(s.photo.length)known.push('Photography');
 const flash=photo.includes('flash')||e.light==='flash',cam=!photo.includes('none');
 const long=e.dur==='4to8'||e.dur==='over8',humid=e.hum==='high',hot=e.temp==='hot',wr=humid||e.rain==='yes'||e.sweat==='high'||occ.id==='bride',dayl=['morning','afternoon','golden'].includes(e.time)&&(e.loc!=='indoor'||e.expo!=='indoors'||e.light==='daylight');
 /* outfit */
 const o=s.outfit,oc=find(T.colours,o.c1),oc2=find(T.colours,o.c2);if(oc)known.push('Outfit colour');else assumed.push('Outfit colour');
 const form=o.form||d.form,emb=o.emb||(form==='bridal'?'heavy':form==='festive'?'moderate':'minimal');
 /* preferences are filters: they are applied before anything is scored */
 const P=s.pref,int=P.intensity||d.intensity,lv=LVL[int];(P.intensity?known:assumed).push('Intensity');
 const skill=P.skill||'easy';(P.skill?known:assumed).push('Skill level');
 let finish=P.finish||s.learn.finish||(oily||humid&&!dry?'natural':dry||dehyd?'dewy':'satin');(P.finish?known:assumed).push('Finish');
 let cov=P.coverage||['sheer','light','light','medium','full','buildable','medium'][lv];(P.coverage?known:assumed).push('Coverage');
 if(highAcne&&!P.coverage&&['medium','full','buildable'].includes(cov))cov='light';
 (P.budget?known:assumed).push('Budget');
 const eye=P.eye||(lv<=1?'minimal':lv===2?'neutral':lv===6?'colourful':lv===4?'smoky':'shimmer');
 const lip=P.lip||(lv<=1?'tinted':lv===4?'bold':'satin');
 const cheek=P.cheek||'blush';
 /* colour direction: user preference, then undertone */
 const uw={cool:'c',neutral_cool:'c',neutral:'n',neutral_warm:'w',warm:'w',olive:'n'}[under];
 const dir=P.colour==='warm'?'w':P.colour==='cool'?'c':P.colour==='neutral'?'n':s.learn.dir||uw;
 const band=tone<=3?0:tone<=7?1:2;
 const custom=P.colour==='custom'&&P.family;
 let lk=custom||((lip==='bold'?'bold_':lip==='nude'||(eye==='smoky'&&!P.lip)?'nude_':'rose_')+dir);if(!custom&&s.learn.not===lk&&!P.colour)lk=lk.replace(/_./,m=>({_w:'_n',_n:dir==='c'?'_c':'_w',_c:'_n'}[m]));
 const lipHex=LIPS[lk][band],lipName=LN[lk];
 const jew=o.jewel&&o.jewel!=='unsure'&&o.jewel!=='none'?o.jewel:null;
 const metalSig=o.embc==='gold'||o.embc==='silver'?o.embc:jew==='gold'?'gold':jew==='silver'||jew==='oxidised'?'silver':jew==='pearls'?'pearl':oc?.id==='gold'?'gold':oc?.id==='silver'?'silver':null;
 let mk;
 if(P.colour==='cool')mk=metalSig==='gold'?'rosegold':'pewter';
 else if(metalSig==='gold')mk=dir==='c'?'rosegold':band===2?'gold':band===0?'champagne':'bronze';
 else if(metalSig==='silver')mk=o.jewel==='oxidised'?'pewter':'silver';
 else if(metalSig==='pearl')mk='champagne';
 else mk=dir==='w'?(band===2?'copper':'bronze'):dir==='c'?'pewter':'rosegold';
 const metal={id:mk,name:METAL[mk][0],hex:METAL[mk][1]};
 const taupe={w:['#A67B5B','#7C4E32','#5A3320'],n:['#A28076','#79534C','#552F2D'],c:['#9A7C88','#6E4C5E','#4D2E40']}[dir][band];
 const pop=oc&&!['white','beige','black','multi','grey'].includes(oc.id)?oc.hex:oc2&&!['white','beige','black'].includes(oc2.id)?oc2.hex:{w:'#B4632F',n:'#2F7A78',c:'#5B4A96'}[dir];
 const popName=oc&&!['white','beige','black','multi','grey'].includes(oc.id)?oc.label:oc2&&!['white','beige','black'].includes(oc2.id)?oc2.label:{w:'copper',n:'teal',c:'violet'}[dir];
 const lid={neutral:taupe,minimal:mix(taupe,T.tones[tone-1].hex,.45),winged:mix(taupe,T.tones[tone-1].hex,.25),smoky:mix(taupe,'#17131A',.62),colourful:mix(pop,taupe,.18),shimmer:metal.hex}[eye];
 const lidName={neutral:{w:'warm brown',n:'soft taupe',c:'mauve taupe'}[dir],minimal:'a wash of '+{w:'warm brown',n:'taupe',c:'mauve'}[dir],winged:'sheer '+{w:'brown',n:'taupe',c:'mauve'}[dir]+' with a winged line',smoky:'smoked '+{w:'espresso',n:'charcoal brown',c:'plum charcoal'}[dir],colourful:String(popName).toLowerCase()+' softened with '+{w:'brown',n:'taupe',c:'mauve'}[dir],shimmer:metal.name.toLowerCase()+' shimmer'}[eye];
 const blushHex={w:['#EE9C7E','#D8704E','#B2472C'],n:['#E88E90','#CC5F66','#A53C48'],c:['#E5849F','#C2527A','#97335C']}[custom&&['berry','plum','rose'].includes(custom)?'c':custom&&['coral','terracotta'].includes(custom)?'w':dir][band];
 const blushName={w:['peach','warm coral','brick'],n:['soft rose','rose','deep rose'],c:['cool pink','berry pink','deep berry']}[custom&&['berry','plum','rose'].includes(custom)?'c':custom&&['coral','terracotta'].includes(custom)?'w':dir][band];

 /* how competing signals were settled */
 if(P.intensity&&LVL[d.intensity]>=lv+2)notes.push(['Your preference wins',`${occ.label} often calls for more, but you asked for ${lab(T.intensity,int).toLowerCase()}. We kept it soft and put the effort into wear and comfort.`]);
 if(P.intensity&&lv>=LVL[d.intensity]+2)notes.push(['Bolder than usual',`You chose ${lab(T.intensity,int).toLowerCase()} for ${occ.label.toLowerCase()}. The look keeps your choice and stays balanced by leading with one feature.`]);
 if(['dewy','radiant','luminous'].includes(finish)&&(oily||humid))notes.push(['Glow without the slip',`You want ${finish} skin, and ${oily?'your skin is oily':'it will be humid'}. Keep glow on the cheekbones and powder only the T-zone.`]);
 if(finish==='matte'&&(dry||dehyd))notes.push(['Matte, without tightness','Matte can cling to dry areas, so hydration comes first and powder stays light.']);
 if((oily||combo)&&dehyd)notes.push(['Oily and dehydrated','Both can be true. Light hydration stays in, and oil control goes only where you need it.']);
 if(metalSig==='gold'&&P.colour==='cool')notes.push(['Gold outfit, cool colours','Your cool palette stays. Rose gold on the eyes links it to the gold.']);
 if(flash&&['radiant','luminous','dewy'].includes(finish))notes.push(['Glow and flash','Reflective products can look brighter in flash. Take a test photo before you leave.']);
 if(highAcne)notes.push(['Painful breakouts','Keep the base light and leave sore areas alone. If breakouts are painful, lasting or scarring, please see a dermatologist.']);
 if(has('acne_marks')&&!acne)notes.push(['Marks are not breakouts','We suggest spot coverage for marks and no acne treatment.']);
 if(emb==='heavy'&&lv>=4)notes.push(['Detailed outfit','With heavy embroidery, let either the eyes or the lips lead, not both.']);
 if(P.lip==='bold'&&['smoky','colourful'].includes(P.eye))notes.push(['Two strong features','You chose a bold lip and a strong eye. Both stay. Keep blush soft so the look holds together.']);
 if(occ.id==='holi')notes.push(['Before the colours','Use a richer moisturiser and lip balm, keep makeup minimal and avoid eye glitter.']);
 let swap=null;
 if(occ2){const a=LVL[d.intensity],b=LVL[occ2.d.intensity];
  swap=b>a?`From ${occ.label.toLowerCase()} to ${occ2.label.toLowerCase()}: deepen the lip, add ${metal.name.toLowerCase()} to the lid centre and press powder on the T-zone.`:b<a?`From ${occ.label.toLowerCase()} to ${occ2.label.toLowerCase()}: blot, soften the lip with a tissue and skip any extra shimmer.`:`This look carries from ${occ.label.toLowerCase()} to ${occ2.label.toLowerCase()} with a quick blot and a fresh lip.`;
  notes.push(['Two occasions',`${occ.label} leads the look. ${occ2.label} shapes the touch-up plan.`])}

 /* ---------- kit: smallest sufficient set, spec first, then product ---------- */
 const want=[],add=(t,need,vary,why)=>{if(!want.some(w=>w.t===t))want.push({t,need,vary,why})};
 const R='required',M='recommended',Z='optional',low=skill==='easy';
 add('cleanser',Z,oily||combo?['Gel']:['Cream'],'Start with clean skin. Skip it if you already have one you like.');
 if(dry||dehyd||has('dull'))add('serum',Z,['Hydrating'],dehyd?'Your skin may lack water, even if it looks oily.':'Adds comfort under makeup.');
 add('moisturiser',M,dry||e.temp==='cool'||e.hum==='low'?['Cream']:oily||humid||acne?['Gel']:['Lotion'],oily?'Oily skin still needs light moisture, or base can look patchy.':dry?'Helps base sit smoothly over dry areas.':'Gives your base an even surface.');
 if(dayl)add('sunscreen',R,sens?['Mineral']:oily||humid?['Gel']:dry?['Cream']:['Fluid'],'You will be in daylight. Apply it as the last skincare step.');
 if(['matte','bold'].includes(lip)||dry)add('lip_balm',Z,dry||sens?['Repairing']:['Hydrating'],'Softens lips before colour.');
 if(lv>=3||long||oily||has('pores'))add('primer',lv>=4||(long&&(oily||humid))?M:Z,oily||finish==='matte'?['Mattifying']:has('pores')?['Pore-blurring']:long&&humid?['Gripping']:['radiant','luminous'].includes(finish)?['Illuminating']:['Hydrating'],long?'Helps makeup hold over a long event.':'Smooths the areas you want to refine.');
 const spots=has('hyperpigmentation')||has('melasma')||has('acne_marks'),cv=band===0?'Peach':band===1?'Salmon-orange':'Deep orange';
 if(lv>=1&&(has('dark_circles')||(spots&&cov!=='sheer')))add('corrector',lv>=2?M:Z,[cv],`${has('dark_circles')?'For under-eye darkness':'For darker marks'}, only where needed. This tone suits your depth better than one universal shade.`);
 else if(lv>=1&&has('redness'))add('corrector',Z,['Green'],'A thin layer on red areas only.');
 const baseT=cov==='sheer'?'skin_tint':cov==='light'?(oily||combo?'skin_tint':'bb'):'foundation';
 const FV={skin_tint:{matte:'Matte',natural:'Radiant',satin:'Radiant',dewy:'Hydrating',radiant:'Hydrating',luminous:'Hydrating'},bb:{matte:'Oil-control',natural:'Natural',satin:'Natural',dewy:'Skincare-focused',radiant:'Skincare-focused',luminous:'Skincare-focused'},cream_foundation:{matte:'Matte',natural:'Satin',satin:'Satin',dewy:'Radiant',radiant:'Radiant',luminous:'Radiant'},foundation:{matte:'Matte',natural:'Natural',satin:'Satin',dewy:'Dewy',radiant:'Radiant',luminous:'Radiant'}}[baseT][finish];
 add(baseT,lv===0&&!P.coverage?M:R,[FV],`${lab(T.coverage,cov)} coverage with a ${finish} finish, matched to your overall face and neck.`);
 if(lv>=2||spots||acne||has('dark_circles'))add('concealer',lv>=2?M:Z,low?['Liquid']:cov==='full'?['Cream','Liquid']:['Liquid'],acne||spots?'Spot-conceal marks instead of adding base everywhere.':'Brightens under the eyes and tidies edges.');
 if(oily||combo||humid||hot||long||finish==='matte'||flash)add('powder',oily||finish==='matte'||(long&&!dry)?M:Z,dry?['Hydrating blur']:low?['Pressed']:['Translucent loose'],combo?'Set the T-zone only and leave the cheeks alone.':'Use a little, only where you get shiny.');
 if(P.cheek==='contour'||(lv>=4&&!low))add('contour',P.cheek==='contour'?M:Z,oily&&!low?['Powder']:['Stick'],'Adds soft shape under the cheekbones.');
 if(P.cheek==='bronzer')add('bronzer',M,dry?['Cream']:['Matte powder'],'Brings back warmth after base.');
 if(lv>=1||P.cheek==='blush')add('blush',M,oily||humid?['Powder']:low?['Stick','Cream']:['dewy','radiant','luminous'].includes(finish)?['Liquid']:['Cream'],`${blushName[0].toUpperCase()+blushName.slice(1)} shows clearly on your skin depth.`);
 if(P.cheek==='highlight'||['radiant','luminous'].includes(finish)||(lv>=4&&finish!=='matte'))add('highlighter',P.cheek==='highlight'?M:Z,oily?['Powder']:sens?['Balm']:['Liquid'],flash?'Keep it to the cheekbones, as flash exaggerates shine.':'Only on the high points.');
 if(lv>=1)add('brow',lv>=2?M:Z,low?['Tinted gel','Pencil']:long&&oily?['Micro-tip pen']:['Pencil'],'Frames the face with little effort.');
 const shadow=eye!=='minimal'&&!(eye==='winged'&&lv<2);
 if(shadow&&(oily||humid||long)&&!low)add('eye_primer',Z,['Gripping'],'Stops shadow gathering in the crease.');
 if(shadow)add(low&&eye!=='colourful'?'shadow_stick':'shadow',M,low&&eye!=='colourful'?(['shimmer','smoky'].includes(eye)?['Metallic']:['Satin']):[{neutral:'Neutral',winged:'Neutral',smoky:'Smoky',colourful:'Colourful',shimmer:'Metallic'}[eye]],`For ${lidName}.`);
 if(eye==='winged')add('liner',R,wr?['Water-resistant liquid']:['Pen'],'A winged line needs a precise tip.');
 else if(lv>=1)add(lv>=3&&!low?'liner':'kajal',lv>=2?M:Z,wr?['Water-resistant liquid','Water-resistant']:['Pencil','Everyday'],wr?'Water-resistant, because of heat, activity or rain.':'Defines the lash line.');
 add('mascara',lv>=1?M:Z,wr?['Water-resistant']:lv>=4?['Volumising']:['Defining'],'Opens the eyes, even in a light look.');
 if(lv>=4){add('lashes',lv>=5&&!low?M:Z,lv===5?['Wispy']:['Dramatic'],'Optional drama for photos.');add('lash_glue',lv>=5&&!low?M:Z,['Clear'],'Needed only if you wear lashes. Patch-test it first.')}
 if(lip==='bold'||lip==='matte'||lv>=4)add('lip_liner',lip==='bold'?M:Z,low?['Retractable']:['Pencil'],'Keeps colour crisp at the edges.');
 const lt=lip==='glossy'?'gloss':lip==='tinted'?'lip_tint':'lipstick';
 add(lt,lv===0?M:R,{gloss:['Tinted'],lip_tint:dry?['Oil']:oily||long?['Gel']:['Water'],liquid_lip:lip==='matte'?['Matte']:['Velvet'],lipstick:lip==='matte'?['Matte']:lip==='nude'||dry?['Creamy']:['Satin']}[lt],`${lipName[0].toUpperCase()+lipName.slice(1)} in a ${lip==='bold'||lip==='nude'?'comfortable':lip} finish.`);
 if(lv>=3||long||humid)add('setting_spray',long&&lv>=3?M:Z,oily||finish==='matte'?['Matte']:['dewy','radiant','luminous'].includes(finish)?['Dewy']:['Natural'],'Melds the layers together. Wear time varies, so carry a touch-up.');
 if(oily||combo||humid||hot||e.sweat==='high')add('blotting',long?M:Z,['Oil-absorbing'],'Blot before adding powder.');
 if(baseT!=='bb')add('sponge',Z,['Standard'],'Use damp for thinner layers.');
 if(shadow&&!low)add('brushes',Z,lv>=4?['Full']:['Essential'],'For blending shadow and powder.');
 add('remover',M,lv>=3||long||wr?(oily?['Cleansing oil']:['Cleansing balm']):['Micellar water'],'Long-wear makeup should lift off without scrubbing.');
 if(wr||lv>=4)add('eye_remover',sens?M:Z,sens?['Gentle water-based']:['Bi-phase'],'For water-resistant eye makeup.');

 /* product selection: score every checked product, then find the best set the budget allows */
 const cap=P.budget&&P.budget!=='none'?+P.budget:Infinity,avoid=s.avoid,otherAvoid=!!s.avoidOther.trim(),anyAvoid=avoid.length||otherAvoid;
 const depthTxt=T.tones[tone-1].label,undTxt=lab(T.under,under),gold={cool:'rosy',neutral_cool:'slightly rosy',neutral:'neutral',neutral_warm:'slightly golden',warm:'golden',olive:'olive'}[under],shadeCode=`${depthTxt}, ${gold} undertone`;
 const shadeOf=c=>c.shade===1?shadeCode:c.shade===2?blushName:c.shade===3?metal.name:c.shade===4?lidName:c.shade===5?(lv<=1&&tone<=4?'Brown':'Black'):c.shade===6?(tone>=8?'Deep brown to black':'Dark brown'):c.shade===7?lipName:'';
 const swatch=c=>c.shade===1?T.tones[tone-1].hex:c.shade===2?blushHex:c.shade===3?metal.hex:c.shade===4?lid:c.shade===5?(lv<=1&&tone<=4?'#4A2E22':'#19161B'):c.shade===6?(tone>=8?'#1D1512':'#3B2A22'):c.shade===7?lipHex:null;
 const glowy=['dewy','radiant','luminous'].includes(finish);
 /* the kinds that fit this look, best first: [kinds that match, kinds that come close] */
 const FIT={primer:oily||finish==='matte'?[['matte'],['pore','grip']]:has('pores')?[['pore'],['matte','grip']]:long&&humid?[['grip'],['matte','pore']]:glowy?[['glow'],['hydrate']]:dry?[['hydrate'],['glow','grip']]:[['grip','hydrate'],['pore','glow']],
  corrector:[['palette'],[]],foundation:finish==='matte'?[['matte'],['satin','natural']]:finish==='natural'?[['natural','satin'],['matte','dewy']]:finish==='satin'?[['satin'],['natural','matte','dewy']]:[['dewy'],['satin','natural']],
  concealer:[['liquid'],[]],powder:[['pressed'],[]],blush:oily||humid?[['powder'],['stick','liquid']]:low?[['stick','cream'],['powder']]:glowy?[['liquid'],['cream','stick']]:[['cream','liquid'],['stick','powder']],
  highlighter:oily?[['powder'],['balm']]:sens?[['balm'],['liquid']]:[['liquid','balm'],['powder']],shadow:[['palette'],[]],shadow_stick:[['stick'],[]],kajal:[['pencil'],[]],
  liner:eye==='winged'||low?[['pen'],['liquid']]:[['liquid','pen'],[]],mascara:lv>=4?[['volume'],['length']]:[['length'],['volume']],brow:low?[['gel','pencil'],['pen']]:long&&oily?[['pen'],['pencil']]:[['pencil'],['pen','gel']],
  lipstick:lip==='matte'||lip==='bold'?[['matte'],['creamy','satin']]:lip==='nude'||dry?[['creamy','satin'],['matte']]:[['satin'],['creamy']],gloss:[['gloss'],[]],lip_tint:[['tint'],[]],
  setting_spray:oily||finish==='matte'?[['matte'],['natural']]:glowy?[['dewy'],['natural']]:[['natural'],['matte','dewy']],remover:lv>=3||long||wr?[['balm'],['micellar']]:[['micellar'],['balm']],eye_remover:[['biphase'],[]]};
 FIT.skin_tint=FIT.bb=FIT.foundation;
 const SHARE={foundation:.2,skin_tint:.2,bb:.15,concealer:.12,primer:.12,corrector:.08,powder:.09,blush:.1,highlighter:.1,shadow:.13,shadow_stick:.1,kajal:.06,liner:.08,mascara:.1,brow:.06,lipstick:.12,gloss:.09,lip_tint:.1,setting_spray:.1,remover:.1,eye_remover:.05};
 const SKIN=['foundation','skin_tint','bb','concealer','powder','primer'],BASE=['foundation','skin_tint','bb','concealer'],LAST=['foundation','concealer','powder','primer','kajal','liner','mascara','brow','lipstick','lip_tint','setting_spray','shadow_stick'],WET=['kajal','liner','mascara'],mySkin=sens?'s':oily||combo?'o':dry?'d':'n',hours=w=>+(/(\d+) hour/.exec(w)||[])[1]||0;
 const score=p=>{const pt=[],add2=(n,max,v,k=true)=>pt.push([n,k?Math.round(v*max):0,max,k]),f=FIT[p.type]||[[p.kind],[]];
  add2('Right finish or format',35,f[0].includes(p.kind)?1:f[1].includes(p.kind)?.5:.1);
  if(SKIN.includes(p.type)&&!(type==='normal'&&!sens))add2('Made for your skin type',20,p.skin.includes(mySkin)?1:0,!!p.skin);
  if(WET.includes(p.type)&&wr)add2('Water resistance',20,p.wr?1:0,p.wr);
  if(LAST.includes(p.type)&&(long||humid))add2('Staying power',20,hours(p.wear)>=16||p.wr?1:p.wear?.75:0,!!p.wear||p.wr);
  if(BASE.includes(p.type))add2('Shade range',10,p.shades>=15?1:p.shades>=8?.65:.3);
  if(low)add2('Easy to apply',10,p.easy?1:.55);
  if(P.budget!=='none'){const fair=(cap<Infinity?cap:5000)*(SHARE[p.type]||.1);add2(P.budget?'Price for your budget':'Fair price',15,p.price<=fair?1:Math.max(0,1-(p.price-fair)/(1.5*fair)))}
  const m=pt.reduce((a,x)=>a+x[2],0),t=pt.reduce((a,x)=>a+x[1],0);return{p,tot:Math.round(t/m*100),pt}};
 const CORE=[baseT,'blush',['mascara','kajal','liner'].find(t=>want.some(w=>w.t===t&&w.need!==Z))||'mascara',lt];
 const kit=[];let removed=0;
 for(const w of want){const c=T.C[w.t],own=w.t in T.own,all=own?[]:T.catalogue.filter(p=>p.type===w.t),rk=[];
  for(const p of all){if(s.learn.paused.includes(p.id)){removed++;continue}rk.push(score(p))}
  rk.sort((a,b)=>b.tot-a.tot||a.p.price-b.p.price);
  kit.push({t:w.t,label:c.label,cat:c.cat,need:w.need,why:w.why,wanted:w.vary[0],rank:rk,i:0,shade:shadeOf(c),swatch:swatch(c),isShade:c.shade===1,own,core:CORE.includes(w.t),browse:T.browse[w.t]||'',owned:s.owned.includes(w.t)})}
 const blocked=anyAvoid&&!s.showUnchecked&&s.avoidWhy!=='prefer',price=k=>k.rank[k.i].p.price,on=()=>kit.filter(k=>k.sel),cap2=()=>on().reduce((a,k)=>a+price(k),0);
 for(const k of kit){k.unchecked=!!anyAvoid&&!k.own;k.none=k.own||!k.rank.length||blocked;k.sel=!k.none&&!k.owned&&k.need!==Z;
  if(s.off.includes(k.t))k.sel=false;if(s.on.includes(k.t)&&!k.none&&!k.owned)k.sel=true;
  const j=s.pick[k.t]?k.rank.findIndex(r=>r.p.id===s.pick[k.t]):-1;k.fixed=j>=0;if(j>=0)k.i=j}
 const trimmed=[];
 if(cap<Infinity){
  const down=()=>{let g=0;while(cap2()>cap&&g++<400){let b=null;for(const k of on())if(!k.fixed){const cur=k.rank[k.i];k.rank.forEach((r,x)=>{const save=cur.p.price-r.p.price;if(save>0){const l=(cur.tot-r.tot+.5)*(k.core?1.6:1)/save;if(!b||l<b[0])b=[l,k,x]}})}if(!b)return false;b[1].i=b[2]}return cap2()<=cap};
  const order=['remover','setting_spray','primer','powder','brow','corrector','highlighter','eye_remover','shadow','shadow_stick','concealer','liner','kajal','mascara','blush'];
  /* a set is too thin if meeting the budget means poor matches, so drop extras before dropping quality */
  const start=()=>kit.forEach(k=>{if(!k.fixed)k.i=0}),poor=()=>on().some(k=>!k.fixed&&k.core&&k.rank[k.i].tot<k.rank[0].tot-22);
  let ok=down();for(const t of order){if(ok&&!poor())break;const k=kit.find(k=>k.t===t&&k.sel&&!k.fixed&&!s.on.includes(k.t)&&(ok?!k.core:true));if(k){k.sel=false;trimmed.push(k.label);start();ok=down()}}
  let g=0;while(g++<200){const left=cap-cap2();let b=null;for(const k of on())if(!k.fixed){const cur=k.rank[k.i];k.rank.forEach((r,x)=>{const gain=r.tot-cur.tot,cost=r.p.price-cur.p.price;if(gain>0&&cost<=left){const v=gain*(k.core?1.6:1);if(!b||v>b[0])b=[v,k,x]}})}if(!b)break;b[1].i=b[2]}
 }
 const total=cap2(),left=cap-total;
 for(const k of kit){k.cur=k.none?null:k.rank[k.i];
  k.better=k.none?[]:k.rank.filter(r=>r.tot>k.cur.tot).slice(0,2).map(r=>({...r,more:r.p.price-k.cur.p.price}));
  k.alts=k.none?[]:[...k.better,...k.rank.filter((r,x)=>x!==k.i&&r.tot<=k.cur.tot).slice(0,4-k.better.length)];
  k.used=k.owned||k.sel||(k.none&&k.need!==Z&&!s.off.includes(k.t))||(k.none&&s.on.includes(k.t));k.buy=k.sel}
 if(trimmed.length)notes.push(['Kept to your budget',`We made ${trimmed.length===1?'one item':trimmed.length+' items'} optional to stay within ₹${cap.toLocaleString('en-IN')}.`]);
 const over=total>cap;if(over)notes.push(['Still over budget','The products you picked cost more than your limit. Swap one, mark what you own, or raise the limit.']);
 const gaps=kit.filter(k=>k.none&&!k.own);

 /* ---------- application ---------- */
 const has2=t=>kit.find(k=>k.t===t&&k.used),steps=[],st=(ph,title,ts,txt,tip,min)=>{const ks=ts.map(t=>kit.find(k=>k.t===t)).filter(Boolean);if(!ts.length||ks.some(k=>k.used))steps.push({ph,title,ts:ks.filter(k=>k.used).map(k=>k.t),txt,tip,min})};
 st('Prepare','Clean and hydrate',['cleanser','serum','moisturiser'],`Cleanse gently, then press on a thin layer of moisturiser${combo?', using less on the T-zone':''}. Wait until it no longer feels wet.`,dry?'Press a little extra on dry patches.':sens?'Use only products your skin already knows.':'Extra product here can make base slide.',3);
 st('Prepare','Protect with sunscreen',['sunscreen'],'Apply generously to the face, ears and neck as the last skincare step, following the pack.','Let it settle before base. Reapply as directed when you are outdoors.',2);
 st('Prepare','Soften the lips',['lip_balm'],'Apply balm now and blot it off before lip colour.','',1);
 st('Base','Prime where it helps',['primer'],`Use a pea-sized amount on ${oily||combo?'the T-zone and around the nose':'the centre of the face'}.`,'Skip areas that are already smooth.',1);
 st('Base','Correct only what shows',['corrector'],'Tap a thin veil onto the darker or redder area. Blend only its edges.','If you can see the corrector through base, you used too much.',2);
 st('Base',`Apply ${T.C[baseT].label.toLowerCase()}`,[baseT],`Start with ${cov==='full'?'one thin layer, then add a second where needed':'half a pump or less'}. Blend from the centre outwards and down to the neck.`,`Check the match on your jaw in daylight. Do not go lighter to hide marks.`,cov==='full'?6:4);
 st('Base','Conceal small areas',['concealer'],`${spots||acne?'Dot onto marks, wait a few seconds, then tap the edges.':'Place at the inner corner under the eye and tap outwards.'}`,'Leave sore or broken skin uncovered.',2);
 st('Shape',cheek==='contour'?'Contour, then colour':'Bring colour back',['contour','bronzer','blush'],`${has2('contour')?'Blend contour just under the cheekbones. ':''}${has2('bronzer')?'Sweep bronzer where the sun would hit. ':''}${has2('blush')?`Tap ${blushName} blush high on the cheeks and blend towards the temples.`:''}`.trim(),band===2?'Build in thin layers until the colour shows.':'Smile, look straight ahead, then blend.',3);
 st('Shape','Add light',['highlighter'],'Touch onto the tops of the cheekbones and the bridge of the nose.',flash?'Use half of what you think you need for flash.':'',1);
 st('Shape','Set where needed',['powder'],combo?'Press powder on the forehead, nose and chin only.':dry?'Press the lightest amount beside the nose and under the eyes.':'Press, do not sweep, onto areas that get shiny.','Tap off the excess first.',1);
 st('Eyes','Define the brows',['brow'],'Fill gaps with short, light strokes and brush through.','',2);
 st('Eyes',`Create the ${lab(T.eye,eye).toLowerCase()} eye`,['eye_primer','shadow','shadow_stick'],{neutral:`Sweep ${lidName} over the lid and blend a deeper tone into the crease.`,smoky:`Press ${lidName} along the lashes and blend upwards, fading before the crease ends.`,colourful:`Press ${lidName} on the lid only and soften the crease with a brown close to your skin.`,shimmer:`Blend a matte tone in the crease, then press ${metal.name.toLowerCase()} on the lid centre with a fingertip.`,winged:`Keep the lid soft with ${lidName}.`,minimal:`Add ${lidName}.`}[eye],lv>=4?'Do the eyes before base if the shadow drops.':'Blend the edges until you see no line.',lv>=4?8:4);
 st('Eyes',eye==='winged'?'Draw the wing':'Line the lashes',['liner','kajal'],eye==='winged'?'Mark a small dot towards the end of the brow, connect it to the outer corner, then fill in.':'Work close to the lashes in short strokes, then soften.','Do not share eye products.',eye==='winged'?4:2);
 st('Eyes','Finish the lashes',['mascara','lashes','lash_glue'],has2('lashes')?'Trim lashes to fit, wait until the adhesive is tacky, then place from the centre. Join with mascara.':'Wiggle from the roots upwards. Let one coat dry before the next.','',has2('lashes')?6:2);
 st('Lips',`Wear ${lipName}`,['lip_liner',lt],`${has2('lip_liner')?'Outline and lightly fill the lips. ':''}Apply colour from the centre outwards${lip==='bold'||lip==='matte'?', blot, then add a second thin layer':''}.`,lip==='glossy'?'Keep gloss to the centre so it stays put.':'',2);
 st('Finish','Set the look',['setting_spray'],'Hold it at arm’s length and mist lightly. Let it dry without touching.','',1);
 steps.push({ph:'Finish',title:'Check in your event light',ts:[],txt:`Look in ${e.light==='daylight'?'open daylight':'daylight first, then in '+lab(T.env.light[1],e.light).toLowerCase()+' light'}. ${cam?'Take one test photo'+(flash?' with flash':'')+'. ':''}Compare your face, jaw and neck.`,tip:'Fix one thing at a time.',min:2});
 const mins=Math.round(steps.reduce((a,x)=>a+x.min,0)*(low?1.35:skill==='comfortable'?1.1:.95)/5)*5||5;

 const light=[];
 light.push({daylight:['Natural daylight','Check the base on your jaw beside a window. Daylight shows mismatches that warm rooms hide.'],warm_led:['Warm LED','Warm light adds yellow. Check that your base is not already too golden, and judge the shade in daylight first.'],tungsten:['Tungsten','Tungsten light is strongly orange. Judge shade in daylight and check that blush still shows.'],neutral_led:['Neutral LED','This is one of the easier lights to match in. A quick daylight check is enough.'],cool_led:['Cool LED','Cool light can make skin look flat or grey. A little more blush helps. Avoid switching to a warmer base.'],fluorescent:['Fluorescent','Fluorescent light can look green or flat. Check blush and lips, and keep powder light.'],studio:['Studio or ring light','Test under the real setup. Bright light softens colour and shows shine.'],flash:['Flash','Take a test photo. Look for a pale cast, powder patches and hot spots of shine.'],mixed:['Mixed light','Check in daylight and in one warm room. Choose the version that looks fine in both.']}[e.light]);
 if(e.time==='golden')light.push(['Golden hour','Low sun warms everything. Keep bronzer light so the look does not turn orange.']);
 if(e.level==='low')light.push(['Low light','Soft detail disappears in dim rooms. Define lashes and lips a little more.']);
 if(flash&&e.light!=='flash')light.push(['Flash photos','Take one flash photo at home. Check for a pale cast, powder build-up and shine.']);
 if(photo.includes('video')||photo.includes('live'))light.push(['On video','Record ten seconds while you talk and turn. Watch for shine and edges at the jaw.']);
 if(photo.includes('pro'))light.push(['Professional camera','Ask the photographer about lighting, and blend the jaw and neck carefully.']);

 const touch=[];if(has2('blotting'))touch.push(['Blotting papers','Blot first, then decide if you need powder.']);if(has2('powder'))touch.push(['Your setting powder','T-zone only, one light press.']);touch.push([T.C[lt].label,`Reapply ${lipName} after eating.`]);if(wr||lv>=2)touch.push(['Cotton buds','Clean up under the eyes.']);if(has2('lashes'))touch.push(['Lash adhesive','For a lifted corner.']);if(dayl&&long)touch.push(['Sunscreen','Reapply as the pack directs.']);touch.push(['Small mirror','For the checks above, and no more. You will look fine in between.']);
 const when=e.dur==='under2'?'One check when you arrive.':e.dur==='2to4'?'One check halfway through.':e.dur==='4to8'?'Check about every two hours, and after you eat.':'Plan a full reset halfway: blot, tidy the eyes, refresh the lips.';
 const rm=kit.find(k=>k.t==='remover'),rk0=rm?.cur&&rm.used?rm.cur.p.kind:null,removerTxt=rk0==='balm'?'Massage your cleansing balm onto dry skin, add water, then rinse.':rk0==='micellar'?'Use your micellar water on a soft pad, then rinse.':'Use whichever makeup remover you have, following its label, then rinse.';
 const after=[['Take off eye and lip makeup',`Hold remover on for a few seconds, then wipe gently.${wr?' Water-resistant products need more time, not more rubbing.':''}`],['Lift the base',removerTxt],['Cleanse once, gently','Use a mild cleanser and lukewarm water. Do not scrub.'],['Hydrate',dry||dehyd?'Apply a richer moisturiser while skin is slightly damp.':'Finish with a light moisturiser and lip balm.'],['Keep it simple tonight',acne||sens?'Skip strong exfoliants and anything new. Stop using any product that stings or itches.':'Save new or strong treatments for another day.']];

 /* confidence comes from what the person confirmed */
 const key=['Skin tone','Undertone','Skin type','Main light','Intensity','Outfit colour'],kc=key.filter(k=>known.includes(k)).length;
 const conf=kc>=6?'High':kc>=3?'Medium':'Early';
 const reasons=[];
 reasons.push([`${depthTxt} skin, ${under==='olive'?'olive':undTxt.toLowerCase()} undertone`,`${lipName[0].toUpperCase()+lipName.slice(1)} on the lips and ${blushName} on the cheeks show up clearly at your depth.`]);
 reasons.push([occ.label+(occ2?' and '+occ2.label.toLowerCase():''),`${P.intensity?'You asked for '+lab(T.intensity,int).toLowerCase():lab(T.intensity,int)+' is usual here'}. ${long?'We looked for products that claim long wear, because you will be out for hours.':'We kept the routine short.'}`]);
 if(oc)reasons.push([`${oc.label} outfit`,eye==='colourful'?'The eye picks up your outfit colour.':`${metal.name} details link the makeup to what you are wearing.`]);
 reasons.push([type==='combination'?'Combination skin':lab(T.type,type)+' skin',oily?'Light layers and powder only where you get shiny.':dry?'Creams and hydration, so nothing clings.':combo?'Different care for the T-zone and the cheeks.':'Balanced textures that need little fixing.']);
 if(humid||hot||e.rain==='yes')reasons.push([humid?'Humid weather':hot?'Hot weather':'Rain likely','Thin layers and water-resistant eye products.']);
 const nm=custom?LN[custom]:lip==='bold'?lipName:shadow?(eye==='shimmer'?metal.name:lidName.replace(/^(a wash of|sheer|smoked) /,'').split(' with ')[0].split(' softened')[0]):lipName;
 const name=(nm[0].toUpperCase()+nm.slice(1)+' '+{barely:'barely-there',natural:'natural',minimal:'minimal glam',soft:'soft glam',full:'full glam',bridal:'bridal glam',editorial:'editorial'}[int]);
 return{rules:RULES,name,conf,known,assumed,notes,reasons,swap,occ,occ2,e,photo,form,emb,oc,oc2,int,lv,finish,cov,eye,lip,cheek,skill,type,tone,under,
  face:{skin:T.tones[tone-1].hex,lip:lipHex,lid,crease:mix(taupe,'#2A1712',.25),metal:metal.hex,blush:blushHex,lv,finish,cov,eye,lipStyle:lip,lashes:!!has2('lashes'),shimmer:eye==='shimmer'||eye==='colourful'&&lv>=4},
  palette:[['Lips',lipName,lipHex],['Cheeks',blushName,blushHex],['Eyes',lidName,lid],['Accent',metal.name.toLowerCase(),metal.hex]],
  breakdown:[['Skin',`${lab(T.coverage,cov)} coverage, ${finish} finish`],['Eyes',lidName],['Brows',lv<=1?'Brushed up and softly filled':'Defined, close to your natural shape'],['Cheeks',`${blushName}, ${lab(T.cheek,cheek).toLowerCase()}`],['Lips',`${lipName}, ${lip}`]],
  kit,total,cap,over,left,removed,gaps,lk,dir,blocked:!!blocked,shadeCode,steps,mins,light,touch,when,after,highAcne,sens,anyAvoid:!!anyAvoid}
};
/* feedback -> profile */
const learn=(s,f)=>{const l={...s.learn,notes:[...s.learn.notes],paused:[...s.learn.paused]},say=[];
 if(f.depth==='light'){l.depth=Math.min(2,l.depth+1);say.push('Next base match moves one step deeper.')}
 if(f.depth==='dark'){l.depth=Math.max(-2,l.depth-1);say.push('Next base match moves one step lighter.')}
 if(f.under==='yellow'){l.under=Math.max(-2,l.under-1);say.push('Next base match is less golden.')}
 if(f.under==='pink'){l.under=Math.min(2,l.under+1);say.push('Next base match is less pink.')}
 if(f.mood==='love'&&f.look){l.finish=f.look.finish;l.dir=f.look.dir;l.not=null;say.push(`You loved the ${f.look.finish} finish and these colours, so they come first next time.`)}
 if(f.mood==='no'&&f.look){l.not=f.look.lk;l.finish=null;l.dir=null;say.push('Next time we’ll try a different colour family.')}
 const out={learn:l};
 if(f.wear==='shiny'){out.type='oily';say.push('Skin type set to oily, so shine control comes first.')}
 if(f.wear==='dry'){out.type='dry';say.push('Skin type set to dry, so hydration comes first.')}
 if(f.react==='yes'){out.traits=[...new Set([...s.traits,'sensitive'])];if(f.product&&!l.paused.includes(f.product))l.paused.push(f.product);say.push(f.product?'That product is paused and won’t be suggested again.':'Marked as sensitive. Stop using anything that caused a reaction.')}
 if(f.effort==='hard'){out.skill='easy';say.push('Next guide uses easier formats.')}
 if(f.level==='less'||f.level==='more')out.level=f.level;
 l.notes=[...say,...l.notes].slice(0,12);out.say=say;return out};
globalThis.VE={build,blank,quiz,estimate,learn,mix,lab,find,RULES};
}
