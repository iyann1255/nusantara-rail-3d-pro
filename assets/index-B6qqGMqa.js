(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Li=[{id:"cc206",code:"CC206",name:"CC206 Argo Eksekutif",type:"Diesel-Elektrik",difficulty:"Menengah",maxSpeed:120,massTons:420,maxTractionKN:265,maxBrakeKN:330,brakeRate:1,cars:6,colorBody:16054009,colorStripe:15357964,colorStripe2:1920728,colorNose:14427686,cssBody:"#f4f6f9",cssStripe:"#ea580c",cssStripe2:"#1d4ed8",motorType:"diesel",isElectric:!1,isFreight:!1,passengerCapacity:420,fuelCapacityL:3400,hornFreqs:[277.2,349.2,415.3],cabStyle:"classic",desc:"Lokomotif andalan KA Eksekutif jarak jauh dengan body putih-oranye-biru & klakson khas Nusantara."},{id:"krl205",code:"KRL-205",name:"KRL Commuter JR-205",type:"KRL Listrik (EMU)",difficulty:"Mudah",maxSpeed:105,massTons:310,maxTractionKN:305,maxBrakeKN:395,brakeRate:1.35,cars:7,colorBody:13358561,colorStripe:14427686,colorStripe2:16436245,colorNose:12131356,cssBody:"#cbd5e1",cssStripe:"#dc2626",cssStripe2:"#facc15",motorType:"vvvf",isElectric:!0,isFreight:!1,passengerCapacity:960,energyBudgetKwh:320,hornFreqs:[392,493.9],cabStyle:"commuter",desc:"Body stainless steel mengkilap dengan pantograf & rem regeneratif gesit untuk jalur komuter."},{id:"whoosh",code:"CR400AF",name:"KCIC Whoosh High-Speed",type:"Kereta Cepat 350 km/j",difficulty:"Tantangan",maxSpeed:350,massTons:450,maxTractionKN:530,maxBrakeKN:650,brakeRate:1.4,cars:7,colorBody:15857145,colorStripe:14427686,colorStripe2:1976635,colorNose:14870768,cssBody:"#f1f5f9",cssStripe:"#dc2626",cssStripe2:"#1e293b",motorType:"highspeed",isElectric:!0,isFreight:!1,passengerCapacity:601,energyBudgetKwh:950,hornFreqs:[330,440],cabStyle:"aero",desc:"Kereta peluru aerodinamis 350 km/j dengan refleksi cat metalik & kabin modern."},{id:"cc205",code:"CC205",name:"CC205 Babaranjang Cargo",type:"Kargo Berat Diesel",difficulty:"Ekstrem",maxSpeed:80,massTons:1450,maxTractionKN:415,maxBrakeKN:345,brakeRate:.52,cars:10,colorBody:1981066,colorStripe:16347926,colorStripe2:16436245,colorNose:1982639,cssBody:"#1e3a8a",cssStripe:"#f97316",cssStripe2:"#facc15",motorType:"diesel",isElectric:!1,isFreight:!0,passengerCapacity:0,fuelCapacityL:4800,hornFreqs:[196,246.9,293.7],cabStyle:"freight",desc:"1.450 ton rangkaian gerbong batu bara! Rem angin lambat dan sangat terasa di turunan curam."},{id:"cc201",code:"CC201",name:"CC201 Vintage Ekspres",type:"Diesel-Elektrik Klasik",difficulty:"Menengah",maxSpeed:100,massTons:390,maxTractionKN:235,maxBrakeKN:305,brakeRate:.92,cars:6,colorBody:16708551,colorStripe:14427686,colorStripe2:1920728,colorNose:14427686,cssBody:"#fef3c7",cssStripe:"#dc2626",cssStripe2:"#1d4ed8",motorType:"diesel",isElectric:!1,isFreight:!1,passengerCapacity:380,fuelCapacityL:3e3,hornFreqs:[261.6,329.6],cabStyle:"classic",desc:"Lokomotif legendaris Perumka berlivery krem-merah-biru dengan karakter tarikan diesel klasik Nusantara."}],Ii=[{id:"priangan",name:"Lintas Priangan",subtitle:"Cikampek – Purwakarta – Padalarang – Bandung",lengthM:16500,scenery:"mountain",electrified:!1,recommendedTrain:"cc206",difficulty:"Menengah",desc:"Jalur pegunungan 3D dengan bukit hijau, Terowongan Sasaksaat, & Viaduk Cikubang melintasi sungai.",stations:[{name:"Stasiun Cikampek",code:"CKP",distM:0,side:"right",stopSec:0,schedSec:0},{name:"Stasiun Purwakarta",code:"PWK",distM:3800,side:"left",stopSec:8,schedSec:175},{name:"Stasiun Plered",code:"PLD",distM:7600,side:"right",stopSec:8,schedSec:360},{name:"Stasiun Padalarang",code:"PDL",distM:12400,side:"left",stopSec:9,schedSec:590},{name:"Stasiun Bandung",code:"BD",distM:16200,side:"right",stopSec:10,schedSec:780}],speedZones:[{startM:0,limit:60},{startM:500,limit:100},{startM:3300,limit:70},{startM:4200,limit:90},{startM:7900,limit:65},{startM:10500,limit:85},{startM:12e3,limit:60},{startM:12800,limit:105},{startM:15600,limit:55}],gradients:[{startM:800,endM:3200,grade:1.4},{startM:4500,endM:7200,grade:2.2},{startM:8e3,endM:10200,grade:1.6},{startM:10400,endM:12100,grade:-1.8},{startM:13e3,endM:15500,grade:-1.4}],curves:[{startM:1200,endM:2500,curv:.42},{startM:4700,endM:6100,curv:-.65},{startM:8300,endM:9400,curv:.55},{startM:10600,endM:11800,curv:-.48},{startM:13600,endM:14900,curv:.36}],tunnels:[{startM:8900,endM:9800,name:"Terowongan Sasaksaat"}],bridges:[{startM:5600,endM:6220,name:"Viaduk Cikubang"},{startM:13800,endM:14240,name:"Jembatan Cimahi"}],crossings:[{distM:1950,name:"JPL 14 Sadang"},{distM:6850,name:"JPL 32 Plered"},{distM:11500,name:"JPL 51 Cilame"},{distM:14950,name:"JPL 68 Ciroyom"}],holdSignalDistM:10850},{id:"jabodetabek",name:"Commuter Jabodetabek",subtitle:"Bogor – Depok – Manggarai – Jakarta Kota",lengthM:13200,scenery:"urban",electrified:!0,recommendedTrain:"krl205",difficulty:"Mudah",desc:"Koridor komuter perkotaan dengan gedung bertingkat 3D, jaringan listrik aliran atas, & jadwal padat.",stations:[{name:"Stasiun Bogor",code:"BOO",distM:0,side:"right",stopSec:0,schedSec:0},{name:"Stasiun Citayam",code:"CTA",distM:2600,side:"left",stopSec:7,schedSec:125},{name:"Stasiun Depok Baru",code:"DPB",distM:5200,side:"right",stopSec:7,schedSec:255},{name:"Stasiun Pasar Minggu",code:"PSM",distM:8100,side:"left",stopSec:7,schedSec:395},{name:"Stasiun Manggarai",code:"MRI",distM:10600,side:"right",stopSec:8,schedSec:525},{name:"Stasiun Jakarta Kota",code:"JAKK",distM:12900,side:"left",stopSec:10,schedSec:650}],speedZones:[{startM:0,limit:65},{startM:400,limit:90},{startM:4800,limit:75},{startM:5600,limit:95},{startM:1e4,limit:55},{startM:11e3,limit:80},{startM:12300,limit:50}],gradients:[{startM:600,endM:2200,grade:-.7},{startM:5800,endM:7600,grade:-.5},{startM:10800,endM:12200,grade:.6}],curves:[{startM:1100,endM:1900,curv:-.32},{startM:3600,endM:4500,curv:.36},{startM:6600,endM:7400,curv:-.4},{startM:9400,endM:10200,curv:.45}],tunnels:[],bridges:[{startM:6100,endM:6440,name:"Jembatan Ciliwung"},{startM:11300,endM:11900,name:"Jalur Layang Gambir"}],crossings:[{distM:1400,name:"JPL Kebon Pedes"},{distM:3900,name:"JPL Citayam"},{distM:6950,name:"JPL Lenteng Agung"},{distM:9300,name:"JPL Kalibata"}],holdSignalDistM:9700},{id:"nusantara",name:"Koridor Cepat Nusantara",subtitle:"Halim – Karawang – Padalarang – Tegalluar",lengthM:28e3,scenery:"highspeed",electrified:!0,recommendedTrain:"whoosh",difficulty:"Tantangan",desc:"Jalur kereta cepat modern di atas viaduk tinggi & terowongan panjang hingga 350 km/j!",stations:[{name:"Stasiun Halim",code:"HLM",distM:0,side:"right",stopSec:0,schedSec:0},{name:"Stasiun Karawang",code:"KRW",distM:8500,side:"left",stopSec:8,schedSec:175},{name:"Stasiun Padalarang KCIC",code:"PDL-H",distM:19500,side:"right",stopSec:9,schedSec:365},{name:"Stasiun Tegalluar",code:"TGL",distM:27400,side:"left",stopSec:10,schedSec:515}],speedZones:[{startM:0,limit:120},{startM:800,limit:300},{startM:2200,limit:350},{startM:7200,limit:180},{startM:9100,limit:350},{startM:17800,limit:200},{startM:20200,limit:320},{startM:25800,limit:140}],gradients:[{startM:2e3,endM:6500,grade:.7},{startM:1e4,endM:16500,grade:1.4},{startM:20500,endM:25500,grade:-1.1}],curves:[{startM:3200,endM:5200,curv:.22},{startM:11200,endM:13800,curv:-.28},{startM:21500,endM:24e3,curv:.22}],tunnels:[{startM:4200,endM:5600,name:"Terowongan Halim #1"},{startM:13200,endM:15800,name:"Terowongan Gunung Bohong"}],bridges:[{startM:1400,endM:3400,name:"Viaduk Bekasi Timur"},{startM:16200,endM:18200,name:"Jembatan Citarum KCIC"},{startM:22e3,endM:24800,name:"Viaduk Gedebage"}],crossings:[],holdSignalDistM:17500},{id:"selatan",name:"Lintas Selatan Jawa",subtitle:"Yogyakarta – Klaten – Solo Balapan – Sragen – Madiun",lengthM:19500,scenery:"mountain",electrified:!1,recommendedTrain:"cc201",difficulty:"Menengah",desc:"Koridor ekspres selatan Jawa melintasi pedesaan hijau, Jembatan Bengawan Solo, & perlintasan sebidang hingga 115 km/j.",stations:[{name:"Stasiun Yogyakarta",code:"YK",distM:0,side:"right",stopSec:0,schedSec:0},{name:"Stasiun Klaten",code:"KT",distM:4600,side:"left",stopSec:8,schedSec:195},{name:"Stasiun Solo Balapan",code:"SLO",distM:9600,side:"right",stopSec:9,schedSec:405},{name:"Stasiun Sragen",code:"SR",distM:14500,side:"left",stopSec:8,schedSec:615},{name:"Stasiun Madiun",code:"MN",distM:19200,side:"right",stopSec:10,schedSec:820}],speedZones:[{startM:0,limit:60},{startM:500,limit:110},{startM:4050,limit:65},{startM:5e3,limit:115},{startM:9e3,limit:60},{startM:10100,limit:115},{startM:13900,limit:65},{startM:14950,limit:115},{startM:18500,limit:55}],gradients:[{startM:1200,endM:3600,grade:.9},{startM:6e3,endM:8400,grade:-.8},{startM:10800,endM:13400,grade:1.3},{startM:15600,endM:18e3,grade:-1.1}],curves:[{startM:1800,endM:3100,curv:.34},{startM:6400,endM:7900,curv:-.42},{startM:11400,endM:12800,curv:.38},{startM:16e3,endM:17400,curv:-.35}],tunnels:[],bridges:[{startM:2800,endM:3180,name:"Jembatan Kali Opak"},{startM:10900,endM:11650,name:"Jembatan Bengawan Solo"},{startM:16800,endM:17220,name:"Jembatan Kali Madiun"}],crossings:[{distM:1550,name:"JPL 741 Prambanan"},{distM:6650,name:"JPL 112 Delanggu"},{distM:12750,name:"JPL 88 Masaran"},{distM:17650,name:"JPL 45 Barat"}],holdSignalDistM:13200}],Zs=[{id:"badai-priangan",title:"Badai Malam Priangan",subtitle:"CC206 • Lintas Priangan • Malam & Hujan",badge:"Tantangan Cuaca",difficulty:"Sulit",icon:"⛈️",accentColor:"#38bdf8",desc:"Kendalikan Argo Parahyangan menembus hujan deras di tanjakan Priangan. Waspadai roda selip & gunakan pasir [X]!",trainId:"cc206",routeId:"priangan",timeOfDay:"night",weather:"rain",dynamicEnv:!1,sifaEnabled:!0,mode:"career",bonusXp:250},{id:"jam-sibuk-krl",title:"Jam Sibuk Commuter",subtitle:"KRL-205 • Jabodetabek • Kabut Pagi",badge:"Jadwal Padat",difficulty:"Menengah",icon:"🚇",accentColor:"#f59e0b",desc:"Antar ratusan komuter pagi dari Bogor menuju Jakarta Kota menembus kabut tipis dengan rem regeneratif presisi.",trainId:"krl205",routeId:"jabodetabek",timeOfDay:"morning",weather:"fog",dynamicEnv:!0,sifaEnabled:!0,mode:"career",bonusXp:200},{id:"whoosh-350",title:"Kilat Senja Whoosh 350",subtitle:"CR400AF • Koridor Nusantara • Senja",badge:"Kecepatan Tinggi",difficulty:"Tantangan",icon:"⚡",accentColor:"#ef4444",desc:"Pacu kereta cepat hingga 350 km/j saat senja menuju malam & jaga kenyamanan penumpang di zona pengereman panjang.",trainId:"whoosh",routeId:"nusantara",timeOfDay:"sunset",weather:"clear",dynamicEnv:!0,sifaEnabled:!0,mode:"career",bonusXp:300},{id:"babaranjang-curam",title:"Babaranjang Turunan Curam",subtitle:"CC205 (1.450t) • Lintas Priangan • Pagi",badge:"Kargo Ekstrem",difficulty:"Ekstrem",icon:"🪨",accentColor:"#f97316",desc:"Tarik 1.450 ton gerbong batu bara mendaki Plered lalu tahan laju di turunan -1,8% tanpa kehabisan tekanan udara rem!",trainId:"cc205",routeId:"priangan",timeOfDay:"morning",weather:"clear",dynamicEnv:!0,sifaEnabled:!0,mode:"career",bonusXp:350}],es=[{id:"perfect_stop",title:"Presisi Peron",desc:"Berhenti sempurna (≤ 6m dari papan STOP) di stasiun tujuan.",icon:"🎯",xpReward:150},{id:"zero_spad",title:"Disiplin Sinyal",desc:"Selesaikan perjalanan penuh tanpa satu pun pelanggaran sinyal merah (0 SPAD).",icon:"🚦",xpReward:200},{id:"speed_350",title:"Kilat Nusantara 350",desc:"Capai kecepatan 340+ km/j menggunakan KCIC Whoosh CR400AF.",icon:"⚡",xpReward:250},{id:"rain_master",title:"Pawang Hujan",desc:"Tuntaskan perjalanan dalam cuaca hujan tanpa SPAD & kenyamanan ≥ 80%.",icon:"🌧️",xpReward:250},{id:"freight_king",title:"Raja Babaranjang",desc:"Selesaikan rute penuh dengan rangkaian kargo berat CC205 (1.450 ton).",icon:"🚂",xpReward:300},{id:"eco_driver",title:"Masinis Ramah Energi",desc:"Tuntaskan perjalanan dengan kenyamanan ≥ 88% & regenerasi ≥ 10 kWh (listrik) atau sisa BBM ≥ 82% (diesel).",icon:"🌿",xpReward:200}],Dc=[{minXp:0,title:"Masinis Magang"},{minXp:800,title:"Masinis Muda"},{minXp:2200,title:"Masinis Madya"},{minXp:4500,title:"Masinis Senior"},{minXp:8e3,title:"Kepala Masinis Nusantara"}];function Za(i){const e=i&&typeof i=="object"?i:{};return{xp:Number.isFinite(Number(e.xp))?Math.max(0,Math.round(Number(e.xp))):0,trips:Number.isFinite(Number(e.trips))?Math.max(0,Math.round(Number(e.trips))):0,bestScores:e.bestScores&&typeof e.bestScores=="object"?{...e.bestScores}:{},achievements:Array.isArray(e.achievements)?Array.from(new Set(e.achievements.filter(t=>typeof t=="string"))):[],totalKm:Number.isFinite(Number(e.totalKm))?Math.max(0,Math.round(Number(e.totalKm)*10)/10):0}}function $r(){try{const i=localStorage.getItem("nusantara_rail_sim_3d_v1");if(i)return Za(JSON.parse(i))}catch{}return Za(null)}function yd(i){try{localStorage.setItem("nusantara_rail_sim_3d_v1",JSON.stringify(Za(i)))}catch{}}function ch(i){let e=Dc[0].title;for(const t of Dc)i>=t.minXp&&(e=t.title);return e}function Yr(i,e){for(const t of i.gradients)if(e>=t.startM&&e<=t.endM){const n=Math.min(e-t.startM,t.endM-e);return t.grade*Math.min(1,n/140)}return 0}function Ko(i,e){for(const t of i.curves)if(e>=t.startM&&e<=t.endM){const n=Math.min(e-t.startM,t.endM-e);return t.curv*Math.min(1,n/180)}return 0}function lh(i,e,t){let n=i.speedZones[0].limit;for(const s of i.speedZones)e>=s.startM&&(n=s.limit);return Math.min(n,t)}function Ai(i,e){return i.tunnels.some(t=>e>=t.startM&&e<=t.endM)}function Ds(i,e){return i.bridges.some(t=>e>=t.startM&&e<=t.endM)}function Sd(i){const t=i.lengthM+400,n=Math.ceil(t/10)+20,s=-200,r=new Array(n);let a=0,o=0,c=s,l=0;for(let h=0;h<n;h++){const d=s+h*10,u=d>0?Ko(i,d):0,f=d>0?Yr(i,d):0,g=u*85e-5,v=f/100,m=Math.sin(l),p=-Math.cos(l),_=v,y=Math.hypot(m,_,p);r[h]={d,x:a,y:o,z:c,tx:m/y,ty:_/y,tz:p/y,rx:Math.cos(l),rz:Math.sin(l),heading:l,grade:f,curv:u},l+=g*10,a+=Math.sin(l)*10,c-=Math.cos(l)*10,o+=v*10}return{step:10,startOffset:s,pts:r}}function ut(i,e){const t=(e-i.startOffset)/i.step,n=Math.max(0,Math.min(i.pts.length-2,Math.floor(t))),s=Math.max(0,Math.min(1,t-n)),r=i.pts[n],a=i.pts[n+1],o=r.tx+(a.tx-r.tx)*s,c=r.ty+(a.ty-r.ty)*s,l=r.tz+(a.tz-r.tz)*s,h=Math.hypot(o,c,l)||1,d=r.rx+(a.rx-r.rx)*s,u=r.rz+(a.rz-r.rz)*s,f=Math.hypot(d,u)||1;return{x:r.x+(a.x-r.x)*s,y:r.y+(a.y-r.y)*s,z:r.z+(a.z-r.z)*s,tx:o/h,ty:c/h,tz:l/h,rx:d/f,rz:u/f,heading:r.heading+(a.heading-r.heading)*s,grade:r.grade+(a.grade-r.grade)*s,curv:r.curv+(a.curv-r.curv)*s}}function bd(i){const e=[],t=i.id==="nusantara"?2400:1450;for(let n=900;n<i.lengthM-500;n+=t)i.stations.some(r=>Math.abs(r.distM-n)<260)||e.push({distM:n,aspect:"GREEN",isHold:!1,holdCleared:!1,passed:!1});return i.holdSignalDistM&&(e.push({distM:i.holdSignalDistM,aspect:"RED",isHold:!0,holdCleared:!1,holdWait:0,passed:!1}),e.push({distM:i.holdSignalDistM-1100,aspect:"YELLOW",isHold:!1,linkedHold:!0,passed:!1})),e.sort((n,s)=>n.distM-s.distM),e}const Fi=["morning","day","sunset","night"];function ts(i){const e=Math.max(0,Math.floor(i||0));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function Pn(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return i.stations.map((t,n)=>({idx:n,code:t.code,name:t.name,distM:t.distM,schedSec:t.schedSec,actualSec:n===0?0:null,delaySec:n===0?0:null,stopErrorM:n===0?0:null,status:n===0?"origin":"upcoming",boarded:n===0?e:0,alighted:0}))}function Td(i){const e=i.lengthM||15e3;return[{distM:Math.round(e*.14),speedMs:25,colorHex:14427686,accentHex:16317180},{distM:Math.round(e*.48),speedMs:31,colorHex:1920728,accentHex:16436245},{distM:Math.round(e*.82),speedMs:27,colorHex:366185,accentHex:16317180}]}function Sn(i,e,t,n=0,s="info"){n!==0&&i.mode==="career"&&(i.score=Math.max(0,Math.round(i.score+n))),i.eventsLog.unshift({time:ts(i.elapsedSec),msg:t,delta:n,tone:s}),i.eventsLog.length>40&&i.eventsLog.pop(),e&&typeof e.onEvent=="function"&&e.onEvent(t,n,s)}function dh(i,e,t){if(i.unlockedThisTrip.includes(t))return;i.unlockedThisTrip.push(t);const n=es.find(s=>s.id===t);n&&e&&typeof e.onToast=="function"&&e.onToast(`${n.icon} Medali Terbuka: ${n.title}!`,0,"success")}function Ed(){const i=Li[0],e=Ii[0],t=i.passengerCapacity??420;return{running:!1,paused:!1,finished:!1,mode:"career",quality:"ultra",timeOfDay:"day",weather:"clear",dynamicEnv:!1,sifaEnabled:!0,camera:"cab",scenarioId:null,train:i,route:e,spline:null,distM:0,speedMs:0,speedKmh:0,prevSpeedMs:0,accelMs2:0,reverser:1,throttle:0,brakeCmd:15,brakeBar:.65,eBrake:!1,tractionKN:0,dynamicBrake:0,regenBrakeKN:0,dynBrakeActive:!1,regenActive:!1,mainResBar:8.6,compressorOn:!1,fuelPct:100,energyKwh:0,regenKwh:0,passengers:0,passengerCapacity:t,doorsOpen:!1,headlights:1,wipersOn:!1,wiperPhase:0,sanderOn:!1,autopilot:!1,wheelSlip:!1,hornPressed:!1,currentGrade:0,currentCurv:0,currentLimit:60,inTunnel:!1,prevInTunnel:!1,onBridge:!1,nearestCrossingDist:null,signals:[],aiTrains:[],crossedWhistles:new Set,elapsedSec:0,nextStationIdx:1,boardingActive:!1,boardingTimer:0,boardingDuration:8,stationCompleted:new Set([0]),stationLog:hh(e,0),sifaTimer:28,sifaAlertActive:!1,sifaCountdown:6,overspeedSec:0,score:1e3,comfort:100,spadCount:0,onTimeStops:0,totalStops:0,perfectStops:0,maxSpeedReachedKmh:0,experiencedRain:!1,envStepIdx:0,eventsLog:[],unlockedThisTrip:[],cabShake:0,_boardingStartPax:0,_boardingTargetPax:0,_fuelWarned:!1,_summarySaved:!1}}function wd(i,e={}){const t=e&&typeof e=="object"?e:{};if(t.scenarioId){const s=Zs.find(r=>r.id===t.scenarioId);s?(i.scenarioId=s.id,i.train=Li.find(r=>r.id===s.trainId)||Li[0],i.route=Ii.find(r=>r.id===s.routeId)||Ii[0],i.timeOfDay=s.timeOfDay,i.weather=s.weather,i.dynamicEnv=!!s.dynamicEnv,i.sifaEnabled=s.sifaEnabled!==!1,i.mode=s.mode||"career"):i.scenarioId=null}else"scenarioId"in t&&(i.scenarioId=null),t.trainId&&(i.train=Li.find(s=>s.id===t.trainId)||i.train),t.routeId&&(i.route=Ii.find(s=>s.id===t.routeId)||i.route),t.timeOfDay&&(i.timeOfDay=t.timeOfDay),t.weather&&(i.weather=t.weather),typeof t.dynamicEnv=="boolean"&&(i.dynamicEnv=t.dynamicEnv),typeof t.sifaEnabled=="boolean"&&(i.sifaEnabled=t.sifaEnabled),t.mode&&(i.mode=t.mode);i.running=!0,i.paused=!1,i.finished=!1,i.distM=0,i.speedMs=0,i.speedKmh=0,i.prevSpeedMs=0,i.accelMs2=0,i.reverser=1,i.throttle=0,i.brakeCmd=15,i.brakeBar=.65,i.eBrake=!1,i.tractionKN=0,i.dynamicBrake=0,i.regenBrakeKN=0,i.dynBrakeActive=!1,i.regenActive=!1,i.mainResBar=8.6,i.compressorOn=!1,i.fuelPct=100,i.energyKwh=0,i.regenKwh=0;const n=i.train.passengerCapacity??(i.train.isFreight?0:400);return i.passengerCapacity=n,i.passengers=i.train.isFreight||n<=0?0:Math.round(n*(.38+Math.random()*.24)),i.doorsOpen=!1,i.headlights=i.timeOfDay==="night"||i.weather==="fog"?2:1,i.wipersOn=i.weather==="rain",i.wiperPhase=0,i.sanderOn=!1,i.autopilot=!1,i.wheelSlip=!1,i.hornPressed=!1,i.currentGrade=Yr(i.route,0),i.currentCurv=Ko(i.route,0),i.currentLimit=lh(i.route,0,i.train.maxSpeed),i.inTunnel=Ai(i.route,0),i.prevInTunnel=i.inTunnel,i.onBridge=Ds(i.route,0),i.nearestCrossingDist=null,i.elapsedSec=0,i.nextStationIdx=1,i.boardingActive=!1,i.boardingTimer=0,i.boardingDuration=8,i.stationCompleted=new Set([0]),i.stationLog=hh(i.route,i.passengers),i.route.stations.forEach(s=>{s._announced=!1}),i.crossedWhistles=new Set,i.sifaTimer=28,i.sifaAlertActive=!1,i.sifaCountdown=6,i.overspeedSec=0,i.score=1e3,i.comfort=100,i.spadCount=0,i.onTimeStops=0,i.totalStops=0,i.perfectStops=0,i.maxSpeedReachedKmh=0,i.experiencedRain=i.weather==="rain",i.envStepIdx=0,i.eventsLog=[],i.unlockedThisTrip=[],i.cabShake=0,i._boardingStartPax=i.passengers,i._boardingTargetPax=i.passengers,i._fuelWarned=!1,i._summarySaved=!1,i.spline=Sd(i.route),i.signals=bd(i.route),i.aiTrains=Td(i.route),i}function Ad(i,e,t={}){var se,he,ve,X,ne,de,oe,xe,Oe,Ce,Je,qe,Pe,D,et,Re,Be,_e,tt,Le,P;if(!i.running||i.paused||i.finished)return;const n=Pn(e||.016,5e-4,.05);if(i.elapsedSec+=n,i.currentGrade=Yr(i.route,i.distM),i.currentCurv=Ko(i.route,i.distM),i.currentLimit=lh(i.route,i.distM,i.train.maxSpeed),i.inTunnel=Ai(i.route,i.distM),i.onBridge=Ds(i.route,i.distM),i.inTunnel!==i.prevInTunnel){const M=i.inTunnel;i.prevInTunnel=i.inTunnel,Math.abs(i.speedKmh)>=20&&((se=t.onTunnelTransition)==null||se.call(t,M,Math.abs(i.speedKmh)))}if(i.dynamicEnv&&i.route.lengthM>0){const M=i.distM/i.route.lengthM;if(i.envStepIdx===0&&M>=.34){i.envStepIdx=1;const O=Fi.indexOf(i.timeOfDay);i.timeOfDay=Fi[(O+1)%Fi.length],i.weather==="fog"&&i.timeOfDay==="day"&&(i.weather="clear"),i.timeOfDay==="night"&&i.headlights<2&&(i.headlights=2),(he=t.onEnvChange)==null||he.call(t,i.timeOfDay,i.weather);const j={morning:"Pagi",day:"Siang",sunset:"Senja",night:"Malam"}[i.timeOfDay];(ve=t.onToast)==null||ve.call(t,`🌤️ Cuaca Dinamis: Memasuki waktu ${j}${i.weather==="clear"?" Cerah":""}`,0,"info")}else if(i.envStepIdx===1&&M>=.68)if(i.envStepIdx=2,i.route.scenery==="mountain"&&i.weather==="clear")i.weather="rain",i.experiencedRain=!0,(X=t.onEnvChange)==null||X.call(t,i.timeOfDay,i.weather),(ne=t.onToast)==null||ne.call(t,"🌧️ Cuaca Dinamis: Hujan mulai turun! Aktifkan wiper [V] & waspadai selip.",0,"warn");else{const O=Fi.indexOf(i.timeOfDay);i.timeOfDay=Fi[(O+1)%Fi.length],i.timeOfDay==="night"&&i.headlights<2&&(i.headlights=2),(de=t.onEnvChange)==null||de.call(t,i.timeOfDay,i.weather);const j={morning:"Pagi",day:"Siang",sunset:"Senja",night:"Malam"}[i.timeOfDay];(oe=t.onToast)==null||oe.call(t,`🌗 Cuaca Dinamis: Langit beralih ke ${j}`,0,"info")}}if(i.weather==="rain"&&(i.experiencedRain=!0),i.autopilot&&!i.eBrake&&!i.doorsOpen){const M=i.route.stations[i.nextStationIdx],O=M?M.distM-i.distM:9999;let j=i.currentLimit-4;const ee=i.signals.find(Te=>Te.distM>i.distM-10);if(ee){const Te=ee.distM-i.distM;ee.aspect==="RED"&&Te<800?j=Te<55?0:Math.min(j,Math.sqrt(Math.max(0,Te)*2.4)*1.38):ee.aspect==="YELLOW"&&Te<720&&(j=Math.min(j,45))}M&&O<1300&&(j=O<4?0:Math.min(j,Math.sqrt(Math.max(0,O)*1.75)*1.85));const Q=j-i.speedKmh;Q>3?(i.brakeCmd=0,i.throttle=Math.min(8,Math.max(1,Math.round(Q/6)))):Q<-2?(i.throttle=0,i.brakeCmd=Math.min(85,Math.max(15,Math.round(-Q*4.5)))):j===0&&i.speedKmh<2?(i.throttle=0,i.brakeCmd=45):(i.throttle=Q>.5?1:0,i.brakeCmd=0),i.reverser=1}const s=i.eBrake?5:i.brakeCmd/100*4.2,r=i.mainResBar<7.3?.72:1,a=i.eBrake?5.5:1.58*i.train.brakeRate*r,o=i.brakeBar;i.brakeBar<s?i.brakeBar=Math.min(s,i.brakeBar+a*n):i.brakeBar>s&&(i.brakeBar=Math.max(s,i.brakeBar-a*1.15*n));const c=Math.abs(i.brakeBar-o);if(c>1e-4){const M=i.brakeBar<o?.24:.14;i.mainResBar-=c*M}if(i.hornPressed&&(i.mainResBar-=.09*n),i.sanderOn&&(i.mainResBar-=.05*n),!i.compressorOn&&i.mainResBar<=7.65&&(i.compressorOn=!0),i.compressorOn){const M=i.train.isFreight?.22:.3;i.mainResBar+=M*n,i.mainResBar>=8.95&&(i.mainResBar=8.95,i.compressorOn=!1)}i.mainResBar=Pn(i.mainResBar,7,9);const l=Math.abs(i.speedKmh),h=!!i.train.isElectric,d=i.eBrake?100:i.brakeCmd;if(h&&d>0&&l>6){const M=Pn((l-6)/14,0,1);i.dynamicBrake=Math.round(Pn(d,0,100)*M),i.regenBrakeKN=i.dynamicBrake/100*i.train.maxBrakeKN*.56}else if(!h&&i.train.id!=="cc201"&&d>0&&l>18){const M=Pn((l-18)/15,0,1);i.dynamicBrake=Math.round(Pn(d*.72,0,75)*M),i.regenBrakeKN=0}else i.dynamicBrake=0,i.regenBrakeKN=0;i.dynBrakeActive=i.dynamicBrake>0,i.regenActive=h&&i.regenBrakeKN>0;const u=i.weather==="rain"?.68:i.weather==="fog"?.9:1,f=Math.min(1.06,u+(i.sanderOn?.34:0)),g=i.throttle/8*(1.05-f)*(1+Math.max(0,i.currentGrade)*.25);i.wheelSlip=i.throttle>=6&&i.weather==="rain"&&!i.sanderOn&&l<65&&g>.22;const v=h||i.fuelPct>.05;!v&&!i._fuelWarned&&(i._fuelWarned=!0,(xe=t.onToast)==null||xe.call(t,"⛽ Bahan bakar habis! Lokomotif kehilangan daya traksi.",0,"danger"));const m=!i.doorsOpen&&!i.eBrake&&i.reverser!==0&&i.brakeBar<1.8&&v,p=Math.min(1,l/i.train.maxSpeed);let _=0;if(m&&i.throttle>0){const M=Math.max(.18,1-.72*p);_=i.train.maxTractionKN*(i.throttle/8)*M*(i.wheelSlip?.35:1)*i.reverser}i.tractionKN=_;const y=i.weather==="rain"?h?.9:.85:1,x=i.brakeBar/4.2*i.train.maxBrakeKN*y,w=h?i.regenBrakeKN*.18:i.dynamicBrake/100*i.train.maxBrakeKN*.14,E=x+w,C=-i.train.massTons*9.81*(i.currentGrade/100),A=Math.abs(i.speedMs),b=i.train.id==="whoosh"?.0062:i.train.id==="cc205"?.023:.0165,S=i.train.id==="whoosh"?7e-5:16e-5,L=i.train.id==="whoosh"?.011:.013,B=i.inTunnel?1.2:1,k=i.train.massTons*Math.abs(i.currentCurv)*.011,N=i.train.massTons*(L+S*A)+k+b*B*A*A;let U=_+C;i.speedMs>.05?U-=E+N:i.speedMs<-.05?U+=E+N:Math.abs(U)<=E+i.train.massTons*.025&&(U=0,i.speedMs=0),i.prevSpeedMs=i.speedMs,i.speedMs+=U/i.train.massTons*n,(i.prevSpeedMs>0&&i.speedMs<0&&_>=0||i.prevSpeedMs<0&&i.speedMs>0&&_<=0)&&(i.speedMs=0),i.speedMs=Pn(i.speedMs,-15,(i.train.maxSpeed+18)/3.6),i.speedKmh=i.speedMs*3.6,i.accelMs2=(i.speedMs-i.prevSpeedMs)/n,i.distM=Math.max(0,i.distM+i.speedMs*n),i.cabShake=Math.min(1,Math.abs(i.speedKmh)/180)*(i.onBridge?1.4:1),Math.abs(i.speedKmh)>i.maxSpeedReachedKmh&&(i.maxSpeedReachedKmh=Math.abs(i.speedKmh),i.train.id==="whoosh"&&i.maxSpeedReachedKmh>=340&&dh(i,t,"speed_350"));const z=Math.abs(_)*Math.abs(i.speedMs),Y=(i.train.isFreight?18:44)+(i.compressorOn?14:0)+(i.headlights>0?4:0);if(h){const M=z/.88+Y;if(i.energyKwh+=M*n/3600,i.regenBrakeKN>0&&Math.abs(i.speedMs)>1.5){const ee=i.regenBrakeKN*Math.abs(i.speedMs)*.72;i.regenKwh+=ee*n/3600}const O=Math.max(0,i.energyKwh-i.regenKwh),j=i.train.energyBudgetKwh||400;i.fuelPct=Pn(100-O/j*100,0,100)}else{i.energyKwh+=(z+Y)*n/3600;const M=.042+i.throttle/8*(i.train.maxTractionKN/320)*.72+(i.compressorOn?.015:0),O=i.train.fuelCapacityL||3200;i.fuelPct=Pn(i.fuelPct-M*n/O*100,0,100)}Math.abs(i.speedKmh)>5&&Math.abs(i.accelMs2)>1.45?i.comfort=Math.max(0,i.comfort-Math.abs(i.accelMs2-1.45)*4.5*n):Math.abs(i.speedKmh)>5&&(i.comfort=Math.min(100,i.comfort+.4*n)),i.speedKmh>i.currentLimit+5?(i.overspeedSec+=n,i.overspeedSec>2.2&&(i.overspeedSec=0,Sn(i,t,`Melebihi batas kecepatan (${Math.round(i.speedKmh)}/${i.currentLimit} km/j)!`,-60,"danger"))):i.overspeedSec=0;let W=!1;for(const M of i.signals){if(M.isHold&&!M.holdCleared){const O=M.distM-i.distM;O<450&&O>5&&Math.abs(i.speedKmh)<12&&(M.holdWait=(M.holdWait||0)+n,M.holdWait>=5.5&&(M.aspect="GREEN",M.holdCleared=!0,W=!0,Sn(i,t,"Sinyal berubah HIJAU — jalur aman!",150,"success"),(Oe=t.onChime)==null||Oe.call(t,"depart")))}!M.passed&&i.distM>M.distM+6&&(M.passed=!0,M.aspect==="RED"?(i.spadCount++,i.mode==="career"?(i.eBrake=!0,i.throttle=0,(Ce=t.onBrakeHiss)==null||Ce.call(t,1),Sn(i,t,"PELANGGARAN SINYAL MERAH (SPAD)! Rem Darurat aktif!",-350,"danger")):Sn(i,t,"Melewati Sinyal Merah (Mode Bebas)",0,"warn")):M.aspect==="YELLOW"&&i.speedKmh>65&&Sn(i,t,"Sinyal Kuning! Kurangi kecepatan.",-30,"warn"))}W&&i.signals.forEach(M=>{M.linkedHold&&(M.aspect="GREEN")});let Z=null;for(const M of i.route.crossings){const O=M.distM-i.distM;(Z===null||Math.abs(O)<Math.abs(Z))&&(Z=O),O>-30&&O<360&&i.hornPressed&&!i.crossedWhistles.has(M.distM)&&(i.crossedWhistles.add(M.distM),Sn(i,t,`Semboyan 35 (${M.name}) — Klakson tepat waktu!`,100,"success"))}i.nearestCrossingDist=Z;for(const M of i.aiTrains)M.distM-=M.speedMs*n,M.distM<i.distM-900&&(M.distM=i.distM+2600+Math.random()*2400);if(i.sifaEnabled&&i.mode==="career"&&Math.abs(i.speedKmh)>22&&!i.autopilot)if(!i.sifaAlertActive)i.sifaTimer-=n,i.sifaTimer<=0&&(i.sifaAlertActive=!0,i.sifaCountdown=6.5,(Je=t.onChime)==null||Je.call(t,"sifa"));else{const M=Math.floor(i.sifaCountdown*2);i.sifaCountdown-=n,Math.floor(i.sifaCountdown*2)!==M&&((qe=t.onChime)==null||qe.call(t,"sifa")),i.sifaCountdown<=0&&(i.sifaAlertActive=!1,i.sifaTimer=32,i.eBrake=!0,i.throttle=0,(Pe=t.onBrakeHiss)==null||Pe.call(t,1),Sn(i,t,"SIFA tidak dikonfirmasi! Rem Darurat aktif.",-150,"danger"))}else i.sifaAlertActive=!1;const $=i.route.stations[i.nextStationIdx];if($){const M=$.distM-i.distM;if(M<680&&M>520&&!$._announced&&($._announced=!0,(D=t.onToast)==null||D.call(t,`📢 Perhatian: Kereta segera tiba di ${$.name}. Siapkan pengereman!`,0,"info"),(et=t.onChime)==null||et.call(t,"station"),(Re=t.onPA)==null||Re.call(t,i.train.isFreight?`Perhatian masinis, kereta barang segera memasuki emplasemen ${$.name}.`:`Perhatian para penumpang, sebentar lagi kereta akan tiba di ${$.name}. Pastikan barang bawaan Anda tidak tertinggal.`)),i.boardingActive){i.boardingTimer+=n;const O=Pn(i.boardingTimer/Math.max(.5,i.boardingDuration),0,1);if(i.train.isFreight||(i.passengers=Math.round(i._boardingStartPax+(i._boardingTargetPax-i._boardingStartPax)*O)),i.boardingTimer>=i.boardingDuration){i.boardingActive=!1,i.passengers=i._boardingTargetPax,i.stationCompleted.add(i.nextStationIdx);const j=i.stationLog[i.nextStationIdx];if(j&&(j.status="done"),(Be=t.onChime)==null||Be.call(t,"depart"),i.nextStationIdx===i.route.stations.length-1){(_e=t.onFinish)==null||_e.call(t);return}const ee=i.route.stations[i.nextStationIdx+1];Sn(i,t,`Penumpang selesai di ${$.name}. Tutup pintu [O] & berangkat!`,120,"success"),!i.train.isFreight&&ee&&((tt=t.onPA)==null||tt.call(t,`Pintu akan segera ditutup. Stasiun berikutnya, ${ee.name}.`)),i.nextStationIdx++}}if(M<-140&&!i.stationCompleted.has(i.nextStationIdx)){i.stationCompleted.add(i.nextStationIdx),i.totalStops++;const O=i.stationLog[i.nextStationIdx];if(O&&(O.status="missed",O.actualSec=Math.round(i.elapsedSec),O.delaySec=Math.round(i.elapsedSec-$.schedSec)),Sn(i,t,`Melewati ${$.name} tanpa berhenti!`,-250,"danger"),i.nextStationIdx===i.route.stations.length-1){(Le=t.onFinish)==null||Le.call(t);return}i.nextStationIdx++}}if(i.distM>=i.route.lengthM-50){(P=t.onFinish)==null||P.call(t);return}i.wipersOn&&(i.wiperPhase=(i.wiperPhase+n*3.1)%(Math.PI*2))}function Cd(i,e={}){i.sifaAlertActive?(i.sifaAlertActive=!1,i.sifaTimer=32+Math.random()*14,Sn(i,e,"SIFA dikonfirmasi tepat waktu",25,"success")):i.sifaTimer=Math.max(i.sifaTimer,22)}function Rd(i,e={}){var n,s,r,a,o,c,l;if(!i.running||i.paused)return!1;if(Math.abs(i.speedKmh)>1.5)return(n=e.onToast)==null||n.call(e,"Berhentikan kereta (0 km/j) untuk membuka pintu!",0,"warn"),!1;const t=i.route.stations[i.nextStationIdx];if(i.doorsOpen)return i.boardingActive?((o=e.onToast)==null||o.call(e,"Tunggu penumpang selesai naik & turun!",0,"warn"),!1):(i.doorsOpen=!1,(c=e.onChime)==null||c.call(e,"door"),(l=e.onToast)==null||l.call(e,"Pintu ditutup — Siap berangkat!",0,"info"),!0);if(!t||Math.abs(t.distM-i.distM)>45)return(s=e.onToast)==null||s.call(e,"Posisi kereta terlalu jauh dari peron (maks ±45m)!",0,"warn"),!1;if(i.doorsOpen=!0,i.throttle=0,(r=e.onChime)==null||r.call(e,"door"),!i.stationCompleted.has(i.nextStationIdx)&&!i.boardingActive){const h=Math.abs(t.distM-i.distM);let d=h<=6?300:h<=18?200:100;const u=h<=6?"SEMPURNA!":h<=18?"Sangat Tepat":"Baik";h<=6&&(i.perfectStops++,dh(i,e,"perfect_stop"));const f=i.elapsedSec-t.schedSec;let g="Tepat Waktu";f<=25?(i.onTimeStops++,d+=100):g=`Telat ${Math.round(f)} dtk`;const v=i.nextStationIdx===i.route.stations.length-1;let m=0,p=0;if(!i.train.isFreight&&i.passengerCapacity>0)if(v)m=i.passengers,p=0;else{m=Math.min(i.passengers,Math.round(i.passengers*(.28+Math.random()*.24)));const x=i.passengers-m,w=Math.max(0,i.passengerCapacity-x);p=Math.min(w,Math.round(i.passengerCapacity*(.2+Math.random()*.26)))}i._boardingStartPax=i.passengers,i._boardingTargetPax=Math.max(0,i.passengers-m+p);const _=i.stationLog[i.nextStationIdx];_&&(_.actualSec=Math.round(i.elapsedSec),_.delaySec=Math.round(f),_.stopErrorM=Math.round(h*10)/10,_.status="boarding",_.alighted=m,_.boarded=p),i.totalStops++,i.boardingActive=!0,i.boardingTimer=0,i.boardingDuration=t.stopSec||8;const y=i.train.isFreight?"":` • -${m}/+${p} pnp`;Sn(i,e,`Berhenti di ${t.name}: ${u} (±${Math.round(h)}m, ${g}${y})`,d,"success"),i.train.isFreight||(a=e.onPA)==null||a.call(e,v?`Selamat datang di ${t.name}, stasiun tujuan akhir. Terima kasih telah menggunakan Kereta Api Nusantara.`:`Tiba di ${t.name}. Pintu dibuka, silakan turun dengan hati-hati.`)}return!0}function Pd(i){i.finished=!0,i.running=!1;const e=Math.round(i.comfort*3),t=i.score+e,n=Math.max(1,i.route.stations.length-1),s=t/(1e3+n*480);let r="C",a="#f59e0b";s>=.92&&i.spadCount===0?(r="S",a="#10b981"):s>=.78&&i.spadCount===0?(r="A",a="#0ea5e9"):s>=.62?(r="B",a="#6366f1"):s<.42&&(r="D",a="#dc2626");const o=i.distM>=i.route.lengthM*.75,c=new Set(i.unlockedThisTrip);i.perfectStops>=1&&c.add("perfect_stop"),o&&i.spadCount===0&&c.add("zero_spad"),i.train.id==="whoosh"&&i.maxSpeedReachedKmh>=340&&c.add("speed_350"),o&&i.experiencedRain&&i.spadCount===0&&i.comfort>=80&&c.add("rain_master"),o&&i.train.id==="cc205"&&c.add("freight_king"),o&&i.comfort>=88&&(i.train.isElectric?i.regenKwh>=10:i.fuelPct>=82)&&c.add("eco_driver"),i.unlockedThisTrip=Array.from(c);const l=$r(),h=new Set(l.achievements||[]),d=es.filter(p=>c.has(p.id)&&!h.has(p.id)),u=i.scenarioId?Zs.find(p=>p.id===i.scenarioId):null,f=u&&o&&i.spadCount===0&&u.bonusXp||0,g=d.reduce((p,_)=>p+(_.xpReward||0),0),m=(i.mode==="career"?Math.max(120,Math.round(t*.25)):80)+f+g;return i._summarySaved||(i._summarySaved=!0,l.xp+=m,l.trips+=1,l.totalKm=Math.round((l.totalKm+i.distM/1e3)*10)/10,l.bestScores[i.route.id]=Math.max(l.bestScores[i.route.id]||0,t),l.achievements=Array.from(new Set([...l.achievements||[],...c])),yd(l)),{grade:r,gradeColor:a,score:t,baseScore:i.score,comfortBonus:e,xpGain:m,scenarioBonusXp:f,achBonusXp:g,stats:{elapsedSec:i.elapsedSec,distKm:Math.round(i.distM/1e3*100)/100,comfort:Math.round(i.comfort),onTimeStops:i.onTimeStops,expectedStops:n,totalStops:i.totalStops,perfectStops:i.perfectStops,spadCount:i.spadCount,maxSpeedKmh:Math.round(i.maxSpeedReachedKmh),fuelPct:Math.round(i.fuelPct),energyKwh:Math.round(i.energyKwh*10)/10,regenKwh:Math.round(i.regenKwh*10)/10,passengers:i.passengers},newlyUnlockedAchievements:d,career:l}}class Ld{constructor(){this.ctx=null,this.enabled=!0,this.voiceEnabled=!0,this.initialized=!1,this.hornNodes=null,this.hornActive=!1,this.lastClackDist=0,this.lastBellTime=0,this._lastUpdateMs=0,this._lastTunnelBoomMs=0,this._prevInTunnel=null,this._wasActive=!1,this.turboSpool=0,this._idVoice=null,this._voicesBound=!1,this._initSpeechVoices()}_initSpeechVoices(){try{if(typeof window>"u"||!("speechSynthesis"in window)||!window.speechSynthesis)return;const e=()=>{try{const t=window.speechSynthesis.getVoices?window.speechSynthesis.getVoices():[];if(!Array.isArray(t)||t.length===0)return;this._idVoice=t.find(n=>n.lang&&n.lang.toLowerCase()==="id-id")||t.find(n=>n.lang&&n.lang.toLowerCase().startsWith("id"))||t.find(n=>n.name&&/indonesia/i.test(n.name))||null}catch{}};e(),!this._voicesBound&&typeof window.speechSynthesis.addEventListener=="function"?(this._voicesBound=!0,window.speechSynthesis.addEventListener("voiceschanged",e)):!this._voicesBound&&"onvoiceschanged"in window.speechSynthesis&&(this._voicesBound=!0,window.speechSynthesis.onvoiceschanged=e)}catch{}}init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=typeof window<"u"&&(window.AudioContext||window.webkitAudioContext);if(!e)return;this.ctx=new e;const t=this.ctx.sampleRate;this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.58:0,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-8,this.limiter.knee.value=14,this.limiter.ratio.value=4,this.limiter.attack.value=.004,this.limiter.release.value=.14,this.master.connect(this.limiter),this.limiter.connect(this.ctx.destination),this.cabFilter=this.ctx.createBiquadFilter(),this.cabFilter.type="lowpass",this.cabFilter.frequency.value=6500,this.cabBus=this.ctx.createGain(),this.cabBus.gain.value=1,this.cabBus.connect(this.cabFilter),this.cabFilter.connect(this.master);const n=t*2;this.noiseBuf=this.ctx.createBuffer(1,n,t);const s=this.noiseBuf.getChannelData(0);for(let g=0;g<n;g++)s[g]=Math.random()*2-1;const r=t*3;this.pinkNoiseBuf=this.ctx.createBuffer(1,r,t);const a=this.pinkNoiseBuf.getChannelData(0);let o=0,c=0,l=0,h=0,d=0,u=0,f=0;for(let g=0;g<r;g++){const v=Math.random()*2-1;o=.99886*o+v*.0555179,c=.99332*c+v*.0750759,l=.969*l+v*.153852,h=.8665*h+v*.3104856,d=.55*d+v*.5329522,u=-.7616*u-v*.016898,a[g]=Math.max(-1,Math.min(1,(o+c+l+h+d+u+f+v*.5362)*.11)),f=v*.115926}this.dieselOsc1=this.ctx.createOscillator(),this.dieselOsc2=this.ctx.createOscillator(),this.dieselOsc3=this.ctx.createOscillator(),this.dieselOsc1.type="sawtooth",this.dieselOsc2.type="triangle",this.dieselOsc3.type="square",this.dieselOsc1.frequency.value=36,this.dieselOsc2.frequency.value=18,this.dieselOsc3.frequency.value=54,this.dieselSubGain=this.ctx.createGain(),this.dieselSubGain.gain.value=.75,this.dieselRaspGain=this.ctx.createGain(),this.dieselRaspGain.gain.value=.28,this.dieselFilter=this.ctx.createBiquadFilter(),this.dieselFilter.type="lowpass",this.dieselFilter.frequency.value=190,this.dieselFilter.Q.value=1.6,this.dieselChugGain=this.ctx.createGain(),this.dieselChugGain.gain.value=.72,this.dieselLfo=this.ctx.createOscillator(),this.dieselLfo.type="sine",this.dieselLfo.frequency.value=7.5,this.dieselLfoDepth=this.ctx.createGain(),this.dieselLfoDepth.gain.value=.28,this.dieselLfo.connect(this.dieselLfoDepth),this.dieselLfoDepth.connect(this.dieselChugGain.gain),this.dieselOutGain=this.ctx.createGain(),this.dieselOutGain.gain.value=0,this.dieselOsc1.connect(this.dieselFilter),this.dieselOsc2.connect(this.dieselSubGain),this.dieselSubGain.connect(this.dieselFilter),this.dieselOsc3.connect(this.dieselRaspGain),this.dieselRaspGain.connect(this.dieselFilter),this.dieselFilter.connect(this.dieselChugGain),this.dieselChugGain.connect(this.dieselOutGain),this.dieselOutGain.connect(this.cabBus),this.dieselOsc1.start(),this.dieselOsc2.start(),this.dieselOsc3.start(),this.dieselLfo.start(),this.turboOsc1=this.ctx.createOscillator(),this.turboOsc2=this.ctx.createOscillator(),this.turboOsc1.type="sine",this.turboOsc2.type="triangle",this.turboOsc1.frequency.value=820,this.turboOsc2.frequency.value=1230,this.turboHarmGain=this.ctx.createGain(),this.turboHarmGain.gain.value=.22,this.turboFilter=this.ctx.createBiquadFilter(),this.turboFilter.type="bandpass",this.turboFilter.frequency.value=1200,this.turboFilter.Q.value=2.4,this.turboGain=this.ctx.createGain(),this.turboGain.gain.value=0,this.turboOsc1.connect(this.turboFilter),this.turboOsc2.connect(this.turboHarmGain),this.turboHarmGain.connect(this.turboFilter),this.turboFilter.connect(this.turboGain),this.turboGain.connect(this.cabBus),this.turboOsc1.start(),this.turboOsc2.start(),this.vvvfOsc1=this.ctx.createOscillator(),this.vvvfOsc2=this.ctx.createOscillator(),this.vvvfOsc3=this.ctx.createOscillator(),this.vvvfOsc1.type="sine",this.vvvfOsc2.type="triangle",this.vvvfOsc3.type="sawtooth",this.vvvfOsc1.frequency.value=240,this.vvvfOsc2.frequency.value=360,this.vvvfOsc3.frequency.value=480,this.vvvfHarm2Gain=this.ctx.createGain(),this.vvvfHarm2Gain.gain.value=.42,this.vvvfHarm3Gain=this.ctx.createGain(),this.vvvfHarm3Gain.gain.value=.14,this.vvvfFilter=this.ctx.createBiquadFilter(),this.vvvfFilter.type="bandpass",this.vvvfFilter.frequency.value=900,this.vvvfFilter.Q.value=1.1,this.vvvfGain=this.ctx.createGain(),this.vvvfGain.gain.value=0,this.vvvfOsc1.connect(this.vvvfFilter),this.vvvfOsc2.connect(this.vvvfHarm2Gain),this.vvvfHarm2Gain.connect(this.vvvfFilter),this.vvvfOsc3.connect(this.vvvfHarm3Gain),this.vvvfHarm3Gain.connect(this.vvvfFilter),this.vvvfFilter.connect(this.vvvfGain),this.vvvfGain.connect(this.cabBus),this.vvvfOsc1.start(),this.vvvfOsc2.start(),this.vvvfOsc3.start(),this.hsOsc1=this.ctx.createOscillator(),this.hsOsc2=this.ctx.createOscillator(),this.hsOsc3=this.ctx.createOscillator(),this.hsOsc1.type="sine",this.hsOsc2.type="sine",this.hsOsc3.type="triangle",this.hsOsc1.frequency.value=130,this.hsOsc2.frequency.value=195,this.hsOsc3.frequency.value=260,this.hsHarm2Gain=this.ctx.createGain(),this.hsHarm2Gain.gain.value=.45,this.hsHarm3Gain=this.ctx.createGain(),this.hsHarm3Gain.gain.value=.16,this.hsFilter=this.ctx.createBiquadFilter(),this.hsFilter.type="lowpass",this.hsFilter.frequency.value=1400,this.hsGain=this.ctx.createGain(),this.hsGain.gain.value=0,this.hsOsc1.connect(this.hsFilter),this.hsOsc2.connect(this.hsHarm2Gain),this.hsHarm2Gain.connect(this.hsFilter),this.hsOsc3.connect(this.hsHarm3Gain),this.hsHarm3Gain.connect(this.hsFilter),this.hsFilter.connect(this.hsGain),this.hsGain.connect(this.cabBus),this.hsOsc1.start(),this.hsOsc2.start(),this.hsOsc3.start(),this.engGain=this.dieselOutGain,this.ambSrc=this.ctx.createBufferSource(),this.ambSrc.buffer=this.noiseBuf,this.ambSrc.loop=!0,this.ambFilter=this.ctx.createBiquadFilter(),this.ambFilter.type="bandpass",this.ambFilter.frequency.value=900,this.ambFilter.Q.value=.7,this.ambGain=this.ctx.createGain(),this.ambGain.gain.value=0,this.ambSrc.connect(this.ambFilter),this.ambFilter.connect(this.ambGain),this.ambGain.connect(this.cabBus),this.ambSrc.start(),this.aeroSrc=this.ctx.createBufferSource(),this.aeroSrc.buffer=this.pinkNoiseBuf,this.aeroSrc.loop=!0,this.aeroFilter=this.ctx.createBiquadFilter(),this.aeroFilter.type="bandpass",this.aeroFilter.frequency.value=380,this.aeroFilter.Q.value=.85,this.aeroGain=this.ctx.createGain(),this.aeroGain.gain.value=0,this.aeroSrc.connect(this.aeroFilter),this.aeroFilter.connect(this.aeroGain),this.aeroGain.connect(this.cabBus),this.aeroSrc.start(),this.rollSrc=this.ctx.createBufferSource(),this.rollSrc.buffer=this.pinkNoiseBuf,this.rollSrc.loop=!0,this.rollFilter=this.ctx.createBiquadFilter(),this.rollFilter.type="bandpass",this.rollFilter.frequency.value=170,this.rollFilter.Q.value=1.1,this.rollGain=this.ctx.createGain(),this.rollGain.gain.value=0,this.rollSrc.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.cabBus),this.rollSrc.start(),this.flangeSrc=this.ctx.createBufferSource(),this.flangeSrc.buffer=this.noiseBuf,this.flangeSrc.loop=!0,this.flangeBp1=this.ctx.createBiquadFilter(),this.flangeBp1.type="bandpass",this.flangeBp1.frequency.value=2680,this.flangeBp1.Q.value=20,this.flangeBp2=this.ctx.createBiquadFilter(),this.flangeBp2.type="bandpass",this.flangeBp2.frequency.value=4120,this.flangeBp2.Q.value=24,this.flangeLfo=this.ctx.createOscillator(),this.flangeLfo.type="sine",this.flangeLfo.frequency.value=4.2,this.flangeLfoDepth=this.ctx.createGain(),this.flangeLfoDepth.gain.value=95,this.flangeLfo.connect(this.flangeLfoDepth),this.flangeLfoDepth.connect(this.flangeBp1.frequency),this.flangeGain=this.ctx.createGain(),this.flangeGain.gain.value=0,this.flangeSrc.connect(this.flangeBp1),this.flangeSrc.connect(this.flangeBp2),this.flangeBp1.connect(this.flangeGain),this.flangeBp2.connect(this.flangeGain),this.flangeGain.connect(this.cabBus),this.flangeSrc.start(),this.flangeLfo.start(),this.slipSrc=this.ctx.createBufferSource(),this.slipSrc.buffer=this.noiseBuf,this.slipSrc.loop=!0,this.slipOsc=this.ctx.createOscillator(),this.slipOsc.type="sawtooth",this.slipOsc.frequency.value=1380,this.slipOscGain=this.ctx.createGain(),this.slipOscGain.gain.value=.2,this.slipFilter=this.ctx.createBiquadFilter(),this.slipFilter.type="bandpass",this.slipFilter.frequency.value=1900,this.slipFilter.Q.value=4.8,this.slipModGain=this.ctx.createGain(),this.slipModGain.gain.value=.55,this.slipLfo=this.ctx.createOscillator(),this.slipLfo.type="square",this.slipLfo.frequency.value=21,this.slipLfoDepth=this.ctx.createGain(),this.slipLfoDepth.gain.value=.45,this.slipLfo.connect(this.slipLfoDepth),this.slipLfoDepth.connect(this.slipModGain.gain),this.slipGain=this.ctx.createGain(),this.slipGain.gain.value=0,this.slipSrc.connect(this.slipFilter),this.slipOsc.connect(this.slipOscGain),this.slipOscGain.connect(this.slipFilter),this.slipFilter.connect(this.slipModGain),this.slipModGain.connect(this.slipGain),this.slipGain.connect(this.cabBus),this.slipSrc.start(),this.slipOsc.start(),this.slipLfo.start(),this.compOsc=this.ctx.createOscillator(),this.compOsc.type="triangle",this.compOsc.frequency.value=56,this.compNoiseSrc=this.ctx.createBufferSource(),this.compNoiseSrc.buffer=this.pinkNoiseBuf,this.compNoiseSrc.loop=!0,this.compNoiseGain=this.ctx.createGain(),this.compNoiseGain.gain.value=.35,this.compFilter=this.ctx.createBiquadFilter(),this.compFilter.type="lowpass",this.compFilter.frequency.value=165,this.compPulseGain=this.ctx.createGain(),this.compPulseGain.gain.value=.55,this.compLfo=this.ctx.createOscillator(),this.compLfo.type="sine",this.compLfo.frequency.value=4.6,this.compLfoDepth=this.ctx.createGain(),this.compLfoDepth.gain.value=.45,this.compLfo.connect(this.compLfoDepth),this.compLfoDepth.connect(this.compPulseGain.gain),this.compGain=this.ctx.createGain(),this.compGain.gain.value=0,this.compOsc.connect(this.compFilter),this.compNoiseSrc.connect(this.compNoiseGain),this.compNoiseGain.connect(this.compFilter),this.compFilter.connect(this.compPulseGain),this.compPulseGain.connect(this.compGain),this.compGain.connect(this.cabBus),this.compOsc.start(),this.compNoiseSrc.start(),this.compLfo.start(),this.sandSrc=this.ctx.createBufferSource(),this.sandSrc.buffer=this.noiseBuf,this.sandSrc.loop=!0,this.sandFilter=this.ctx.createBiquadFilter(),this.sandFilter.type="bandpass",this.sandFilter.frequency.value=4400,this.sandFilter.Q.value=1.3,this.sandGain=this.ctx.createGain(),this.sandGain.gain.value=0,this.sandSrc.connect(this.sandFilter),this.sandFilter.connect(this.sandGain),this.sandGain.connect(this.cabBus),this.sandSrc.start(),this.initialized=!0}catch{}}_silenceContinuous(e,t=.08){const n=[this.dieselOutGain,this.turboGain,this.vvvfGain,this.hsGain,this.ambGain,this.aeroGain,this.rollGain,this.flangeGain,this.slipGain,this.compGain,this.sandGain];for(let s=0;s<n.length;s++)n[s]&&n[s].gain.setTargetAtTime(0,e,t)}setEnabled(e){this.enabled=!!e,this.enabled||(this.stopHorn(),this.stopPA()),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.enabled?.58:0,this.ctx.currentTime,.05)}setVoiceEnabled(e){this.voiceEnabled=!!e,this.voiceEnabled||this.stopPA()}stopPA(){try{typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis&&typeof window.speechSynthesis.cancel=="function"&&window.speechSynthesis.cancel()}catch{}}announcePA(e,t={}){if(!this.enabled||!this.voiceEnabled||!e||typeof e!="string"||!e.trim())return!1;try{if(typeof window>"u"||!("speechSynthesis"in window)||!window.speechSynthesis||typeof SpeechSynthesisUtterance>"u")return!1;t&&t.chime&&this.playChime(typeof t.chime=="string"?t.chime:"station"),this._idVoice||this._initSpeechVoices();try{window.speechSynthesis.cancel()}catch{}const n=new SpeechSynthesisUtterance(e.trim());return n.lang=t&&t.lang||"id-ID",n.rate=Number.isFinite(t&&t.rate)?t.rate:.97,n.pitch=Number.isFinite(t&&t.pitch)?t.pitch:1,n.volume=Number.isFinite(t&&t.volume)?t.volume:.88,this._idVoice&&(n.voice=this._idVoice),window.speechSynthesis.speak(n),!0}catch{return!1}}update(e){const t=!!(e&&!e.paused&&e.running);if(this._wasActive&&!t&&this.stopPA(),this._wasActive=t,(!e||!e.running)&&(this._prevInTunnel=null,this.turboSpool=0),!this.initialized||!this.ctx||!this.enabled||!t){this.initialized&&this.ctx&&this._silenceContinuous(this.ctx.currentTime,.08);return}const n=this.ctx.currentTime,s=typeof performance<"u"?performance.now():Date.now(),r=this._lastUpdateMs>0?Math.max(.005,Math.min(.1,(s-this._lastUpdateMs)/1e3)):.016;this._lastUpdateMs=s;const a=Math.abs(Number(e.speedKmh)||0),o=Math.max(0,Number(e.throttle)||0),c=Math.min(1,o/8),l=Math.max(0,Number(e.brakeCmd)||0),h=e.train&&e.train.motorType||"diesel",d=e.camera==="cab",u=!!e.inTunnel,f=!!e.onBridge,g=Math.abs(Number(e.currentCurv)||0),v=!!e.wheelSlip,m=!!e.compressorOn,p=!!e.sanderOn,_=Number(e.distM)||0;if(this.cabFilter.frequency.setTargetAtTime(d?3600:11e3,n,.12),this.cabBus.gain.setTargetAtTime(d?.82:1.08,n,.12),h==="diesel"){const B=31+c*48+a*.14,k=7+c*16.5+Math.min(3.5,a*.028),N=.36-c*.14;this.dieselOsc1.frequency.setTargetAtTime(B,n,.08),this.dieselOsc2.frequency.setTargetAtTime(B*.5,n,.08),this.dieselOsc3.frequency.setTargetAtTime(B*1.5,n,.08),this.dieselLfo.frequency.setTargetAtTime(k,n,.09),this.dieselLfoDepth.gain.setTargetAtTime(N,n,.1),this.dieselFilter.frequency.setTargetAtTime(145+c*460+a*1.8,n,.1),this.dieselOutGain.gain.setTargetAtTime(.065+c*.095,n,.1);const U=Math.min(1,c*.92+(o>0?Math.min(.12,a/180):0)),z=U>this.turboSpool?.72:.46;this.turboSpool+=(U-this.turboSpool)*Math.min(1,r*z);const Y=760+this.turboSpool*2380,W=this.turboSpool>.04?Math.pow(this.turboSpool,1.35)*.042:0;this.turboOsc1.frequency.setTargetAtTime(Y,n,.06),this.turboOsc2.frequency.setTargetAtTime(Y*1.5,n,.06),this.turboFilter.frequency.setTargetAtTime(Y*1.05,n,.07),this.turboGain.gain.setTargetAtTime(W,n,.08),this.vvvfGain.gain.setTargetAtTime(0,n,.08),this.hsGain.gain.setTargetAtTime(0,n,.08)}else if(h==="vvvf"){const B=!!(e.dynBrakeActive||e.regenActive||o===0&&l>5&&a>4&&!e.eBrake),k=B&&o===0?.93:1;let N=240,U=1.5,z=2.5,Y=1.4;a<16?(N=245+a*14.5,U=1.5,z=2.02,Y=1.8):a<30?(N=335+(a-16)*21,U=1.5,z=2.5,Y=1.5):a<46?(N=305+(a-30)*19,U=1.333,z=2,Y=1.35):a<66?(N=280+(a-46)*15,U=1.5,z=2,Y=1.2):a<86?(N=265+(a-66)*11,U=1.5,z=2,Y=1.05):(N=290+(a-86)*4.8,U=1.5,z=2,Y=.9);const W=N*k;this.vvvfOsc1.frequency.setTargetAtTime(W,n,.045),this.vvvfOsc2.frequency.setTargetAtTime(W*U,n,.045),this.vvvfOsc3.frequency.setTargetAtTime(W*z,n,.045),this.vvvfFilter.frequency.setTargetAtTime(Math.min(3400,W*2.1+260),n,.07),this.vvvfFilter.Q.setTargetAtTime(Y,n,.08);let Z=.005;if(o>0)Z=Math.min(.115,.032+c*.068+a*25e-5);else if(B){const $=Math.min(1,l/80);Z=Math.min(.095,.026+$*.055)}else a>3&&(Z=Math.min(.025,.006+a*2e-4));this.vvvfGain.gain.setTargetAtTime(Z,n,.07),this.turboSpool=0,this.dieselOutGain.gain.setTargetAtTime(0,n,.08),this.turboGain.gain.setTargetAtTime(0,n,.08),this.hsGain.gain.setTargetAtTime(0,n,.08)}else{const B=!!(e.dynBrakeActive||e.regenActive||o===0&&l>5&&a>6&&!e.eBrake),k=B&&o===0?.95:1,N=(118+a*2.15+c*46)*k;this.hsOsc1.frequency.setTargetAtTime(N,n,.08),this.hsOsc2.frequency.setTargetAtTime(N*1.5,n,.08),this.hsOsc3.frequency.setTargetAtTime(N*2,n,.08),this.hsFilter.frequency.setTargetAtTime(Math.min(2800,950+a*4.5),n,.1);let U=.004;(a>1.5||o>0)&&(U=Math.min(.095,.016+c*.042+(B?Math.min(.035,l*4e-4):0)+a*18e-5)),this.hsGain.gain.setTargetAtTime(U,n,.08),this.turboSpool=0,this.dieselOutGain.gain.setTargetAtTime(0,n,.08),this.turboGain.gain.setTargetAtTime(0,n,.08),this.vvvfGain.gain.setTargetAtTime(0,n,.08)}const y=e.weather==="rain"?d?.075:.145:0,x=Math.max(0,(a-45)/280)*.1,w=u?1.6:1;this.ambFilter.frequency.setTargetAtTime(u?380:e.weather==="rain"?1280:680,n,.1),this.ambGain.gain.setTargetAtTime(Math.min(.28,(y+x)*w),n,.1);const E=Math.max(0,(a-75)/300)*.045,C=a>140?Math.pow(Math.min(1.25,(a-140)/210),1.35)*(h==="highspeed"?.24:.18):0,A=Math.min(.36,(E+C)*(u?1.55:1)),b=u?240+Math.min(480,a*1.4):310+Math.max(0,a-140)*4.8+Math.min(260,a*1.2);this.aeroFilter.frequency.setTargetAtTime(b,n,.09),this.aeroFilter.Q.setTargetAtTime(u?1.45:.75,n,.1),this.aeroGain.gain.setTargetAtTime(A,n,.09);const S=a>4?Math.min(.11,.012+a/160*.075):0,L=f?S*1.75:S;if(this.rollFilter.frequency.setTargetAtTime(f?225:140+Math.min(180,a*.9),n,.08),this.rollFilter.Q.setTargetAtTime(f?4.4:1,n,.08),this.rollGain.gain.setTargetAtTime(L,n,.09),g>.35&&a>35){const B=Math.min(1,(g-.35)/.85),k=Math.min(1,(a-35)/75),N=Math.min(.065,.012+B*k*.052),U=2520+a*4.5+B*320;this.flangeBp1.frequency.setTargetAtTime(U,n,.12),this.flangeBp2.frequency.setTargetAtTime(U*1.54,n,.12),this.flangeLfo.frequency.setTargetAtTime(3.6+a*.03,n,.15),this.flangeGain.gain.setTargetAtTime(N,n,.14)}else this.flangeGain.gain.setTargetAtTime(0,n,.12);if(v){const B=Math.min(.14,.065+c*.055);this.slipLfo.frequency.setTargetAtTime(18+c*9,n,.05),this.slipOsc.frequency.setTargetAtTime(1240+a*6+c*280,n,.05),this.slipFilter.frequency.setTargetAtTime(1750+c*650,n,.06),this.slipGain.gain.setTargetAtTime(B,n,.04)}else this.slipGain.gain.setTargetAtTime(0,n,.06);if(this.compGain.gain.setTargetAtTime(m?.075:0,n,.1),this.sandGain.gain.setTargetAtTime(p?.045:0,n,.07),_<this.lastClackDist-40&&(this.lastClackDist=_),a>6&&Math.abs(_-this.lastClackDist)>=22&&(this.lastClackDist=_,this.playRailClack(a,f)),this._prevInTunnel===null?this._prevInTunnel=u:u!==this._prevInTunnel&&(this._prevInTunnel=u,a>20&&this.playTunnelBoom(a)),e.nearestCrossingDist!==null&&e.nearestCrossingDist!==void 0&&Math.abs(e.nearestCrossingDist)<220&&s-this.lastBellTime>420){this.lastBellTime=s;const B=Math.max(0,1-Math.abs(e.nearestCrossingDist)/220);this.playCrossingBell(B,e.nearestCrossingDist>0?1.04:.94)}}playRailClack(e,t){if(!this.initialized||!this.ctx||!this.enabled)return;const n=this.ctx.currentTime,s=Math.max(8,Math.abs(Number(e)||40)),r=Math.min(.16,.032+s*72e-5)*(t?1.45:1),a=Math.max(.048,Math.min(.17,5/s));[{offset:0,gainScale:1},{offset:a,gainScale:.85}].forEach(({offset:c,gainScale:l})=>{const h=n+c,d=Math.max(.002,r*l),u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type="triangle",u.frequency.setValueAtTime(t?142:98,h),u.frequency.exponentialRampToValueAtTime(t?52:40,h+.048),f.gain.setValueAtTime(d,h),f.gain.exponentialRampToValueAtTime(8e-4,h+.055),u.connect(f),f.connect(this.cabBus),u.start(h),u.stop(h+.06);const g=this.ctx.createBufferSource();g.buffer=this.noiseBuf;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.value=t?1650:2100,v.Q.value=t?3.2:1.8;const m=this.ctx.createGain();m.gain.setValueAtTime(d*.55,h),m.gain.exponentialRampToValueAtTime(8e-4,h+.026),g.connect(v),v.connect(m),m.connect(this.cabBus),g.start(h,Math.random()*.5,.032),t&&[158,286,432].forEach((_,y)=>{const x=this.ctx.createOscillator(),w=this.ctx.createGain();x.type=y===0?"triangle":"sine",x.frequency.setValueAtTime(_,h),x.frequency.exponentialRampToValueAtTime(_*.96,h+.26);const E=d*(y===0?.52:y===1?.34:.18);w.gain.setValueAtTime(Math.max(.001,E),h),w.gain.exponentialRampToValueAtTime(8e-4,h+.28),x.connect(w),w.connect(this.cabBus),x.start(h),x.stop(h+.3)})})}playTunnelBoom(e=80){if(this.init(),!this.initialized||!this.ctx||!this.enabled)return;const t=typeof performance<"u"?performance.now():Date.now();if(t-this._lastTunnelBoomMs<350)return;this._lastTunnelBoomMs=t;const n=this.ctx.currentTime,s=Math.abs(Number(e)||80),r=Math.min(1.25,Math.max(.28,s/150)),a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(68+r*18,n),a.frequency.exponentialRampToValueAtTime(22,n+.34),o.gain.setValueAtTime(.001,n),o.gain.linearRampToValueAtTime(.26*r,n+.025),o.gain.exponentialRampToValueAtTime(8e-4,n+.38),a.connect(o),o.connect(this.master),a.start(n),a.stop(n+.4);const c=this.ctx.createBufferSource();c.buffer=this.pinkNoiseBuf;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(340+r*240,n),l.frequency.exponentialRampToValueAtTime(85,n+.44),l.Q.value=1.8;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,n),h.gain.linearRampToValueAtTime(.28*r,n+.035),h.gain.exponentialRampToValueAtTime(8e-4,n+.48),c.connect(l),l.connect(h),h.connect(this.master),c.start(n,Math.random()*.5,.52)}playSwitchClick(e="toggle"){if(this.init(),!this.initialized||!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,n=e==="notch"?520:e==="lever"?340:e==="button"?680:450,s=e==="notch"?2900:e==="lever"?1950:2550,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.frequency.exponentialRampToValueAtTime(120,t+.018),a.gain.setValueAtTime(.075,t),a.gain.exponentialRampToValueAtTime(8e-4,t+.022),r.connect(a),a.connect(this.master),r.start(t),r.stop(t+.025);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=s,c.Q.value=2.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.065,t),l.gain.exponentialRampToValueAtTime(8e-4,t+.014),o.connect(c),c.connect(l),l.connect(this.master),o.start(t,Math.random()*.5,.018)}playCrossingBell(e,t){if(!this.initialized||!this.ctx||!this.enabled)return;const n=this.ctx.currentTime,s=Math.max(.05,Math.min(1,Number(e)||.5)),r=Math.max(.7,Math.min(1.3,Number(t)||1));[{mult:1,vol:.065*s,dur:.27},{mult:2.03,vol:.024*s,dur:.16}].forEach(({mult:o,vol:c,dur:l})=>{const h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(1180*r*o,n),d.gain.setValueAtTime(Math.max(.001,c),n),d.gain.exponentialRampToValueAtTime(8e-4,n+l),h.connect(d),d.connect(this.cabBus),h.start(n),h.stop(n+l+.02)})}startHorn(e){if(this.init(),!this.initialized||!this.ctx||!this.enabled||this.hornActive)return;this.hornActive=!0;const t=this.ctx.currentTime,n=Array.isArray(e)&&e.length>0?e:[277.2,349.2,415.3],s=this.ctx.createGain(),r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1650,r.Q.value=1.4;const a=this.ctx.createBiquadFilter();a.type="peaking",a.frequency.value=820,a.Q.value=1.8,a.gain.value=4.5,s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.19,t+.075),r.connect(a),a.connect(s),s.connect(this.master);const o=[];n.forEach(c=>{const l=Math.max(80,Number(c)||300),h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(l*.992,t),h.frequency.linearRampToValueAtTime(l,t+.06),h.connect(r),h.start(t),o.push(h);const d=this.ctx.createOscillator();d.type="triangle",d.frequency.value=l*1.003,d.connect(r),d.start(t),o.push(d)}),this.hornNodes={oscs:o,gain:s}}stopHorn(){if(!this.hornActive||!this.hornNodes||!this.ctx)return;this.hornActive=!1;const e=this.ctx.currentTime,{oscs:t,gain:n}=this.hornNodes;n.gain.cancelScheduledValues(e),n.gain.setValueAtTime(Math.max(.001,n.gain.value),e),n.gain.exponentialRampToValueAtTime(8e-4,e+.19),t.forEach(s=>{try{s.stop(e+.21)}catch{}}),this.hornNodes=null}playBrakeHiss(e=.5){if(!this.initialized||!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,n=Math.max(.1,Math.min(1.2,Number(e)||.5)),s=.26+n*.22,r=this.ctx.createBufferSource();r.buffer=this.noiseBuf;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=1950;const o=this.ctx.createGain();o.gain.setValueAtTime(.085*n,t),o.gain.exponentialRampToValueAtTime(8e-4,t+s),r.connect(a),a.connect(o),o.connect(this.master),r.start(t,Math.random()*.4,s+.04);const c=this.ctx.createBufferSource();c.buffer=this.pinkNoiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1050,t),l.frequency.exponentialRampToValueAtTime(520,t+s),l.Q.value=1.2;const h=this.ctx.createGain();h.gain.setValueAtTime(.065*n,t),h.gain.exponentialRampToValueAtTime(8e-4,t+s),c.connect(l),l.connect(h),h.connect(this.master),c.start(t,Math.random()*.4,s+.04)}playChime(e="door"){if(this.init(),!this.initialized||!this.ctx||!this.enabled)return;const t=this.ctx.currentTime;if(e==="sifa"){[0,.13].forEach(s=>{const r=t+s,a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(1460,r),o.type="lowpass",o.frequency.value=2800,c.gain.setValueAtTime(.075,r),c.gain.exponentialRampToValueAtTime(8e-4,r+.095),a.connect(o),o.connect(c),c.connect(this.master),a.start(r),a.stop(r+.105)});return}const n=(s,r,a,o=.11)=>{const c=t+r,l=this.ctx.createOscillator(),h=this.ctx.createOscillator(),d=this.ctx.createGain(),u=this.ctx.createGain();l.type="sine",h.type="triangle",l.frequency.setValueAtTime(s,c),h.frequency.setValueAtTime(s*2,c),d.gain.setValueAtTime(.001,c),d.gain.linearRampToValueAtTime(o,c+.012),d.gain.exponentialRampToValueAtTime(8e-4,c+a),u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(o*.28,c+.008),u.gain.exponentialRampToValueAtTime(8e-4,c+a*.55),l.connect(d),h.connect(u),d.connect(this.master),u.connect(this.master),l.start(c),h.start(c),l.stop(c+a+.03),h.stop(c+a+.03)};e==="depart"?[{f:523.25,t:0,d:.34,v:.105},{f:659.25,t:.18,d:.34,v:.11},{f:783.99,t:.36,d:.36,v:.115},{f:659.25,t:.56,d:.28,v:.095},{f:1046.5,t:.74,d:.68,v:.125}].forEach(r=>n(r.f,r.t,r.d,r.v)):e==="station"?[{f:659.25,t:0,d:.44,v:.11},{f:523.25,t:.26,d:.44,v:.105},{f:587.33,t:.52,d:.44,v:.105},{f:392,t:.78,d:.72,v:.115}].forEach(r=>n(r.f,r.t,r.d,r.v)):e==="door"?(n(659.25,0,.32,.105),n(523.25,.2,.42,.105)):(n(440,0,.32,.095),n(329.63,.2,.38,.095))}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="175",Id=0,Nc=1,Dd=2,uh=1,fh=2,$n=3,ti=0,Yt=1,Ht=2,Qn=0,Di=1,Ws=2,Bc=3,Uc=4,Nd=5,Ci=100,Bd=101,Ud=102,Fd=103,Od=104,kd=200,zd=201,Gd=202,Hd=203,Qa=204,eo=205,Vd=206,Wd=207,Xd=208,qd=209,Kd=210,$d=211,Yd=212,jd=213,Jd=214,to=0,no=1,io=2,ss=3,so=4,ro=5,ao=6,oo=7,ph=0,Zd=1,Qd=2,pi=0,mh=1,gh=2,vh=3,Yo=4,xh=5,_h=6,Mh=7,Fc="attached",eu="detached",yh=300,rs=301,as=302,Gr=303,co=304,jr=306,Un=1e3,Dn=1001,Hr=1002,jt=1003,Sh=1004,Ps=1005,Nt=1006,Ir=1007,Nn=1008,ni=1009,bh=1010,Th=1011,Xs=1012,jo=1013,Ni=1014,Qt=1015,sn=1016,Jo=1017,Zo=1018,qs=1020,Eh=35902,wh=1021,Ah=1022,mn=1023,Ch=1024,Rh=1025,Ks=1026,$s=1027,Qo=1028,ec=1029,Ph=1030,tc=1031,nc=1033,Dr=33776,Nr=33777,Br=33778,Ur=33779,lo=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,vo=37808,xo=37809,_o=37810,Mo=37811,yo=37812,So=37813,bo=37814,To=37815,Eo=37816,wo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Fr=36492,Lo=36494,Io=36495,Lh=36283,Do=36284,No=36285,Bo=36286,Ys=2300,js=2301,aa=2302,Oc=2400,kc=2401,zc=2402,tu=2500,nu=0,Ih=1,Uo=2,iu=3200,su=3201,Dh=0,ru=1,ui="",St="srgb",Vt="srgb-linear",Vr="linear",pt="srgb",Oi=7680,Gc=519,au=512,ou=513,cu=514,Nh=515,lu=516,hu=517,du=518,uu=519,Fo=35044,Hc="300 es",Zn=2e3,Wr=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vc=1234567;const Ns=Math.PI/180,os=180/Math.PI;function wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function ic(i,e){return(i%e+e)%e}function fu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pu(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function mu(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function gu(i,e=1){return e-Math.abs(ic(i,e*2)-e)}function vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _u(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mu(i,e){return i+Math.random()*(e-i)}function yu(i){return i*(.5-Math.random())}function Su(i){i!==void 0&&(Vc=i);let e=Vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bu(i){return i*Ns}function Tu(i){return i*os}function Eu(i){return(i&i-1)===0&&i!==0}function wu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cu(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ln={DEG2RAD:Ns,RAD2DEG:os,generateUUID:wn,clamp:Xe,euclideanModulo:ic,mapLinear:fu,inverseLerp:pu,lerp:Bs,damp:mu,pingpong:gu,smoothstep:vu,smootherstep:xu,randInt:_u,randFloat:Mu,randFloatSpread:yu,seededRandom:Su,degToRad:bu,radToDeg:Tu,isPowerOfTwo:Eu,ceilPowerOfTwo:wu,floorPowerOfTwo:Au,setQuaternionFromProperEuler:Cu,normalize:mt,denormalize:bn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,s,r,a,o,c,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],y=s[4],x=s[7],w=s[2],E=s[5],C=s[8];return r[0]=a*v+o*_+c*w,r[3]=a*m+o*y+c*E,r[6]=a*p+o*x+c*C,r[1]=l*v+h*_+d*w,r[4]=l*m+h*y+d*E,r[7]=l*p+h*x+d*C,r[2]=u*v+f*_+g*w,r[5]=u*m+f*y+g*E,r[8]=u*p+f*x+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new We;function Bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){const i=Js("canvas");return i.style.display="block",i}const Wc={};function Or(i){i in Wc||(Wc[i]=!0,console.warn(i))}function Pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Iu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){const i={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Vr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vt]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),i}const Qe=Du();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class Nu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=Js("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bu=0;class sc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ca(s[a].image)):r.push(ca(s[a]))}else r=ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class Pt extends ms{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=Dn,s=Dn,r=Nt,a=Nn,o=mn,c=ni,l=Pt.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=wn(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=yh;Pt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,s=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(f+1)/2,w=(p+1)/2,E=(h+u)/4,C=(d+v)/4,A=(g+m)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=C/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fu extends ms{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new sc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uh extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ou extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==u||l!==f||h!==g){let m=1-o;const p=c*u+l*f+h*g+d*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),E=Math.atan2(w,p*_);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}const x=o*_;if(c=c*m+u*x,l=l*m+f*x,h=h*m+g*x,d=d*m+v*x,m===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new I,Kc=new ii;class Fn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),ir.subVectors(this.max,ys),zi.subVectors(e.a,ys),Gi.subVectors(e.b,ys),Hi.subVectors(e.c,ys),si.subVectors(Gi,zi),ri.subVectors(Hi,Gi),vi.subVectors(zi,Hi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-vi.z,vi.y,si.z,0,-si.x,ri.z,0,-ri.x,vi.z,0,-vi.x,-si.y,si.x,0,-ri.y,ri.x,0,-vi.y,vi.x,0];return!ha(t,zi,Gi,Hi,ir)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,zi,Gi,Hi,ir))?!1:(sr.crossVectors(si,ri),t=[sr.x,sr.y,sr.z],ha(t,zi,Gi,Hi,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,nr=new Fn,zi=new I,Gi=new I,Hi=new I,si=new I,ri=new I,vi=new I,ys=new I,ir=new I,sr=new I,xi=new I;function ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ku=new Fn,Ss=new I,da=new I;class On{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ku.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(da)),this.expandByPoint(Ss.copy(e.center).sub(da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new I,ua=new I,rr=new I,ai=new I,fa=new I,ar=new I,pa=new I;class Jr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ua.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(rr),o=ai.dot(this.direction),c=-ai.dot(rr),l=ai.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ua).addScaledVector(rr,u),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){fa.subVectors(t,e),ar.subVectors(n,e),pa.crossVectors(fa,ar);let a=this.direction.dot(pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,e);const c=o*this.direction.dot(ar.crossVectors(ai,ar));if(c<0)return null;const l=o*this.direction.dot(fa.cross(ai));if(l<0||c+l>a)return null;const h=-o*ai.dot(pa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,v,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,v=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zu,e,Gu)}lookAt(e,t,n){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),oi.crossVectors(n,tn),oi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),oi.crossVectors(n,tn)),oi.normalize(),or.crossVectors(tn,oi),s[0]=oi.x,s[4]=or.x,s[8]=tn.x,s[1]=oi.y,s[5]=or.y,s[9]=tn.y,s[2]=oi.z,s[6]=or.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],y=n[7],x=n[11],w=n[15],E=s[0],C=s[4],A=s[8],b=s[12],S=s[1],L=s[5],B=s[9],k=s[13],N=s[2],U=s[6],z=s[10],Y=s[14],W=s[3],Z=s[7],$=s[11],se=s[15];return r[0]=a*E+o*S+c*N+l*W,r[4]=a*C+o*L+c*U+l*Z,r[8]=a*A+o*B+c*z+l*$,r[12]=a*b+o*k+c*Y+l*se,r[1]=h*E+d*S+u*N+f*W,r[5]=h*C+d*L+u*U+f*Z,r[9]=h*A+d*B+u*z+f*$,r[13]=h*b+d*k+u*Y+f*se,r[2]=g*E+v*S+m*N+p*W,r[6]=g*C+v*L+m*U+p*Z,r[10]=g*A+v*B+m*z+p*$,r[14]=g*b+v*k+m*Y+p*se,r[3]=_*E+y*S+x*N+w*W,r[7]=_*C+y*L+x*U+w*Z,r[11]=_*A+y*B+x*z+w*$,r[15]=_*b+y*k+x*Y+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+v*(+t*c*f-t*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+m*(+t*l*d-t*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*d+t*o*u+s*a*d-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=d*m*l-v*u*l+v*c*f-o*m*f-d*c*p+o*u*p,y=g*u*l-h*m*l-g*c*f+a*m*f+h*c*p-a*u*p,x=h*v*l-g*d*l+g*o*f-a*v*f-h*o*p+a*d*p,w=g*d*c-h*v*c-g*o*u+a*v*u+h*o*m-a*d*m,E=t*_+n*y+s*x+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=_*C,e[1]=(v*u*r-d*m*r-v*s*f+n*m*f+d*s*p-n*u*p)*C,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*C,e[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*C,e[4]=y*C,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*C,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*f+t*c*f)*C,e[8]=x*C,e[9]=(g*d*r-h*v*r-g*n*f+t*v*f+h*n*p-t*d*p)*C,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*p+t*o*p)*C,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*f-t*o*f)*C,e[12]=w*C,e[13]=(h*v*s-g*d*s+g*n*u-t*v*u-h*n*m+t*d*m)*C,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*m-t*o*m)*C,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*u+t*o*u)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,v=a*h,m=a*d,p=o*d,_=c*l,y=c*h,x=c*d,w=n.x,E=n.y,C=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+x)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(u+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+y)*C,s[9]=(m-_)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const l=1/r,h=1/a,d=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Zn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let f,g;if(o===Zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Wr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn){const c=this.elements,l=1/(t-e),h=1/(n-s),d=1/(a-r),u=(t+e)*l,f=(n+s)*h;let g,v;if(o===Zn)g=(a+r)*d,v=-2*d;else if(o===Wr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Vi=new I,_n=new He,zu=new I(0,0,0),Gu=new I(1,1,1),oi=new I,or=new I,tn=new I,$c=new He,Yc=new ii;class Cn{constructor(e=0,t=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hu=0;const jc=new I,Wi=new ii,Vn=new He,cr=new I,bs=new I,Vu=new I,Wu=new ii,Jc=new I(1,0,0),Zc=new I(0,1,0),Qc=new I(0,0,1),el={type:"added"},Xu={type:"removed"},Xi={type:"childadded",child:null},ma={type:"childremoved",child:null};class vt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new I,t=new Cn,n=new ii,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new We}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Jc,e)}rotateY(e){return this.rotateOnAxis(Zc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jc,e)}translateY(e){return this.translateOnAxis(Zc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(bs,cr,this.up):Vn.lookAt(cr,bs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(el),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xu),ma.child=e,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(el),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new I(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new I,Wn=new I,ga=new I,Xn=new I,qi=new I,Ki=new I,tl=new I,va=new I,xa=new I,_a=new I,Ma=new ot,ya=new ot,Sa=new ot;class Tn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Wn.subVectors(n,t),ga.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Wn),c=Mn.dot(ga),l=Wn.dot(Wn),h=Wn.dot(ga),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ma.setScalar(0),ya.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(ya,r.y),a.addScaledVector(Sa,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Wn.subVectors(e,t),Mn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Ki.subVectors(r,n),va.subVectors(e,n);const c=qi.dot(va),l=Ki.dot(va);if(c<=0&&l<=0)return t.copy(n);xa.subVectors(e,s);const h=qi.dot(xa),d=Ki.dot(xa);if(h>=0&&d<=h)return t.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(qi,a);_a.subVectors(e,r);const f=qi.dot(_a),g=Ki.dot(_a);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ki,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return tl.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(tl,o);const p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(qi,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},lr={h:0,s:0,l:0};function ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=ic(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ba(a,r,e+1/3),this.g=ba(a,r,e),this.b=ba(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Qe.fromWorkingColorSpace(zt.copy(this),e),Math.round(Xe(zt.r*255,0,255))*65536+Math.round(Xe(zt.g*255,0,255))*256+Math.round(Xe(zt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(zt.copy(this),t);const n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=St){Qe.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,s=zt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(lr);const n=Bs(ci.h,lr.h,t),s=Bs(ci.s,lr.s,t),r=Bs(ci.l,lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ne;Ne.NAMES=Oh;let qu=0;class Bn extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Di,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=eo,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gt extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jn=Ku();function Ku(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function $u(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xe(i,-65504,65504),Jn.floatView[0]=i;const e=Jn.uint32View[0],t=e>>23&511;return Jn.baseTable[t]+((e&8388607)>>Jn.shiftTable[t])}function Yu(i){const e=i>>10;return Jn.uint32View[0]=Jn.mantissaTable[Jn.offsetTable[e]+(i&1023)]+Jn.exponentTable[e],Jn.floatView[0]}class hr{static toHalfFloat(e){return $u(e)}static fromHalfFloat(e){return Yu(e)}}const wt=new I,dr=new le;let ju=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ju++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fo,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fo&&(e.usage=this.usage),e}}class kh extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zh extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ju=0;const cn=new He,Ta=new vt,$i=new I,nn=new Fn,Ts=new Fn,Dt=new I;class Ct extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?zh:kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(nn.min,Ts.min),nn.expandByPoint(Dt),Dt.addVectors(nn.max,Ts.max),nn.expandByPoint(Dt)):(nn.expandByPoint(Ts.min),nn.expandByPoint(Ts.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&($i.fromBufferAttribute(e,l),Dt.add($i)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new I,c[A]=new I;const l=new I,h=new I,d=new I,u=new le,f=new le,g=new le,v=new I,m=new I;function p(A,b,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[A].add(v),o[b].add(v),o[S].add(v),c[A].add(m),c[b].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){const S=_[A],L=S.start,B=S.count;for(let k=L,N=L+B;k<N;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new I,x=new I,w=new I,E=new I;function C(A){w.fromBufferAttribute(s,A),E.copy(w);const b=o[A];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(E,b);const L=x.dot(c[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,b=_.length;A<b;++A){const S=_[A],L=S.start,B=S.count;for(let k=L,N=L+B;k<N;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new At(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nl=new He,_i=new Jr,ur=new On,il=new I,fr=new I,pr=new I,mr=new I,Ea=new I,gr=new I,sl=new I,vr=new I;class V extends vt{constructor(e=new Ct,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Ea.fromBufferAttribute(d,e),a?gr.addScaledVector(Ea,h):gr.addScaledVector(Ea.sub(t),h))}t.add(gr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(ur.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ur,il)===null||_i.origin.distanceToSquared(il)>(e.far-e.near)**2))&&(nl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(nl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=y;x<w;x+=3){const E=o.getX(x),C=o.getX(x+1),A=o.getX(x+2);s=xr(this,p,e,n,l,h,d,E,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=xr(this,a,e,n,l,h,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,w=y;x<w;x+=3){const E=x,C=x+1,A=x+2;s=xr(this,p,e,n,l,h,d,E,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;s=xr(this,a,e,n,l,h,d,_,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Zu(i,e,t,n,s,r,a,o){let c;if(e.side===Yt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ti,o),c===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(vr);return l<t.near||l>t.far?null:{distance:l,point:vr.clone(),object:i}}function xr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,fr),i.getVertexPosition(c,pr),i.getVertexPosition(l,mr);const h=Zu(i,e,t,n,fr,pr,mr,sl);if(h){const d=new I;Tn.getBarycoord(sl,fr,pr,mr,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,c,l,d,new le)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,c,l,d,new le)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};Tn.getNormal(fr,pr,mr,u.normal),h.face=u,h.barycoord=d}return h}class ie extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function g(v,m,p,_,y,x,w,E,C,A,b){const S=x/C,L=w/A,B=x/2,k=w/2,N=E/2,U=C+1,z=A+1;let Y=0,W=0;const Z=new I;for(let $=0;$<z;$++){const se=$*L-k;for(let he=0;he<U;he++){const ve=he*S-B;Z[v]=ve*_,Z[m]=se*y,Z[p]=N,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(he/C),d.push(1-$/A),Y+=1}}for(let $=0;$<A;$++)for(let se=0;se<C;se++){const he=u+se+U*$,ve=u+se+U*($+1),X=u+(se+1)+U*($+1),ne=u+(se+1)+U*$;c.push(he,ve,ne),c.push(ve,X,ne),W+=6}o.addGroup(f,W,b),f+=W,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ie(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function Qu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const ls={clone:cs,merge:qt};var ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Hh extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new I,rl=new le,al=new le;class Kt extends Hh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,rl,al),t.subVectors(al,rl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,ji=1;class nf extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(Yi,ji,e,t);s.layers=this.layers,this.add(s);const r=new Kt(Yi,ji,e,t);r.layers=this.layers,this.add(r);const a=new Kt(Yi,ji,e,t);a.layers=this.layers,this.add(a);const o=new Kt(Yi,ji,e,t);o.layers=this.layers,this.add(o);const c=new Kt(Yi,ji,e,t);c.layers=this.layers,this.add(c);const l=new Kt(Yi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vh extends Pt{constructor(e=[],t=rs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sf extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ie(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Qn});r.uniforms.tEquirect.value=t;const a=new V(s,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Nt),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Ye extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class rc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class af extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class of{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fo,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new I;class ac{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ac(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ol=new I,cl=new ot,ll=new ot,cf=new I,hl=new He,_r=new I,Aa=new On,dl=new He,Ca=new Jr;class lf extends V{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingBox.expandByPoint(_r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingSphere.expandByPoint(_r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(s),e.ray.intersectsSphere(Aa)!==!1&&(dl.copy(s).invert(),Ca.copy(e.ray).applyMatrix4(dl),!(this.boundingBox!==null&&Ca.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ca)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===eu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;cl.fromBufferAttribute(s.attributes.skinIndex,e),ll.fromBufferAttribute(s.attributes.skinWeight,e),ol.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=ll.getComponent(r);if(a!==0){const o=cl.getComponent(r);hl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(cf.copy(ol).applyMatrix4(hl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wh extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oc extends Pt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,h=jt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ul=new He,hf=new He;class cc{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:hf;ul.multiplyMatrices(o,t[r]),ul.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new oc(t,e,e,mn,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Wh),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Oo extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ji=new He,fl=new He,Mr=[],pl=new Fn,df=new He,Es=new V,ws=new On;class Yn extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),pl.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),ws.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),fl.multiplyMatrices(n,Ji),Es.matrixWorld=fl,Es.raycast(e,Mr);for(let a=0,o=Mr.length;a<o;a++){const c=Mr[a];c.instanceId=r,c.object=this,t.push(c)}Mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(s*this.count),s,this.count,Qo,Qt));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ra=new I,uf=new I,ff=new We;class Ei{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ra.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ff.getNormalMatrix(e),s=this.coplanarPoint(Ra).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new On,yr=new I;class lc{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,u-l,m-f,x-p).normalize(),n[1].setComponents(c+r,u+l,m+f,x+p).normalize(),n[2].setComponents(c+a,u+h,m+g,x+_).normalize(),n[3].setComponents(c-a,u-h,m-g,x-_).normalize(),n[4].setComponents(c-o,u-d,m-v,x-y).normalize(),t===Zn)n[5].setComponents(c+o,u+d,m+v,x+y).normalize();else if(t===Wr)n[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(yr.x=s.normal.x>0?e.max.x:e.min.x,yr.y=s.normal.y>0?e.max.y:e.min.y,yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hc extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xr=new I,qr=new I,ml=new He,As=new Jr,Sr=new On,Pa=new I,gl=new I;class dc extends vt{constructor(e=new Ct,t=new hc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xr.fromBufferAttribute(t,s-1),qr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xr.distanceTo(qr);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,e.ray.intersectsSphere(Sr)===!1)return;ml.copy(s).invert(),As.copy(e.ray).applyMatrix4(ml);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),_=h.getX(v+1),y=br(this,e,As,c,p,_,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=br(this,e,As,c,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=br(this,e,As,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=br(this,e,As,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function br(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Xr.fromBufferAttribute(o,s),qr.fromBufferAttribute(o,r),t.distanceSqToSegment(Xr,qr,Pa,gl)>n)return;Pa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Pa);if(!(l<e.near||l>e.far))return{distance:l,point:gl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const vl=new I,xl=new I;class Xh extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vl.fromBufferAttribute(t,s),xl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vl.distanceTo(xl);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pf extends dc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class qh extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _l=new He,ko=new Jr,Tr=new On,Er=new I;class Kh extends vt{constructor(e=new Ct,t=new qh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,e.ray.intersectsSphere(Tr)===!1)return;_l.copy(s).invert(),ko.copy(e.ray).applyMatrix4(_l);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);Er.fromBufferAttribute(d,m),Ml(Er,m,c,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,v=f;g<v;g++)Er.fromBufferAttribute(d,g),Ml(Er,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ml(i,e,t,n,s,r,a){const o=ko.distanceSqToPoint(i);if(o<t){const c=new I;ko.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Us extends Pt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $h extends Pt{constructor(e,t,n=Ni,s,r,a,o=jt,c=jt,l,h=Ks){if(h!==Ks&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new le:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],a=[],o=new I,c=new He;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class uc extends kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mf extends uc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const wr=new I,La=new fc,Ia=new fc,Da=new fc;class gf extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(wr.subVectors(s[0],s[1]).add(s[0]),l=wr);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),La.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,m),Ia.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,m),Da.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ia.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Da.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(La.calc(c),Ia.calc(c),Da.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function vf(i,e){const t=1-i;return t*t*e}function xf(i,e){return 2*(1-i)*i*e}function _f(i,e){return i*i*e}function Fs(i,e,t,n){return vf(i,e)+xf(i,t)+_f(i,n)}function Mf(i,e){const t=1-i;return t*t*t*e}function yf(i,e){const t=1-i;return 3*t*t*i*e}function Sf(i,e){return 3*(1-i)*i*i*e}function bf(i,e){return i*i*i*e}function Os(i,e,t,n,s){return Mf(i,e)+yf(i,t)+Sf(i,n)+bf(i,s)}class Yh extends kn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(e,s.x,r.x,a.x,o.x),Os(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tf extends kn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(e,s.x,r.x,a.x,o.x),Os(e,s.y,r.y,a.y,o.y),Os(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jh extends kn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends kn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends kn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends kn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y),Fs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zh extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(yl(o,c.x,l.x,h.x,d.x),yl(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var Sl=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:gf,CubicBezierCurve:Yh,CubicBezierCurve3:Tf,EllipseCurve:uc,LineCurve:jh,LineCurve3:Ef,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:wf,SplineCurve:Zh});class Af extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}}class Cf extends Af{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new jh(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Jh(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Yh(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new uc(e,t,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pc extends Ct{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,u=new le,f=new I,g=new I,v=new I;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){const y=n+_*h*s,x=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*x,d.y=e[E].y,d.z=e[E].x*w,a.push(d.x,d.y,d.z),u.x=_/t,u.y=E/(e.length-1),o.push(u.x,u.y);const C=c[3*E+0]*x,A=c[3*E+1],b=c[3*E+0]*w;l.push(C,A,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const x=y+_*e.length,w=x,E=x+e.length,C=x+e.length+1,A=x+1;r.push(w,E,A),r.push(C,A,E)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pc(e.points,e.segments,e.phiStart,e.phiLength)}}class mc extends pc{constructor(e=1,t=1,n=4,s=8){const r=new Cf;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new mc(e.radius,e.length,e.capSegments,e.radialSegments)}}class it extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function _(){const x=new I,w=new I;let E=0;const C=(t-e)/n;for(let A=0;A<=r;A++){const b=[],S=A/r,L=S*(t-e)+e;for(let B=0;B<=s;B++){const k=B/s,N=k*c+o,U=Math.sin(N),z=Math.cos(N);w.x=L*U,w.y=-S*n+m,w.z=L*z,d.push(w.x,w.y,w.z),x.set(U,C,z).normalize(),u.push(x.x,x.y,x.z),f.push(k,1-S),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const S=v[b][A],L=v[b+1][A],B=v[b+1][A+1],k=v[b][A+1];(e>0||b!==0)&&(h.push(S,L,k),E+=3),(t>0||b!==r-1)&&(h.push(L,B,k),E+=3)}l.addGroup(p,E,0),p+=E}function y(x){const w=g,E=new le,C=new I;let A=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const L=g;for(let B=0;B<=s;B++){const N=B/s*c+o,U=Math.cos(N),z=Math.sin(N);C.x=b*z,C.y=m*S,C.z=b*U,d.push(C.x,C.y,C.z),u.push(0,S,0),E.x=U*.5+.5,E.y=z*.5*S+.5,f.push(E.x,E.y),g++}for(let B=0;B<s;B++){const k=w+B,N=L+B;x===!0?h.push(N,N+1,k):h.push(N+1,N,k),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ks extends it{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ks(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gc extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new I,x=new I,w=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],x),f(t[E+2],w),c(y,x,w,_)}function c(_,y,x,w){const E=w+1,C=[];for(let A=0;A<=E;A++){C[A]=[];const b=_.clone().lerp(x,A/E),S=y.clone().lerp(x,A/E),L=E-A;for(let B=0;B<=L;B++)B===0&&A===E?C[A][B]=b:C[A][B]=b.clone().lerp(S,B/L)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){const S=Math.floor(b/2);b%2===0?(u(C[A][S+1]),u(C[A+1][S]),u(C[A][S])):(u(C[A][S+1]),u(C[A+1][S+1]),u(C[A+1][S]))}}function l(_){const y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(x,1-w)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const y=a[_+0],x=a[_+2],w=a[_+4],E=Math.max(y,x,w),C=Math.min(y,x,w);E>.9&&C<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,y){const x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const _=new I,y=new I,x=new I,w=new I,E=new le,C=new le,A=new le;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),w.copy(_).add(y).add(x).divideScalar(3);const L=m(w);v(E,S+0,_,L),v(C,S+2,y,L),v(A,S+4,x,L)}}function v(_,y,x,w){w<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.vertices,e.indices,e.radius,e.details)}}class Kr extends gc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kr(e.radius,e.detail)}}class Zt extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*u-a;for(let y=0;y<l;y++){const x=y*d-r;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const y=_+l*p,x=_+l*(p+1),w=_+1+l*(p+1),E=_+1+l*p;f.push(y,x,E),f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class di extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new I,u=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const E=w/t;d.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(E+x,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=h[p][_+1],x=h[p][_],w=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(y,x,E),(p!==n-1||c<Math.PI)&&f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vc extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Rf extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ye extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $t extends ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Pf extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lf extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function If(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Df(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bl(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Qh(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Qs{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Nf extends Qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=e,o=2*t-n;break;case zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=e,c=2*n-t;break;case zc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+_*a[l+w]+y*a[c+w]+x*a[d+w];return r}}class Bf extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}}class Uf extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Rn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&If(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=js;class gs extends Rn{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ys;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class ed extends Rn{constructor(e,t,n,s){super(e,t,n,s)}}ed.prototype.ValueTypeName="color";class hs extends Rn{constructor(e,t,n,s){super(e,t,n,s)}}hs.prototype.ValueTypeName="number";class Ff extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)ii.slerpFlat(r,0,a,l-o,a,l,c);return r}}class ds extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ff(this.times,this.values,this.getValueSize(),e)}}ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends Rn{constructor(e,t,n){super(e,t,n)}}vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ys;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends Rn{constructor(e,t,n,s){super(e,t,n,s)}}us.prototype.ValueTypeName="vector";class Of{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(zf(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Df(c);c=bl(c,1,h),l=bl(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new hs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=s[d];u||(s[d]=u=[]),u.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,v){if(f.length!==0){const m=[],p=[];Qh(f,m,p,g),m.length!==0&&v.push(new d(u,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let v=0;v<u[g].morphTargets.length;v++)f[u[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let _=0;_!==u[g].morphTargets.length;++_){const y=u[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new hs(".morphTargetInfluence["+v+"]",m,p))}c=f.length*a}else{const f=".bones["+t[d].name+"]";n(us,f+".position",u,"pos",s),n(ds,f+".quaternion",u,"rot",s),n(us,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function kf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return ed;case"quaternion":return ds;case"bool":case"boolean":return gs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kf(i.type);if(i.times===void 0){const t=[],n=[];Qh(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Gf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Hf=new Gf;class Bi{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class Vf extends Error{constructor(e,t){super(e),this.response=t}}class xc extends Bi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=fi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:s});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=qn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){d.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,C=h.length;E<C;E++){const A=h[E];A.onProgress&&A.onProgress(w)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Vf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{fi.add(e,l);const h=qn[e];delete qn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=qn[e];if(h===void 0)throw this.manager.itemError(e),l;delete qn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Wf extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=fi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=Js("img");function c(){h(),fi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Xf extends Bi{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new oc,o=new xc(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:Dn,a.wrapT=l.wrapT!==void 0?l.wrapT:Dn,a.magFilter=l.magFilter!==void 0?l.magFilter:Nt,a.minFilter=l.minFilter!==void 0?l.minFilter:Nt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Nn),l.mipmapCount===1&&(a.minFilter=Nt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,s),a}}class td extends Bi{constructor(e){super(e)}load(e,t,n,s){const r=new Pt,a=new Wf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Zr extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qf extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new He,Tl=new I,El=new I;class _c{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Tl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tl),El.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(El),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kf extends _c{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class nd extends Zr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wl=new He,Cs=new I,Ba=new I;class $f extends _c{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cs),Ba.copy(n.position),Ba.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ba),n.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl)}}class Mc extends Zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qr extends Hh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yf extends _c{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class id extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Yf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class zs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class jf extends Bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=fi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),fi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(e,c),r.manager.itemStart(e)}}class Jf extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Zf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Al(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Al();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Al(){return performance.now()}const yc="\\[\\]\\.:\\/",Qf=new RegExp("["+yc+"]","g"),Sc="[^"+yc+"]",ep="[^"+yc.replace("\\.","")+"]",tp=/((?:WC+[\/:])*)/.source.replace("WC",Sc),np=/(WCOD+)?/.source.replace("WCOD",ep),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),rp=new RegExp("^"+tp+np+ip+sp+"$"),ap=["material","materials","bones","map"];class op{constructor(e,t,n){const s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(e){const t=rp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);ap.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=op;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Cl(i,e,t,n){const s=cp(n);switch(t){case wh:return i*e;case Ch:return i*e;case Rh:return i*e*2;case Qo:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case Ph:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case Ah:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fr:case Lo:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lh:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cp(i){switch(i){case ni:case bh:return{byteLength:1,components:1};case Xs:case Th:case sn:return{byteLength:2,components:1};case Jo:case Zo:return{byteLength:2,components:4};case Ni:case jo:case Qt:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lp(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_m=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,g0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,x0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,C0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,P0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,N0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,G0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:hp,alphahash_pars_fragment:dp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:vp,batching_pars_vertex:xp,batching_vertex:_p,begin_vertex:Mp,beginnormal_vertex:yp,bsdfs:Sp,iridescence_fragment:bp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Ip,common:Dp,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Bp,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:kp,colorspace_fragment:zp,colorspace_pars_fragment:Gp,envmap_fragment:Hp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:nm,envmap_vertex:qp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:Yp,fog_pars_fragment:jp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Zp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:em,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:am,lights_physical_fragment:om,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:hm,lights_fragment_end:dm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:vm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:ym,morphinstance_vertex:Sm,morphcolor_vertex:bm,morphnormal_vertex:Tm,morphtarget_pars_vertex:Em,morphtarget_vertex:wm,normal_fragment_begin:Am,normal_fragment_maps:Cm,normal_pars_fragment:Rm,normal_pars_vertex:Pm,normal_vertex:Lm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:km,project_vertex:zm,dithering_fragment:Gm,dithering_pars_fragment:Hm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Km,shadowmask_pars_fragment:$m,skinbase_vertex:Ym,skinning_pars_vertex:jm,skinning_vertex:Jm,skinnormal_vertex:Zm,specularmap_fragment:Qm,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:c0,background_vert:l0,background_frag:h0,backgroundCube_vert:d0,backgroundCube_frag:u0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:v0,distanceRGBA_frag:x0,equirect_vert:_0,equirect_frag:M0,linedashed_vert:y0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:T0,meshlambert_vert:E0,meshlambert_frag:w0,meshmatcap_vert:A0,meshmatcap_frag:C0,meshnormal_vert:R0,meshnormal_frag:P0,meshphong_vert:L0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:B0,meshtoon_frag:U0,points_vert:F0,points_frag:O0,shadow_vert:k0,shadow_frag:z0,sprite_vert:G0,sprite_frag:H0},ue={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},In={basic:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ne(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:qt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:qt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ne(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:qt([ue.points,ue.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:qt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:qt([ue.common,ue.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:qt([ue.sprite,ue.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:qt([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:qt([ue.lights,ue.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};In.physical={uniforms:qt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Cr={r:0,b:0,g:0},yi=new Cn,V0=new He;function W0(i,e,t,n,s,r,a){const o=new Ne(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1;const w=g(y);w===null?p(o,c):w&&w.isColor&&(p(w,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===jr)?(h===void 0&&(h=new V(new ie(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:cs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(x.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(yi)),h.material.toneMapped=Qe.getTransfer(w.colorSpace)!==pt,(d!==w||u!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new V(new Zt(2,2),new Ft({name:"BackgroundMaterial",uniforms:cs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Cr,Gh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,x,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m,dispose:_}}function X0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(S,L,B,k,N){let U=!1;const z=d(k,B,L);r!==z&&(r=z,l(r.object)),U=f(S,k,B,N),U&&g(S,k,B,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(S,L,B,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,L,B){const k=B.wireframe===!0;let N=n[S.id];N===void 0&&(N={},n[S.id]=N);let U=N[L.id];U===void 0&&(U={},N[L.id]=U);let z=U[k];return z===void 0&&(z=u(c()),U[k]=z),z}function u(S){const L=[],B=[],k=[];for(let N=0;N<t;N++)L[N]=0,B[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,L,B,k){const N=r.attributes,U=L.attributes;let z=0;const Y=B.getAttributes();for(const W in Y)if(Y[W].location>=0){const $=N[W];let se=U[W];if(se===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),$===void 0||$.attribute!==se||se&&$.data!==se.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(S,L,B,k){const N={},U=L.attributes;let z=0;const Y=B.getAttributes();for(const W in Y)if(Y[W].location>=0){let $=U[W];$===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const se={};se.attribute=$,$&&$.data&&(se.data=$.data),N[W]=se,z++}r.attributes=N,r.attributesNum=z,r.index=k}function v(){const S=r.newAttributes;for(let L=0,B=S.length;L<B;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const B=r.newAttributes,k=r.enabledAttributes,N=r.attributeDivisors;B[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),N[S]!==L&&(i.vertexAttribDivisor(S,L),N[S]=L)}function _(){const S=r.newAttributes,L=r.enabledAttributes;for(let B=0,k=L.length;B<k;B++)L[B]!==S[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function y(S,L,B,k,N,U,z){z===!0?i.vertexAttribIPointer(S,L,B,N,U):i.vertexAttribPointer(S,L,B,k,N,U)}function x(S,L,B,k){v();const N=k.attributes,U=B.getAttributes(),z=L.defaultAttributeValues;for(const Y in U){const W=U[Y];if(W.location>=0){let Z=N[Y];if(Z===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const $=Z.normalized,se=Z.itemSize,he=e.get(Z);if(he===void 0)continue;const ve=he.buffer,X=he.type,ne=he.bytesPerElement,de=X===i.INT||X===i.UNSIGNED_INT||Z.gpuType===jo;if(Z.isInterleavedBufferAttribute){const oe=Z.data,xe=oe.stride,Oe=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<W.locationSize;Ce++)p(W.location+Ce,oe.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let Ce=0;Ce<W.locationSize;Ce++)y(W.location+Ce,se/W.locationSize,X,$,xe*ne,(Oe+se/W.locationSize*Ce)*ne,de)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)p(W.location+oe,Z.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let oe=0;oe<W.locationSize;oe++)y(W.location+oe,se/W.locationSize,X,$,se*ne,se/W.locationSize*oe*ne,de)}}else if(z!==void 0){const $=z[Y];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(W.location,$);break;case 3:i.vertexAttrib3fv(W.location,$);break;case 4:i.vertexAttrib4fv(W.location,$);break;default:i.vertexAttrib1fv(W.location,$)}}}}_()}function w(){A();for(const S in n){const L=n[S];for(const B in L){const k=L[B];for(const N in k)h(k[N].object),delete k[N];delete L[B]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const B in L){const k=L[B];for(const N in k)h(k[N].object),delete k[N];delete L[B]}delete n[S.id]}function C(S){for(const L in n){const B=n[L];if(B[S.id]===void 0)continue;const k=B[S.id];for(const N in k)h(k[N].object),delete k[N];delete B[S.id]}}function A(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function q0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function K0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const A=C===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ni&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qt&&!A)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:E}}function $0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ei,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;c.value=x,x=h(g,u,y,f);for(let w=0;w!==y;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)a.copy(d[y]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Y0(i){let e=new WeakMap;function t(a,o){return o===Gr?a.mapping=rs:o===co&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gr||o===co)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new sf(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Qi=4,Rl=[.125,.215,.35,.446,.526,.582],Ri=20,Ua=new Qr,Pl=new Ne;let Fa=null,Oa=0,ka=0,za=!1;const wi=(1+Math.sqrt(5))/2,Zi=1/wi,Ll=[new I(-wi,Zi,0),new I(wi,Zi,0),new I(-Zi,0,wi),new I(Zi,0,wi),new I(0,wi,-Zi),new I(0,wi,Zi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],j0=new I;class zo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=j0}=r;Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fa,Oa,ka),this._renderer.xr.enabled=za,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:sn,format:mn,colorSpace:Vt,depthBuffer:!1},s=Il(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(r)),this._blurMaterial=Z0(r,e,t)}return s}_compileMaterial(e){const t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,n,s,r){const c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Pl),d.toneMapping=pi,d.autoClear=!1;const g=new Gt({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),v=new V(new ie,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Pl),m=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const x=this._cubeSize;Rr(s,y*x,_>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(v,c),d.render(e,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===rs||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new V(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ll[(s-r-1)%Ll.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new V(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let _=0;for(let C=0;C<Ri;++C){const A=C/v,b=Math.exp(-A*A/2);p.push(b),C===0?_+=b:C<m&&(_+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const x=this._sizeLods[s],w=3*x*(s>y-Qi?s-y+Qi:0),E=4*(this._cubeSize-x);Rr(t,w,E,3*x,2*x),c.setRenderTarget(t),c.render(d,Ua)}}function J0(i){const e=[],t=[],n=[];let s=i;const r=i-Qi+1+Rl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Qi?c=Rl[a-i+Qi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const C=E%3*2/3-1,A=E>2?0:-1,b=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];_.set(b,v*g*E),y.set(u,m*g*E);const S=[E,E,E,E,E,E];x.set(S,p*g*E)}const w=new Ct;w.setAttribute("position",new At(_,v)),w.setAttribute("uv",new At(y,m)),w.setAttribute("faceIndex",new At(x,p)),e.push(w),s>Qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Il(i,e,t){const n=new An(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Z0(i,e,t){const n=new Float32Array(Ri),s=new I(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Dl(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Nl(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Q0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Gr||c===co,h=c===rs||c===as;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new zo(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new zo(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const w=_[y+0],E=_[y+1],C=_[y+2];u.push(w,E,E,C,C,w)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const w=y+0,E=y+1,C=y+2;u.push(w,E,E,C,C,w)}}else return;const m=new(Bh(u)?zh:kh)(u,1);m.version=v;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function ng(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ig(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){const n=new WeakMap,s=new ot;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const C=new Float32Array(w*E*4*d),A=new Uh(C,w,E,d);A.type=Qt,A.needsUpdate=!0;const b=x*4;for(let L=0;L<d;L++){const B=p[L],k=_[L],N=y[L],U=w*E*4*L;for(let z=0;z<B.count;z++){const Y=z*b;g===!0&&(s.fromBufferAttribute(B,z),C[U+Y+0]=s.x,C[U+Y+1]=s.y,C[U+Y+2]=s.z,C[U+Y+3]=0),v===!0&&(s.fromBufferAttribute(k,z),C[U+Y+4]=s.x,C[U+Y+5]=s.y,C[U+Y+6]=s.z,C[U+Y+7]=0),m===!0&&(s.fromBufferAttribute(N,z),C[U+Y+8]=s.x,C[U+Y+9]=s.y,C[U+Y+10]=s.z,C[U+Y+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new le(w,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const rd=new Pt,Bl=new $h(1,1),ad=new Uh,od=new Ou,cd=new Vh,Ul=[],Fl=[],Ol=new Float32Array(16),kl=new Float32Array(9),zl=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ul[s];if(r===void 0&&(r=new Float32Array(s),Ul[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=Fl[e];t===void 0&&(t=new Int32Array(e),Fl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ag(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function hg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;zl.set(n),i.uniformMatrix2fv(this.addr,!1,zl),It(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;kl.set(n),i.uniformMatrix3fv(this.addr,!1,kl),It(t,n)}}function ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Ol.set(n),i.uniformMatrix4fv(this.addr,!1,Ol),It(t,n)}}function fg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=Nh,r=Bl):r=rd,t.setTexture2D(e||r,s)}function Sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cd,s)}function Tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ad,s)}function Eg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return dg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return _g;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Tg}}function wg(i,e){i.uniform1fv(this.addr,e)}function Ag(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function Cg(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Rg(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Pg(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lg(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Ng(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function Ug(i,e){i.uniform4iv(this.addr,e)}function Fg(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function zg(i,e){i.uniform4uiv(this.addr,e)}function Gg(i,e,t){const n=this.cache,s=e.length,r=ea(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rd,r[a])}function Hg(i,e,t){const n=this.cache,s=e.length,r=ea(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||od,r[a])}function Vg(i,e,t){const n=this.cache,s=e.length,r=ea(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cd,r[a])}function Wg(i,e,t){const n=this.cache,s=e.length,r=ea(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ad,r[a])}function Xg(i){switch(i){case 5126:return wg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Bg;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}class qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}}class Kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}}class $g{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function Gl(i,e){i.seq.push(e),i.map[e.id]=e}function Yg(i,e,t){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),a=Ga.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gl(t,l===void 0?new qg(o,i,e):new Kg(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new $g(o),Gl(t,d)),t=d}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Yg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Hl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const jg=37297;let Jg=0;function Zg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vl=new We;function Qg(i){Qe._getMatrix(Vl,Qe.workingColorSpace,i);const e=`mat3( ${Vl.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zg(i.getShaderSource(e),a)}else return s}function ev(i,e){const t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tv(i,e){let t;switch(e){case mh:t="Linear";break;case gh:t="Reinhard";break;case vh:t="Cineon";break;case Yo:t="ACESFilmic";break;case _h:t="AgX";break;case Mh:t="Neutral";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new I;function nv(){Qe.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function sv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ls(i){return i!==""}function Xl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ql(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(av,cv)}const ov=new Map;function cv(i,e){let t=$e[e];if(t===void 0){const n=ov.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Go(t)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(i){return i.replace(lv,hv)}function hv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $l(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function uv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function pv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ph:e="ENVMAP_BLENDING_MULTIPLY";break;case Zd:e="ENVMAP_BLENDING_MIX";break;case Qd:e="ENVMAP_BLENDING_ADD";break}return e}function mv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=dv(t),l=uv(t),h=fv(t),d=pv(t),u=mv(t),f=iv(t),g=sv(r),v=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==pi?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Go(a),a=Xl(a,t),a=ql(a,t),o=Go(o),o=Xl(o,t),o=ql(o,t),a=Kl(a),o=Kl(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+a,x=_+p+o,w=Hl(s,s.VERTEX_SHADER,y),E=Hl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(E).trim();let U=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{const Y=Wl(s,w,"vertex"),W=Wl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Y+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||N==="")&&(z=!1);z&&(L.diagnostics={runnable:U,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(E),A=new kr(s,v),b=rv(s,v)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let vv=0;class xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _v(e),t.set(e,n)),n}}class _v{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}}function Mv(i,e,t,n,s,r,a){const o=new Fh,c=new xv,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,B,k){const N=B.fog,U=k.geometry,z=b.isMeshStandardMaterial?B.environment:null,Y=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),W=Y&&Y.mapping===jr?Y.image.height:null,Z=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,se=$!==void 0?$.length:0;let he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let ve,X,ne,de;if(Z){const dt=In[Z];ve=dt.vertexShader,X=dt.fragmentShader}else ve=b.vertexShader,X=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),de=c.getFragmentShaderID(b);const oe=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Je=!!b.map,qe=!!b.matcap,Pe=!!Y,D=!!b.aoMap,et=!!b.lightMap,Re=!!b.bumpMap,Be=!!b.normalMap,_e=!!b.displacementMap,tt=!!b.emissiveMap,Le=!!b.metalnessMap,P=!!b.roughnessMap,M=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,ee=b.iridescence>0,Q=b.sheen>0,Te=b.transmission>0,pe=M&&!!b.anisotropyMap,be=O&&!!b.clearcoatMap,st=O&&!!b.clearcoatNormalMap,ce=O&&!!b.clearcoatRoughnessMap,Ee=ee&&!!b.iridescenceMap,Ue=ee&&!!b.iridescenceThicknessMap,ze=Q&&!!b.sheenColorMap,we=Q&&!!b.sheenRoughnessMap,nt=!!b.specularMap,Ke=!!b.specularColorMap,xt=!!b.specularIntensityMap,F=Te&&!!b.transmissionMap,me=Te&&!!b.thicknessMap,J=!!b.gradientMap,te=!!b.alphaMap,Me=b.alphaTest>0,ge=!!b.alphaHash,Ve=!!b.extensions;let bt=pi;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(bt=i.toneMapping);const Ot={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:X,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Vt,alphaToCoverage:!!b.alphaToCoverage,map:Je,matcap:qe,envMap:Pe,envMapMode:Pe&&Y.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:et,bumpMap:Re,normalMap:Be,displacementMap:u&&_e,emissiveMap:tt,normalMapObjectSpace:Be&&b.normalMapType===ru,normalMapTangentSpace:Be&&b.normalMapType===Dh,metalnessMap:Le,roughnessMap:P,anisotropy:M,anisotropyMap:pe,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:st,clearcoatRoughnessMap:ce,dispersion:j,iridescence:ee,iridescenceMap:Ee,iridescenceThicknessMap:Ue,sheen:Q,sheenColorMap:ze,sheenRoughnessMap:we,specularMap:nt,specularColorMap:Ke,specularIntensityMap:xt,transmission:Te,transmissionMap:F,thicknessMap:me,gradientMap:J,opaque:b.transparent===!1&&b.blending===Di&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:Me,alphaHash:ge,combine:b.combine,mapUv:Je&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:et&&v(b.lightMap.channel),bumpMapUv:Re&&v(b.bumpMap.channel),normalMapUv:Be&&v(b.normalMap.channel),displacementMapUv:_e&&v(b.displacementMap.channel),emissiveMapUv:tt&&v(b.emissiveMap.channel),metalnessMapUv:Le&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:pe&&v(b.anisotropyMap.channel),clearcoatMapUv:be&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(b.sheenRoughnessMap.channel),specularMapUv:nt&&v(b.specularMap.channel),specularColorMapUv:Ke&&v(b.specularColorMap.channel),specularIntensityMapUv:xt&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:me&&v(b.thicknessMap.channel),alphaMapUv:te&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Be||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Je||te),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:he,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Je&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:tt&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ht,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=g[b.type];let L;if(S){const B=In[S];L=ls.clone(B.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let B=0,k=h.length;B<k;B++){const N=h[B];if(N.cacheKey===S){L=N,++L.usedTimes;break}}return L===void 0&&(L=new gv(i,S,b,r),h.push(L)),L}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:A}}function yv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,f,g,v,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function o(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||Sv),n.length>1&&n.sort(u||Yl),s.length>1&&s.sort(u||Yl)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function bv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new jl,i.set(n,[a])):s>=r.length?(a=new jl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ne};break;case"SpotLight":t={position:new I,direction:new I,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Ev(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wv=0;function Av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cv(i){const e=new Tv,t=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new He,a=new He;function o(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,w=0,E=0,C=0;l.sort(Av);for(let b=0,S=l.length;b<S;b++){const L=l[b],B=L.color,k=L.intensity,N=L.distance,U=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*k,d+=B.g*k,u+=B.b*k;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],k);C++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=z,f++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(B).multiplyScalar(k),z.distance=N,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[v]=z;const Y=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,Y.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=U,x++}v++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(B).multiplyScalar(k),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(k),z.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==w||A.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=w,A.numLightProbes=C,n.version=wv++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const y=l[p];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Jl(i){const e=new Cv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Rv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Jl(i),e.set(s,[o])):r>=a.length?(o=new Jl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iv(i,e,t){let n=new lc;const s=new le,r=new le,a=new ot,o=new Pf({depthPacking:su}),c=new Lf,l={},h=t.maxTextureSize,d={[ti]:Yt,[Yt]:ti,[Ht]:Ht},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new V(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==$n&&this.type===$n,N=p===$n&&this.type!==$n;for(let U=0,z=E.length;U<z;U++){const Y=E[U],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const Z=W.getFrameExtents();if(s.multiply(Z),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y)),W.map===null||k===!0||N===!0){const se=this.type!==$n?{minFilter:jt,magFilter:jt}:{};W.map!==null&&W.map.dispose(),W.map=new An(s.x,s.y,se),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const $=W.getViewportCount();for(let se=0;se<$;se++){const he=W.getViewport(se);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),B.viewport(a),W.updateMatrices(Y,se),n=W.getFrustum(),x(C,A,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&_(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,L)};function _(E,C){const A=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new An(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,A,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,A,f,v,null)}function y(E,C,A,b){let S=null;const L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)S=L;else if(S=A.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=S.uuid,k=C.uuid;let N=l[B];N===void 0&&(N={},l[B]=N);let U=N[k];U===void 0&&(U=S.clone(),N[k]=U,C.addEventListener("dispose",w)),S=U}if(S.visible=C.visible,S.wireframe=C.wireframe,b===$n?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=i.properties.get(S);B.light=A}return S}function x(E,C,A,b,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const k=e.update(E),N=E.material;if(Array.isArray(N)){const U=k.groups;for(let z=0,Y=U.length;z<Y;z++){const W=U[z],Z=N[W.materialIndex];if(Z&&Z.visible){const $=y(E,Z,b,S);E.onBeforeShadow(i,E,C,A,k,$,W),i.renderBufferDirect(A,null,k,$,E,W),E.onAfterShadow(i,E,C,A,k,$,W)}}}else if(N.visible){const U=y(E,N,b,S);E.onBeforeShadow(i,E,C,A,k,U,null),i.renderBufferDirect(A,null,k,U,E,null),E.onAfterShadow(i,E,C,A,k,U,null)}}const B=E.children;for(let k=0,N=B.length;k<N;k++)x(B[k],C,A,b,S)}function w(E){E.target.removeEventListener("dispose",w);for(const A in l){const b=l[A],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Dv={[to]:no,[io]:ao,[so]:oo,[ss]:ro,[no]:to,[ao]:io,[oo]:so,[ro]:ss};function Nv(i,e){function t(){let F=!1;const me=new ot;let J=null;const te=new ot(0,0,0,0);return{setMask:function(Me){J!==Me&&!F&&(i.colorMask(Me,Me,Me,Me),J=Me)},setLocked:function(Me){F=Me},setClear:function(Me,ge,Ve,bt,Ot){Ot===!0&&(Me*=bt,ge*=bt,Ve*=bt),me.set(Me,ge,Ve,bt),te.equals(me)===!1&&(i.clearColor(Me,ge,Ve,bt),te.copy(me))},reset:function(){F=!1,J=null,te.set(-1,0,0,0)}}}function n(){let F=!1,me=!1,J=null,te=null,Me=null;return{setReversed:function(ge){if(me!==ge){const Ve=e.get("EXT_clip_control");ge?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),me=ge;const bt=Me;Me=null,this.setClear(bt)}},getReversed:function(){return me},setTest:function(ge){ge?oe(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(ge){J!==ge&&!F&&(i.depthMask(ge),J=ge)},setFunc:function(ge){if(me&&(ge=Dv[ge]),te!==ge){switch(ge){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ge}},setLocked:function(ge){F=ge},setClear:function(ge){Me!==ge&&(me&&(ge=1-ge),i.clearDepth(ge),Me=ge)},reset:function(){F=!1,J=null,te=null,Me=null,me=!1}}}function s(){let F=!1,me=null,J=null,te=null,Me=null,ge=null,Ve=null,bt=null,Ot=null;return{setTest:function(dt){F||(dt?oe(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(dt){me!==dt&&!F&&(i.stencilMask(dt),me=dt)},setFunc:function(dt,gn,zn){(J!==dt||te!==gn||Me!==zn)&&(i.stencilFunc(dt,gn,zn),J=dt,te=gn,Me=zn)},setOp:function(dt,gn,zn){(ge!==dt||Ve!==gn||bt!==zn)&&(i.stencilOp(dt,gn,zn),ge=dt,Ve=gn,bt=zn)},setLocked:function(dt){F=dt},setClear:function(dt){Ot!==dt&&(i.clearStencil(dt),Ot=dt)},reset:function(){F=!1,me=null,J=null,te=null,Me=null,ge=null,Ve=null,bt=null,Ot=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,w=null,E=null,C=new Ne(0,0,0),A=0,b=!1,S=null,L=null,B=null,k=null,N=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Y>=2);let Z=null,$={};const se=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ve=new ot().fromArray(se),X=new ot().fromArray(he);function ne(F,me,J,te){const Me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(F,ge),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<J;Ve++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(me+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ge}const de={};de[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ss),Re(!1),Be(Nc),oe(i.CULL_FACE),D(Qn);function oe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function xe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Oe(F,me){return d[F]!==me?(i.bindFramebuffer(F,me),d[F]=me,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ce(F,me){let J=f,te=!1;if(F){J=u.get(me),J===void 0&&(J=[],u.set(me,J));const Me=F.textures;if(J.length!==Me.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ve=Me.length;ge<Ve;ge++)J[ge]=i.COLOR_ATTACHMENT0+ge;J.length=Me.length,te=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,te=!0);te&&i.drawBuffers(J)}function Je(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const qe={[Ci]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};qe[Fd]=i.MIN,qe[Od]=i.MAX;const Pe={[kd]:i.ZERO,[zd]:i.ONE,[Gd]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(F,me,J,te,Me,ge,Ve,bt,Ot,dt){if(F===Qn){v===!0&&(xe(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),F!==Nd){if(F!==m||dt!==b){if((p!==Ci||x!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,x=Ci),dt)switch(F){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,w=null,E=null,C.set(0,0,0),A=0,m=F,b=dt}return}Me=Me||me,ge=ge||J,Ve=Ve||te,(me!==p||Me!==x)&&(i.blendEquationSeparate(qe[me],qe[Me]),p=me,x=Me),(J!==_||te!==y||ge!==w||Ve!==E)&&(i.blendFuncSeparate(Pe[J],Pe[te],Pe[ge],Pe[Ve]),_=J,y=te,w=ge,E=Ve),(bt.equals(C)===!1||Ot!==A)&&(i.blendColor(bt.r,bt.g,bt.b,Ot),C.copy(bt),A=Ot),m=F,b=!1}function et(F,me){F.side===Ht?xe(i.CULL_FACE):oe(i.CULL_FACE);let J=F.side===Yt;me&&(J=!J),Re(J),F.blending===Di&&F.transparent===!1?D(Qn):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const te=F.stencilWrite;o.setTest(te),te&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Be(F){F!==Id?(oe(i.CULL_FACE),F!==L&&(F===Nc?i.cullFace(i.BACK):F===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),L=F}function _e(F){F!==B&&(z&&i.lineWidth(F),B=F)}function tt(F,me,J){F?(oe(i.POLYGON_OFFSET_FILL),(k!==me||N!==J)&&(i.polygonOffset(me,J),k=me,N=J)):xe(i.POLYGON_OFFSET_FILL)}function Le(F){F?oe(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+U-1),Z!==F&&(i.activeTexture(F),Z=F)}function M(F,me,J){J===void 0&&(Z===null?J=i.TEXTURE0+U-1:J=Z);let te=$[J];te===void 0&&(te={type:void 0,texture:void 0},$[J]=te),(te.type!==F||te.texture!==me)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(F,me||de[F]),te.type=F,te.texture=me)}function O(){const F=$[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(F){ve.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ve.copy(F))}function we(F){X.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function nt(F,me){let J=l.get(me);J===void 0&&(J=new WeakMap,l.set(me,J));let te=J.get(F);te===void 0&&(te=i.getUniformBlockIndex(me,F.name),J.set(F,te))}function Ke(F,me){const te=l.get(me).get(F);c.get(me)!==te&&(i.uniformBlockBinding(me,te,F.__bindingPointIndex),c.set(me,te))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,$={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,w=null,E=null,C=new Ne(0,0,0),A=0,b=!1,S=null,L=null,B=null,k=null,N=null,ve.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:xe,bindFramebuffer:Oe,drawBuffers:Ce,useProgram:Je,setBlending:D,setMaterial:et,setFlipSided:Re,setCullFace:Be,setLineWidth:_e,setPolygonOffset:tt,setScissorTest:Le,activeTexture:P,bindTexture:M,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Ee,texImage3D:Ue,updateUBOMapping:nt,uniformBlockBinding:Ke,texStorage2D:st,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:ze,viewport:we,reset:xt}}function Bv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return f?new OffscreenCanvas(P,M):Js("canvas")}function v(P,M,O){let j=1;const ee=Le(P);if((ee.width>O||ee.height>O)&&(j=O/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(j*ee.width),Te=Math.floor(j*ee.height);d===void 0&&(d=g(Q,Te));const pe=M?g(Q,Te):d;return pe.width=Q,pe.height=Te,pe.getContext("2d").drawImage(P,0,0,Q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Q+"x"+Te+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,M,O,j,ee=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=M;if(M===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RG8UI),O===i.UNSIGNED_SHORT&&(Q=i.RG16UI),O===i.UNSIGNED_INT&&(Q=i.RG32UI),O===i.BYTE&&(Q=i.RG8I),O===i.SHORT&&(Q=i.RG16I),O===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),O===i.UNSIGNED_INT&&(Q=i.RGB32UI),O===i.BYTE&&(Q=i.RGB8I),O===i.SHORT&&(Q=i.RGB16I),O===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),O===i.UNSIGNED_INT&&(Q=i.RGBA32UI),O===i.BYTE&&(Q=i.RGBA8I),O===i.SHORT&&(Q=i.RGBA16I),O===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){const Te=ee?Vr:Qe.getTransfer(j);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=Te===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,M){let O;return P?M===null||M===Ni||M===qs?O=i.DEPTH24_STENCIL8:M===Qt?O=i.DEPTH32F_STENCIL8:M===Xs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===qs?O=i.DEPTH_COMPONENT24:M===Qt?O=i.DEPTH_COMPONENT32F:M===Xs&&(O=i.DEPTH_COMPONENT16),O}function w(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Nt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function E(P){const M=P.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&h.delete(M)}function C(P){const M=P.target;M.removeEventListener("dispose",C),S(M)}function A(P){const M=n.get(P);if(M.__webglInit===void 0)return;const O=P.source,j=u.get(O);if(j){const ee=j[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(P),Object.keys(j).length===0&&u.delete(O)}n.remove(P)}function b(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const O=P.source,j=u.get(O);delete j[M.__cacheKey],a.memory.textures--}function S(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ee=0;ee<M.__webglFramebuffer[j].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[j][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=P.textures;for(let j=0,ee=O.length;j<ee;j++){const Q=n.get(O[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(P)}let L=0;function B(){L=0}function k(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function N(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function U(P,M){const O=n.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){const j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,P,M);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function z(P,M){const O=n.get(P);if(P.version>0&&O.__version!==P.version){X(O,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function Y(P,M){const O=n.get(P);if(P.version>0&&O.__version!==P.version){X(O,P,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function W(P,M){const O=n.get(P);if(P.version>0&&O.__version!==P.version){ne(O,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const Z={[Un]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},$={[jt]:i.NEAREST,[Sh]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},se={[au]:i.NEVER,[uu]:i.ALWAYS,[ou]:i.LESS,[Nh]:i.LEQUAL,[cu]:i.EQUAL,[du]:i.GEQUAL,[lu]:i.GREATER,[hu]:i.NOTEQUAL};function he(P,M){if(M.type===Qt&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Nt||M.magFilter===Ir||M.magFilter===Ps||M.magFilter===Nn||M.minFilter===Nt||M.minFilter===Ir||M.minFilter===Ps||M.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Z[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jt||M.minFilter!==Ps&&M.minFilter!==Nn||M.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ve(P,M){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",E));const j=M.source;let ee=u.get(j);ee===void 0&&(ee={},u.set(j,ee));const Q=N(M);if(Q!==P.__cacheKey){ee[Q]===void 0&&(ee[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[Q].usedTimes++;const Te=ee[P.__cacheKey];Te!==void 0&&(ee[P.__cacheKey].usedTimes--,Te.usedTimes===0&&b(M)),P.__cacheKey=Q,P.__webglTexture=ee[Q].texture}return O}function X(P,M,O){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);const ee=ve(P,M),Q=M.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+O);const Te=n.get(Q);if(Q.version!==Te.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);const pe=Qe.getPrimaries(Qe.workingColorSpace),be=M.colorSpace===ui?null:Qe.getPrimaries(M.colorSpace),st=M.colorSpace===ui||pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ce=v(M.image,!1,s.maxTextureSize);ce=tt(M,ce);const Ee=r.convert(M.format,M.colorSpace),Ue=r.convert(M.type);let ze=y(M.internalFormat,Ee,Ue,M.colorSpace,M.isVideoTexture);he(j,M);let we;const nt=M.mipmaps,Ke=M.isVideoTexture!==!0,xt=Te.__version===void 0||ee===!0,F=Q.dataReady,me=w(M,ce);if(M.isDepthTexture)ze=x(M.format===$s,M.type),xt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ze,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,ze,ce.width,ce.height,0,Ee,Ue,null));else if(M.isDataTexture)if(nt.length>0){Ke&&xt&&t.texStorage2D(i.TEXTURE_2D,me,ze,nt[0].width,nt[0].height);for(let J=0,te=nt.length;J<te;J++)we=nt[J],Ke?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ee,Ue,we.data):t.texImage2D(i.TEXTURE_2D,J,ze,we.width,we.height,0,Ee,Ue,we.data);M.generateMipmaps=!1}else Ke?(xt&&t.texStorage2D(i.TEXTURE_2D,me,ze,ce.width,ce.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Ee,Ue,ce.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ce.width,ce.height,0,Ee,Ue,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,nt[0].width,nt[0].height,ce.depth);for(let J=0,te=nt.length;J<te;J++)if(we=nt[J],M.format!==mn)if(Ee!==null)if(Ke){if(F)if(M.layerUpdates.size>0){const Me=Cl(we.width,we.height,M.format,M.type);for(const ge of M.layerUpdates){const Ve=we.data.subarray(ge*Me/we.data.BYTES_PER_ELEMENT,(ge+1)*Me/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ge,we.width,we.height,1,Ee,Ve)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ce.depth,Ee,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,ze,we.width,we.height,ce.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ce.depth,Ee,Ue,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,ze,we.width,we.height,ce.depth,0,Ee,Ue,we.data)}else{Ke&&xt&&t.texStorage2D(i.TEXTURE_2D,me,ze,nt[0].width,nt[0].height);for(let J=0,te=nt.length;J<te;J++)we=nt[J],M.format!==mn?Ee!==null?Ke?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(i.TEXTURE_2D,J,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ee,Ue,we.data):t.texImage2D(i.TEXTURE_2D,J,ze,we.width,we.height,0,Ee,Ue,we.data)}else if(M.isDataArrayTexture)if(Ke){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,ce.width,ce.height,ce.depth),F)if(M.layerUpdates.size>0){const J=Cl(ce.width,ce.height,M.format,M.type);for(const te of M.layerUpdates){const Me=ce.data.subarray(te*J/ce.data.BYTES_PER_ELEMENT,(te+1)*J/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,Ee,Ue,Me)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,Ue,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ce.width,ce.height,ce.depth,0,Ee,Ue,ce.data);else if(M.isData3DTexture)Ke?(xt&&t.texStorage3D(i.TEXTURE_3D,me,ze,ce.width,ce.height,ce.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,Ue,ce.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ce.width,ce.height,ce.depth,0,Ee,Ue,ce.data);else if(M.isFramebufferTexture){if(xt)if(Ke)t.texStorage2D(i.TEXTURE_2D,me,ze,ce.width,ce.height);else{let J=ce.width,te=ce.height;for(let Me=0;Me<me;Me++)t.texImage2D(i.TEXTURE_2D,Me,ze,J,te,0,Ee,Ue,null),J>>=1,te>>=1}}else if(nt.length>0){if(Ke&&xt){const J=Le(nt[0]);t.texStorage2D(i.TEXTURE_2D,me,ze,J.width,J.height)}for(let J=0,te=nt.length;J<te;J++)we=nt[J],Ke?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ee,Ue,we):t.texImage2D(i.TEXTURE_2D,J,ze,Ee,Ue,we);M.generateMipmaps=!1}else if(Ke){if(xt){const J=Le(ce);t.texStorage2D(i.TEXTURE_2D,me,ze,J.width,J.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ue,ce)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ee,Ue,ce);m(M)&&p(j),Te.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ne(P,M,O){if(M.image.length!==6)return;const j=ve(P,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);const Q=n.get(ee);if(ee.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const Te=Qe.getPrimaries(Qe.workingColorSpace),pe=M.colorSpace===ui?null:Qe.getPrimaries(M.colorSpace),be=M.colorSpace===ui||Te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const st=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let te=0;te<6;te++)!st&&!ce?Ee[te]=v(M.image[te],!0,s.maxCubemapSize):Ee[te]=ce?M.image[te].image:M.image[te],Ee[te]=tt(M,Ee[te]);const Ue=Ee[0],ze=r.convert(M.format,M.colorSpace),we=r.convert(M.type),nt=y(M.internalFormat,ze,we,M.colorSpace),Ke=M.isVideoTexture!==!0,xt=Q.__version===void 0||j===!0,F=ee.dataReady;let me=w(M,Ue);he(i.TEXTURE_CUBE_MAP,M);let J;if(st){Ke&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,nt,Ue.width,Ue.height);for(let te=0;te<6;te++){J=Ee[te].mipmaps;for(let Me=0;Me<J.length;Me++){const ge=J[Me];M.format!==mn?ze!==null?Ke?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,ge.width,ge.height,ze,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,nt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,ge.width,ge.height,ze,we,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,nt,ge.width,ge.height,0,ze,we,ge.data)}}}else{if(J=M.mipmaps,Ke&&xt){J.length>0&&me++;const te=Le(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,nt,te.width,te.height)}for(let te=0;te<6;te++)if(ce){Ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee[te].width,Ee[te].height,ze,we,Ee[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,nt,Ee[te].width,Ee[te].height,0,ze,we,Ee[te].data);for(let Me=0;Me<J.length;Me++){const Ve=J[Me].image[te].image;Ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Ve.width,Ve.height,ze,we,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,nt,Ve.width,Ve.height,0,ze,we,Ve.data)}}else{Ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ze,we,Ee[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,nt,ze,we,Ee[te]);for(let Me=0;Me<J.length;Me++){const ge=J[Me];Ke?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,ze,we,ge.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,nt,ze,we,ge.image[te])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ee.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function de(P,M,O,j,ee,Q){const Te=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),be=y(O.internalFormat,Te,pe,O.colorSpace),st=n.get(M),ce=n.get(O);if(ce.__renderTarget=M,!st.__hasExternalTextures){const Ee=Math.max(1,M.width>>Q),Ue=Math.max(1,M.height>>Q);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Q,be,Ee,Ue,M.depth,0,Te,pe,null):t.texImage2D(ee,Q,be,Ee,Ue,0,Te,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,ce.__webglTexture,0,Re(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(P,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const j=M.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Q=x(M.stencilBuffer,ee),Te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Re(M);Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{const j=M.textures;for(let ee=0;ee<j.length;ee++){const Q=j[ee],Te=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),be=y(Q.internalFormat,Te,pe,Q.colorSpace),st=Re(M);O&&Be(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,be,M.width,M.height):Be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);const ee=j.__webglTexture,Q=Re(M);if(M.depthTexture.format===Ks)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===$s)Be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Oe(P){const M=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=j}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");xe(M.__webglFramebuffer,P)}else if(O){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[j],P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,P,!1);else{const j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,M,O){const j=n.get(P);M!==void 0&&de(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Oe(P)}function Je(P){const M=P.texture,O=n.get(P),j=n.get(M);P.addEventListener("dispose",C);const ee=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),Q){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let be=0;be<M.mipmaps.length;be++)O.__webglFramebuffer[pe][be]=i.createFramebuffer()}else O.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)O.__webglFramebuffer[pe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Te)for(let pe=0,be=ee.length;pe<be;pe++){const st=n.get(ee[pe]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Be(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){const be=ee[pe];O.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[pe]);const st=r.convert(be.format,be.colorSpace),ce=r.convert(be.type),Ee=y(be.internalFormat,st,ce,be.colorSpace,P.isXRRenderTarget===!0),Ue=Re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),he(i.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)de(O.__webglFramebuffer[pe][be],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else de(O.__webglFramebuffer[pe],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,be=ee.length;pe<be;pe++){const st=ee[pe],ce=n.get(st);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),he(i.TEXTURE_2D,st),de(O.__webglFramebuffer,P,st,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(st)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),he(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)de(O.__webglFramebuffer[be],P,M,i.COLOR_ATTACHMENT0,pe,be);else de(O.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,pe,0);m(M)&&p(pe),t.unbindTexture()}P.depthBuffer&&Oe(P)}function qe(P){const M=P.textures;for(let O=0,j=M.length;O<j;O++){const ee=M[O];if(m(ee)){const Q=_(P),Te=n.get(ee).__webglTexture;t.bindTexture(Q,Te),p(Q),t.unbindTexture()}}}const Pe=[],D=[];function et(P){if(P.samples>0){if(Be(P)===!1){const M=P.textures,O=P.width,j=P.height;let ee=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),pe=M.length>1;if(pe)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<M.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);const st=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,ee,i.NEAREST),c===!0&&(Pe.length=0,D.length=0,Pe.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pe.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);const st=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Re(P){return Math.min(s.maxSamples,P.samples)}function Be(P){const M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _e(P){const M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function tt(P,M){const O=P.colorSpace,j=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Vt&&O!==ui&&(Qe.getTransfer(O)===pt?(j!==mn||ee!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Ce,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Be}function Uv(i,e){function t(n,s=ui){let r;const a=Qe.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Ah)return i.RGB;if(n===mn)return i.RGBA;if(n===Ch)return i.LUMINANCE;if(n===Rh)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Dr||n===Nr||n===Br||n===Ur)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===xo||n===_o||n===Mo||n===yo||n===So||n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Lo||n===Io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Do||n===No||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Pt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends ms{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const v=new kv,m=t.getContextAttributes();let p=null,_=null;const y=[],x=[],w=new le;let E=null;const C=new Kt;C.viewport=new ot;const A=new Kt;A.viewport=new ot;const b=[C,A],S=new Jf;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=y[X];return ne===void 0&&(ne=new wa,y[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=y[X];return ne===void 0&&(ne=new wa,y[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=y[X];return ne===void 0&&(ne=new wa,y[X]=ne),ne.getHandSpace()};function k(X){const ne=x.indexOf(X.inputSource);if(ne===-1)return;const de=y[ne];de!==void 0&&(de.update(X.inputSource,X.frame,l||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let X=0;X<y.length;X++){const ne=x[X];ne!==null&&(x[X]=null,y[X].disconnect(ne))}L=null,B=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,s=null,_=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,oe=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?$s:Ks,oe=m.stencil?qs:Ni);const Oe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new An(u.textureWidth,u.textureHeight,{format:mn,type:ni,depthTexture:new $h(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new An(f.framebufferWidth,f.framebufferHeight,{format:mn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(X){for(let ne=0;ne<X.removed.length;ne++){const de=X.removed[ne],oe=x.indexOf(de);oe>=0&&(x[oe]=null,y[oe].disconnect(de))}for(let ne=0;ne<X.added.length;ne++){const de=X.added[ne];let oe=x.indexOf(de);if(oe===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=x.length){x.push(de),oe=Oe;break}else if(x[Oe]===null){x[Oe]=de,oe=Oe;break}if(oe===-1)break}const xe=y[oe];xe&&xe.connect(de)}}const z=new I,Y=new I;function W(X,ne,de){z.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(de.matrixWorld);const oe=z.distanceTo(Y),xe=ne.projectionMatrix.elements,Oe=de.projectionMatrix.elements,Ce=xe[14]/(xe[10]-1),Je=xe[14]/(xe[10]+1),qe=(xe[9]+1)/xe[5],Pe=(xe[9]-1)/xe[5],D=(xe[8]-1)/xe[0],et=(Oe[8]+1)/Oe[0],Re=Ce*D,Be=Ce*et,_e=oe/(-D+et),tt=_e*-D;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(tt),X.translateZ(_e),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xe[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Le=Ce+_e,P=Je+_e,M=Re-tt,O=Be+(oe-tt),j=qe*Je/P*Le,ee=Pe*Je/P*Le;X.projectionMatrix.makePerspective(M,O,j,ee,Le,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Z(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,de=X.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(de=v.depthFar)),S.near=A.near=C.near=ne,S.far=A.far=C.far=de,(L!==S.near||B!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,B=S.far),C.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,S.layers.mask=C.layers.mask|A.layers.mask;const oe=X.parent,xe=S.cameras;Z(S,oe);for(let Oe=0;Oe<xe.length;Oe++)Z(xe[Oe],oe);xe.length===2?W(S,C,A):S.projectionMatrix.copy(C.projectionMatrix),$(X,S,oe)};function $(X,ne,de){de===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let se=null;function he(X,ne){if(h=ne.getViewerPose(l||a),g=ne,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let oe=!1;de.length!==S.cameras.length&&(S.cameras.length=0,oe=!0);for(let Ce=0;Ce<de.length;Ce++){const Je=de[Ce];let qe=null;if(f!==null)qe=f.getViewport(Je);else{const D=d.getViewSubImage(u,Je);qe=D.viewport,Ce===0&&(e.setRenderTargetTextures(_,D.colorTexture,D.depthStencilTexture),e.setRenderTarget(_))}let Pe=b[Ce];Pe===void 0&&(Pe=new Kt,Pe.layers.enable(Ce),Pe.viewport=new ot,b[Ce]=Pe),Pe.matrix.fromArray(Je.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Je.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(qe.x,qe.y,qe.width,qe.height),Ce===0&&(S.matrix.copy(Pe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),oe===!0&&S.cameras.push(Pe)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Ce=d.getDepthInformation(de[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,s.renderState)}}for(let de=0;de<y.length;de++){const oe=x[de],xe=y[de];oe!==null&&xe!==void 0&&xe.update(oe,ne,l||a)}se&&se(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const ve=new sd;ve.setAnimationLoop(he),this.setAnimationLoop=function(X){se=X},this.dispose=function(){}}}const Si=new Cn,Gv=new He;function Hv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(Si)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(_,w);const E=e.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function h(_){const y=d();_.__bindingPointIndex=y;const x=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const y=s[_.id],x=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,C=x.length;E<C;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,S=A.length;b<S;b++){const L=A[b];if(f(L,E,b,w)===!0){const B=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let U=0;U<k.length;U++){const z=k[U],Y=v(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,B+N,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,x,w){const E=_.value,C=y+"_"+x;if(w[C]===void 0)return typeof E=="number"||typeof E=="boolean"?w[C]=E:w[C]=E.clone(),!0;{const A=w[C];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return w[C]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){const y=_.uniforms;let x=0;const w=16;for(let C=0,A=y.length;C<A;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,L=b.length;S<L;S++){const B=b[S],k=Array.isArray(B.value)?B.value:[B.value];for(let N=0,U=k.length;N<U;N++){const z=k[N],Y=v(z),W=x%w,Z=W%Y.boundary,$=W+Z;x+=Z,$!==0&&w-$<Y.storage&&(x+=w-$),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Y.storage}}}const E=x%w;return E>0&&(x+=w-E),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Wv{constructor(e={}){const{canvas:t=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=St;let E=0,C=0,A=null,b=-1,S=null;const L=new ot,B=new ot;let k=null;const N=new Ne(0);let U=0,z=t.width,Y=t.height,W=1,Z=null,$=null;const se=new ot(0,0,z,Y),he=new ot(0,0,z,Y);let ve=!1;const X=new lc;let ne=!1,de=!1;const oe=new He,xe=new He,Oe=new I,Ce=new ot,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Pe(){return A===null?W:1}let D=n;function et(T,G){return t.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ge,!1),D===null){const G="webgl2";if(D=et(G,T),D===null)throw et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Re,Be,_e,tt,Le,P,M,O,j,ee,Q,Te,pe,be,st,ce,Ee,Ue,ze,we,nt,Ke,xt,F;function me(){Re=new eg(D),Re.init(),Ke=new Uv(D,Re),Be=new K0(D,Re,e,Ke),_e=new Nv(D,Re),Be.reverseDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),tt=new ig(D),Le=new yv,P=new Bv(D,Re,_e,Le,Be,Ke,tt),M=new Y0(x),O=new Q0(x),j=new lp(D),xt=new X0(D,j),ee=new tg(D,j,tt,xt),Q=new rg(D,ee,j,tt),ze=new sg(D,Be,P),ce=new $0(Le),Te=new Mv(x,M,O,Re,Be,xt,ce),pe=new Hv(x,Le),be=new bv,st=new Rv(Re),Ue=new W0(x,M,O,_e,Q,f,c),Ee=new Iv(x,Q,Be),F=new Vv(D,tt,Be,_e),we=new q0(D,Re,tt),nt=new ng(D,Re,tt),tt.programs=Te.programs,x.capabilities=Be,x.extensions=Re,x.properties=Le,x.renderLists=be,x.shadowMap=Ee,x.state=_e,x.info=tt}me();const J=new zv(x,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(z,Y,!1))},this.getSize=function(T){return T.set(z,Y)},this.setSize=function(T,G,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,Y=G,t.width=Math.floor(T*W),t.height=Math.floor(G*W),q===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(z*W,Y*W).floor()},this.setDrawingBufferSize=function(T,G,q){z=T,Y=G,W=q,t.width=Math.floor(T*q),t.height=Math.floor(G*q),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(se)},this.setViewport=function(T,G,q,K){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,G,q,K),_e.viewport(L.copy(se).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,G,q,K){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,G,q,K),_e.scissor(B.copy(he).multiplyScalar(W).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){_e.setScissorTest(ve=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,q=!0){let K=0;if(T){let H=!1;if(A!==null){const ae=A.texture.format;H=ae===nc||ae===tc||ae===ec}if(H){const ae=A.texture.type,fe=ae===ni||ae===Ni||ae===Xs||ae===qs||ae===Jo||ae===Zo,Se=Ue.getClearColor(),Ae=Ue.getClearAlpha(),Ge=Se.r,ke=Se.g,Ie=Se.b;fe?(g[0]=Ge,g[1]=ke,g[2]=Ie,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ge,v[1]=ke,v[2]=Ie,v[3]=Ae,D.clearBufferiv(D.COLOR,0,v))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),q&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue.dispose(),be.dispose(),st.dispose(),Le.dispose(),M.dispose(),O.dispose(),Q.dispose(),xt.dispose(),F.dispose(),Te.dispose(),J.dispose(),J.removeEventListener("sessionstart",wc),J.removeEventListener("sessionend",Ac),mi.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=tt.autoReset,G=Ee.enabled,q=Ee.autoUpdate,K=Ee.needsUpdate,H=Ee.type;me(),tt.autoReset=T,Ee.enabled=G,Ee.autoUpdate=q,Ee.needsUpdate=K,Ee.type=H}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){const G=T.target;G.removeEventListener("dispose",Ve),bt(G)}function bt(T){Ot(T),Le.remove(T)}function Ot(T){const G=Le.get(T).programs;G!==void 0&&(G.forEach(function(q){Te.releaseProgram(q)}),T.isShaderMaterial&&Te.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,q,K,H,ae){G===null&&(G=Je);const fe=H.isMesh&&H.matrixWorld.determinant()<0,Se=md(T,G,q,K,H);_e.setMaterial(K,fe);let Ae=q.index,Ge=1;if(K.wireframe===!0){if(Ae=ee.getWireframeAttribute(q),Ae===void 0)return;Ge=2}const ke=q.drawRange,Ie=q.attributes.position;let rt=ke.start*Ge,ct=(ke.start+ke.count)*Ge;ae!==null&&(rt=Math.max(rt,ae.start*Ge),ct=Math.min(ct,(ae.start+ae.count)*Ge)),Ae!==null?(rt=Math.max(rt,0),ct=Math.min(ct,Ae.count)):Ie!=null&&(rt=Math.max(rt,0),ct=Math.min(ct,Ie.count));const Et=ct-rt;if(Et<0||Et===1/0)return;xt.setup(H,K,Se,q,Ae);let Tt,at=we;if(Ae!==null&&(Tt=j.get(Ae),at=nt,at.setIndex(Tt)),H.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*Pe()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(H.isLine){let De=K.linewidth;De===void 0&&(De=1),_e.setLineWidth(De*Pe()),H.isLineSegments?at.setMode(D.LINES):H.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else H.isPoints?at.setMode(D.POINTS):H.isSprite&&at.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))at.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const De=H._multiDrawStarts,Bt=H._multiDrawCounts,lt=H._multiDrawCount,vn=Ae?j.get(Ae).bytesPerElement:1,Ui=Le.get(K).currentProgram.getUniforms();for(let en=0;en<lt;en++)Ui.setValue(D,"_gl_DrawID",en),at.render(De[en]/vn,Bt[en])}else if(H.isInstancedMesh)at.renderInstances(rt,Et,H.count);else if(q.isInstancedBufferGeometry){const De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Bt=Math.min(q.instanceCount,De);at.renderInstances(rt,Et,Bt)}else at.render(rt,Et)};function dt(T,G,q){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,tr(T,G,q),T.side=ti,T.needsUpdate=!0,tr(T,G,q),T.side=Ht):tr(T,G,q)}this.compile=function(T,G,q=null){q===null&&(q=T),p=st.get(q),p.init(G),y.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const K=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ae=H.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const Se=ae[fe];dt(Se,q,H),K.add(Se)}else dt(ae,q,H),K.add(ae)}),p=y.pop(),K},this.compileAsync=function(T,G,q=null){const K=this.compile(T,G,q);return new Promise(H=>{function ae(){if(K.forEach(function(fe){Le.get(fe).currentProgram.isReady()&&K.delete(fe)}),K.size===0){H(T);return}setTimeout(ae,10)}Re.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let gn=null;function zn(T){gn&&gn(T)}function wc(){mi.stop()}function Ac(){mi.start()}const mi=new sd;mi.setAnimationLoop(zn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(T){gn=T,J.setAnimationLoop(T),T===null?mi.stop():mi.start()},J.addEventListener("sessionstart",wc),J.addEventListener("sessionend",Ac),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,G,A),p=st.get(T,y.length),p.init(G),y.push(p),xe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(xe),de=this.localClippingEnabled,ne=ce.init(this.clippingPlanes,de),m=be.get(T,_.length),m.init(),_.push(m),J.enabled===!0&&J.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&sa(ae,G,-1/0,x.sortObjects)}sa(T,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,$),qe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,qe&&Ue.addToRenderList(m,T),this.info.render.frame++,ne===!0&&ce.beginShadows();const q=p.state.shadowsArray;Ee.render(q,T,G),ne===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){const ae=G.cameras;if(H.length>0)for(let fe=0,Se=ae.length;fe<Se;fe++){const Ae=ae[fe];Rc(K,H,T,Ae)}qe&&Ue.render(T);for(let fe=0,Se=ae.length;fe<Se;fe++){const Ae=ae[fe];Cc(m,T,Ae,Ae.viewport)}}else H.length>0&&Rc(K,H,T,G),qe&&Ue.render(T),Cc(m,T,G);A!==null&&C===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,G),xt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ne===!0&&ce.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function sa(T,G,q,K){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){K&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);const fe=Q.update(T),Se=T.material;Se.visible&&m.push(T,fe,Se,q,Ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){const fe=Q.update(T),Se=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ce.copy(fe.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Se)){const Ae=fe.groups;for(let Ge=0,ke=Ae.length;Ge<ke;Ge++){const Ie=Ae[Ge],rt=Se[Ie.materialIndex];rt&&rt.visible&&m.push(T,fe,rt,q,Ce.z,Ie)}}else Se.visible&&m.push(T,fe,Se,q,Ce.z,null)}}const ae=T.children;for(let fe=0,Se=ae.length;fe<Se;fe++)sa(ae[fe],G,q,K)}function Cc(T,G,q,K){const H=T.opaque,ae=T.transmissive,fe=T.transparent;p.setupLightsView(q),ne===!0&&ce.setGlobalState(x.clippingPlanes,q),K&&_e.viewport(L.copy(K)),H.length>0&&er(H,G,q),ae.length>0&&er(ae,G,q),fe.length>0&&er(fe,G,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Rc(T,G,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new An(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?sn:ni,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ae=p.state.transmissionRenderTarget[K.id],fe=K.viewport||L;ae.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);const Se=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(N),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),qe&&Ue.render(q);const Ae=x.toneMapping;x.toneMapping=pi;const Ge=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ne===!0&&ce.setGlobalState(x.clippingPlanes,K),er(T,q,K),P.updateMultisampleRenderTarget(ae),P.updateRenderTargetMipmap(ae),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ie=0,rt=G.length;Ie<rt;Ie++){const ct=G[Ie],Et=ct.object,Tt=ct.geometry,at=ct.material,De=ct.group;if(at.side===Ht&&Et.layers.test(K.layers)){const Bt=at.side;at.side=Yt,at.needsUpdate=!0,Pc(Et,q,K,Tt,at,De),at.side=Bt,at.needsUpdate=!0,ke=!0}}ke===!0&&(P.updateMultisampleRenderTarget(ae),P.updateRenderTargetMipmap(ae))}x.setRenderTarget(Se),x.setClearColor(N,U),Ge!==void 0&&(K.viewport=Ge),x.toneMapping=Ae}function er(T,G,q){const K=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ae=T.length;H<ae;H++){const fe=T[H],Se=fe.object,Ae=fe.geometry,Ge=fe.group;let ke=fe.material;ke.allowOverride===!0&&K!==null&&(ke=K),Se.layers.test(q.layers)&&Pc(Se,G,q,Ae,ke,Ge)}}function Pc(T,G,q,K,H,ae){T.onBeforeRender(x,G,q,K,H,ae),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(x,G,q,K,T,ae),H.transparent===!0&&H.side===Ht&&H.forceSinglePass===!1?(H.side=Yt,H.needsUpdate=!0,x.renderBufferDirect(q,G,K,H,T,ae),H.side=ti,H.needsUpdate=!0,x.renderBufferDirect(q,G,K,H,T,ae),H.side=Ht):x.renderBufferDirect(q,G,K,H,T,ae),T.onAfterRender(x,G,q,K,H,ae)}function tr(T,G,q){G.isScene!==!0&&(G=Je);const K=Le.get(T),H=p.state.lights,ae=p.state.shadowsArray,fe=H.state.version,Se=Te.getParameters(T,H.state,ae,G,q),Ae=Te.getProgramCacheKey(Se);let Ge=K.programs;K.environment=T.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(T.isMeshStandardMaterial?O:M).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",Ve),Ge=new Map,K.programs=Ge);let ke=Ge.get(Ae);if(ke!==void 0){if(K.currentProgram===ke&&K.lightsStateVersion===fe)return Ic(T,Se),ke}else Se.uniforms=Te.getUniforms(T),T.onBeforeCompile(Se,x),ke=Te.acquireProgram(Se,Ae),Ge.set(Ae,ke),K.uniforms=Se.uniforms;const Ie=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),Ic(T,Se),K.needsLights=vd(T),K.lightsStateVersion=fe,K.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.directionalShadowMap.value=H.state.directionalShadowMap,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotShadowMap.value=H.state.spotShadowMap,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMap.value=H.state.pointShadowMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=ke,K.uniformsList=null,ke}function Lc(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=kr.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Ic(T,G){const q=Le.get(T);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function md(T,G,q,K,H){G.isScene!==!0&&(G=Je),P.resetTextureUnits();const ae=G.fog,fe=K.isMeshStandardMaterial?G.environment:null,Se=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vt,Ae=(K.isMeshStandardMaterial?O:M).get(K.envMap||fe),Ge=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ke=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ie=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,ct=!!q.morphAttributes.color;let Et=pi;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Et=x.toneMapping);const Tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,at=Tt!==void 0?Tt.length:0,De=Le.get(K),Bt=p.state.lights;if(ne===!0&&(de===!0||T!==S)){const Wt=T===S&&K.id===b;ce.setState(K,T,Wt)}let lt=!1;K.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Bt.state.version||De.outputColorSpace!==Se||H.isBatchedMesh&&De.batching===!1||!H.isBatchedMesh&&De.batching===!0||H.isBatchedMesh&&De.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&De.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&De.instancing===!1||!H.isInstancedMesh&&De.instancing===!0||H.isSkinnedMesh&&De.skinning===!1||!H.isSkinnedMesh&&De.skinning===!0||H.isInstancedMesh&&De.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&De.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&De.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&De.instancingMorph===!1&&H.morphTexture!==null||De.envMap!==Ae||K.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ce.numPlanes||De.numIntersection!==ce.numIntersection)||De.vertexAlphas!==Ge||De.vertexTangents!==ke||De.morphTargets!==Ie||De.morphNormals!==rt||De.morphColors!==ct||De.toneMapping!==Et||De.morphTargetsCount!==at)&&(lt=!0):(lt=!0,De.__version=K.version);let vn=De.currentProgram;lt===!0&&(vn=tr(K,G,H));let Ui=!1,en=!1,Ms=!1;const yt=vn.getUniforms(),an=De.uniforms;if(_e.useProgram(vn.program)&&(Ui=!0,en=!0,Ms=!0),K.id!==b&&(b=K.id,en=!0),Ui||S!==T){_e.buffers.depth.getReversed()?(oe.copy(T.projectionMatrix),Lu(oe),Iu(oe),yt.setValue(D,"projectionMatrix",oe)):yt.setValue(D,"projectionMatrix",T.projectionMatrix),yt.setValue(D,"viewMatrix",T.matrixWorldInverse);const Jt=yt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,Oe.setFromMatrixPosition(T.matrixWorld)),Be.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,en=!0,Ms=!0)}if(H.isSkinnedMesh){yt.setOptional(D,H,"bindMatrix"),yt.setOptional(D,H,"bindMatrixInverse");const Wt=H.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),yt.setValue(D,"boneTexture",Wt.boneTexture,P))}H.isBatchedMesh&&(yt.setOptional(D,H,"batchingTexture"),yt.setValue(D,"batchingTexture",H._matricesTexture,P),yt.setOptional(D,H,"batchingIdTexture"),yt.setValue(D,"batchingIdTexture",H._indirectTexture,P),yt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(D,"batchingColorTexture",H._colorsTexture,P));const on=q.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ze.update(H,q,vn),(en||De.receiveShadow!==H.receiveShadow)&&(De.receiveShadow=H.receiveShadow,yt.setValue(D,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(an.envMap.value=Ae,an.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),en&&(yt.setValue(D,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&gd(an,Ms),ae&&K.fog===!0&&pe.refreshFogUniforms(an,ae),pe.refreshMaterialUniforms(an,K,W,Y,p.state.transmissionRenderTarget[T.id]),kr.upload(D,Lc(De),an,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(kr.upload(D,Lc(De),an,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(D,"center",H.center),yt.setValue(D,"modelViewMatrix",H.modelViewMatrix),yt.setValue(D,"normalMatrix",H.normalMatrix),yt.setValue(D,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Wt=K.uniformsGroups;for(let Jt=0,ra=Wt.length;Jt<ra;Jt++){const gi=Wt[Jt];F.update(gi,vn),F.bind(gi,vn)}}return vn}function gd(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function vd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,G,q){const K=Le.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Le.get(T.texture).__webglTexture=G,Le.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const q=Le.get(T);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const xd=D.createFramebuffer();this.setRenderTarget=function(T,G=0,q=0){A=T,E=G,C=q;let K=!0,H=null,ae=!1,fe=!1;if(T){const Ae=Le.get(T);if(Ae.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ae.__hasExternalTextures)P.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ie=T.depthTexture;if(Ae.__boundDepthTexture!==Ie){if(Ie!==null&&Le.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(fe=!0);const ke=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[G])?H=ke[G][q]:H=ke[G],ae=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?H=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[q]:H=ke,L.copy(T.viewport),B.copy(T.scissor),k=T.scissorTest}else L.copy(se).multiplyScalar(W).floor(),B.copy(he).multiplyScalar(W).floor(),k=ve;if(q!==0&&(H=xd),_e.bindFramebuffer(D.FRAMEBUFFER,H)&&K&&_e.drawBuffers(T,H),_e.viewport(L),_e.scissor(B),_e.setScissorTest(k),ae){const Ae=Le.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,q)}else if(fe){const Ae=Le.get(T.texture),Ge=G;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,q,Ge)}else if(T!==null&&q!==0){const Ae=Le.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(T,G,q,K,H,ae,fe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){_e.bindFramebuffer(D.FRAMEBUFFER,Se);try{const Ae=T.texture,Ge=Ae.format,ke=Ae.type;if(!Be.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-K&&q>=0&&q<=T.height-H&&D.readPixels(G,q,K,H,Ke.convert(Ge),Ke.convert(ke),ae)}finally{const Ae=A!==null?Le.get(A).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,G,q,K,H,ae,fe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se)if(G>=0&&G<=T.width-K&&q>=0&&q<=T.height-H){_e.bindFramebuffer(D.FRAMEBUFFER,Se);const Ae=T.texture,Ge=Ae.format,ke=Ae.type;if(!Be.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),D.readPixels(G,q,K,H,Ke.convert(Ge),Ke.convert(ke),0);const rt=A!==null?Le.get(A).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,rt);const ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Pu(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Ie),D.deleteSync(ct),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,q=0){const K=Math.pow(2,-q),H=Math.floor(T.image.width*K),ae=Math.floor(T.image.height*K),fe=G!==null?G.x:0,Se=G!==null?G.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,fe,Se,H,ae),_e.unbindTexture()};const _d=D.createFramebuffer(),Md=D.createFramebuffer();this.copyTextureToTexture=function(T,G,q=null,K=null,H=0,ae=null){ae===null&&(H!==0?(Or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=H,H=0):ae=0);let fe,Se,Ae,Ge,ke,Ie,rt,ct,Et;const Tt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(q!==null)fe=q.max.x-q.min.x,Se=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,ke=q.min.y,Ie=q.isBox3?q.min.z:0;else{const on=Math.pow(2,-H);fe=Math.floor(Tt.width*on),Se=Math.floor(Tt.height*on),T.isDataArrayTexture?Ae=Tt.depth:T.isData3DTexture?Ae=Math.floor(Tt.depth*on):Ae=1,Ge=0,ke=0,Ie=0}K!==null?(rt=K.x,ct=K.y,Et=K.z):(rt=0,ct=0,Et=0);const at=Ke.convert(G.format),De=Ke.convert(G.type);let Bt;G.isData3DTexture?(P.setTexture3D(G,0),Bt=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Bt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const lt=D.getParameter(D.UNPACK_ROW_LENGTH),vn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=D.getParameter(D.UNPACK_SKIP_PIXELS),en=D.getParameter(D.UNPACK_SKIP_ROWS),Ms=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);const yt=T.isDataArrayTexture||T.isData3DTexture,an=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const on=Le.get(T),Wt=Le.get(G),Jt=Le.get(on.__renderTarget),ra=Le.get(Wt.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let gi=0;gi<Ae;gi++)yt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,H,Ie+gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(G).__webglTexture,ae,Et+gi)),D.blitFramebuffer(Ge,ke,fe,Se,rt,ct,fe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Le.has(T)){const on=Le.get(T),Wt=Le.get(G);_e.bindFramebuffer(D.READ_FRAMEBUFFER,_d),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Md);for(let Jt=0;Jt<Ae;Jt++)yt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,H,Ie+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,H),an?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,ae,Et+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,ae),H!==0?D.blitFramebuffer(Ge,ke,fe,Se,rt,ct,fe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):an?D.copyTexSubImage3D(Bt,ae,rt,ct,Et+Jt,Ge,ke,fe,Se):D.copyTexSubImage2D(Bt,ae,rt,ct,Ge,ke,fe,Se);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else an?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Bt,ae,rt,ct,Et,fe,Se,Ae,at,De,Tt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Bt,ae,rt,ct,Et,fe,Se,Ae,at,Tt.data):D.texSubImage3D(Bt,ae,rt,ct,Et,fe,Se,Ae,at,De,Tt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ae,rt,ct,fe,Se,at,De,Tt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ae,rt,ct,Tt.width,Tt.height,at,Tt.data):D.texSubImage2D(D.TEXTURE_2D,ae,rt,ct,fe,Se,at,De,Tt);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,en),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ms),ae===0&&G.generateMipmaps&&D.generateMipmap(Bt),_e.unbindTexture()},this.copyTextureToTexture3D=function(T,G,q=null,K=null,H=0){return Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,q,K,H)},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,_e.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class ta extends V{constructor(){const e=ta.SkyShader,t=new Ft({name:e.name,uniforms:ls.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Yt,depthWrite:!1});super(new ie(1,1,1),t),this.isSky=!0}}ta.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new I},up:{value:new I(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xv=new Qr(-1,1,1,-1,0,1);class qv extends Ct{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const Kv=new qv;class Tc{constructor(e){this._mesh=new V(Kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $v extends _s{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ls.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Tc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zl extends _s{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Yv extends _s{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $v(zr),this.copyPass.material.blending=Qn,this.clock=new Zf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zl!==void 0&&(a instanceof Zl?n=!0:a instanceof Yv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jv extends _s{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ne}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Zv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class fs extends _s{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,a,{type:sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new An(r,a,{type:sn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new An(r,a,{type:sn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=Zv;this.highPassUniforms=ls.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ls.clone(zr.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,blending:Ws,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new Tc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=fs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=fs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}fs.BlurDirectionX=new le(1,0);fs.BlurDirectionY=new le(0,1);const Lr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qv extends _s{constructor(){super(),this.uniforms=ls.clone(Lr.uniforms),this.material=new Rf({name:Lr.name,uniforms:this.uniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader}),this._fsQuad=new Tc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ex extends Xf{constructor(e){super(e),this.type=sn}parse(e){const a=function(A,b){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},d=function(A,b,S){b=b||1024;let B=A.pos,k=-1,N=0,U="",z=String.fromCharCode.apply(null,new Uint16Array(A.subarray(B,B+128)));for(;0>(k=z.indexOf(`
`))&&N<b&&B<A.byteLength;)U+=z,N+=z.length,B+=128,z+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(B,B+128)));return-1<k?(A.pos+=N+k+1,U+z.slice(0,k)):!1},u=function(A){const b=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let U,z;for((A.pos>=A.byteLength||!(U=d(A)))&&a(1,"no header found"),(z=U.match(b))||a(3,"bad initial token"),N.valid|=1,N.programtype=z[1],N.string+=U+`
`;U=d(A),U!==!1;){if(N.string+=U+`
`,U.charAt(0)==="#"){N.comments+=U+`
`;continue}if((z=U.match(S))&&(N.gamma=parseFloat(z[1])),(z=U.match(L))&&(N.exposure=parseFloat(z[1])),(z=U.match(B))&&(N.valid|=2,N.format=z[1]),(z=U.match(k))&&(N.valid|=4,N.height=parseInt(z[1],10),N.width=parseInt(z[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},f=function(A,b,S){const L=b;if(L<8||L>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);L!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");const B=new Uint8Array(4*b*S);B.length||a(4,"unable to allocate buffer space");let k=0,N=0;const U=4*L,z=new Uint8Array(4),Y=new Uint8Array(U);let W=S;for(;W>0&&N<A.byteLength;){N+4>A.byteLength&&a(1),z[0]=A[N++],z[1]=A[N++],z[2]=A[N++],z[3]=A[N++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=L)&&a(3,"bad rgbe scanline format");let Z=0,$;for(;Z<U&&N<A.byteLength;){$=A[N++];const he=$>128;if(he&&($-=128),($===0||Z+$>U)&&a(3,"bad scanline data"),he){const ve=A[N++];for(let X=0;X<$;X++)Y[Z++]=ve}else Y.set(A.subarray(N,N+$),Z),Z+=$,N+=$}const se=L;for(let he=0;he<se;he++){let ve=0;B[k]=Y[he+ve],ve+=L,B[k+1]=Y[he+ve],ve+=L,B[k+2]=Y[he+ve],ve+=L,B[k+3]=Y[he+ve],k+=4}W--}return B},g=function(A,b,S,L){const B=A[b+3],k=Math.pow(2,B-128)/255;S[L+0]=A[b+0]*k,S[L+1]=A[b+1]*k,S[L+2]=A[b+2]*k,S[L+3]=1},v=function(A,b,S,L){const B=A[b+3],k=Math.pow(2,B-128)/255;S[L+0]=hr.toHalfFloat(Math.min(A[b+0]*k,65504)),S[L+1]=hr.toHalfFloat(Math.min(A[b+1]*k,65504)),S[L+2]=hr.toHalfFloat(Math.min(A[b+2]*k,65504)),S[L+3]=hr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),_=p.width,y=p.height,x=f(m.subarray(m.pos),_,y);let w,E,C;switch(this.type){case Qt:C=x.length/4;const A=new Float32Array(C*4);for(let S=0;S<C;S++)g(x,S*4,A,S*4);w=A,E=Qt;break;case sn:C=x.length/4;const b=new Uint16Array(C*4);for(let S=0;S<C;S++)v(x,S*4,b,S*4);w=b,E=sn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:y,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(a,o){switch(a.type){case Qt:case sn:a.colorSpace=Vt,a.minFilter=Nt,a.magFilter=Nt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,s)}}function Ql(i,e){if(e===nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Uo||e===Ih){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Uo)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class tx extends Bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ax(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new Mx(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=zs.extractUrlBase(e);a=zs.resolveURL(l,this.path)}else a=zs.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xc(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ld){try{a[je.KHR_BINARY_GLTF]=new yx(e)}catch(d){s&&s(d);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Nx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:a[d]=new sx;break;case je.KHR_DRACO_MESH_COMPRESSION:a[d]=new Sx(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[d]=new bx;break;case je.KHR_MESH_QUANTIZATION:a[d]=new Tx;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function nx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ix{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Vt);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new id(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mc(h),l.distance=d;break;case"spot":l=new nd(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class sx{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){const s=[];e.color=new Ne(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Vt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}}class rx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class ax{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(o,o)}return Promise.all(r)}}class ox{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class cx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class lx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Vt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class hx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class dx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(o[0],o[1],o[2],Vt),Promise.all(r)}}class ux{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class fx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(o[0],o[1],o[2],Vt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(r)}}class px{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class mx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class gx{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class vx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class _x{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}}class Mx{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==un.TRIANGLES&&l.mode!==un.TRIANGLE_STRIP&&l.mode!==un.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const g of d){const v=new He,m=new I,p=new ii,_=new I(1,1,1),y=new Yn(g.geometry,g.material,u);for(let x=0;x<u;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(m,p,_));for(const x in c)if(x==="_COLOR_0"){const w=c[x];y.instanceColor=new Oo(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);vt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ld="glTF",Rs=12,eh={JSON:1313821514,BIN:5130562};class yx{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ld)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Rs,r=new DataView(e,Rs);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===eh.JSON){const l=new Uint8Array(e,Rs+a,o);this.content=n.decode(l)}else if(c===eh.BIN){const l=Rs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Sx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const d=Ho[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Ho[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=is[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}d(f)},o,l,Vt,u)})})}}class bx{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Tx{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class hd extends Qs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,v=g-l,m=-2*f+3*u,p=f-u,_=1-m,y=p-u+d;for(let x=0;x!==o;x++){const w=a[v+x+o],E=a[v+x+c]*h,C=a[g+x+o],A=a[g+x]*h;r[x]=_*w+y*E+m*C+p*A}return r}}const Ex=new ii;class wx extends hd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Ex.fromArray(r).normalize().toArray(r),r}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},th={9728:jt,9729:Nt,9984:Sh,9985:Ir,9986:Ps,9987:Nn},nh={33071:Dn,33648:Hr,10497:Un},Ha={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ho={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ax={CUBICSPLINE:void 0,LINEAR:js,STEP:Ys},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),i.DefaultMaterial}function bi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Px(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lx(i){let e;const t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wa(t.attributes):e=i.indices+":"+Wa(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wa(i.targets[n]);return e}function Wa(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vo(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ix(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Dx=new He;class Nx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new td(this.options.manager):this.textureLoader=new jf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return bi(r,o,s),jn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(zs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ha[s.type],o=is[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Ha[s.type],l=is[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==d){const p=Math.floor(u/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(_);y||(v=new l(o,p*f,s.count*f/h),y=new of(v,f/h),t.cache.add(_,y)),m=new ac(y,c,u%f/h,g)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),m=new At(v,c,g);if(s.sparse!==void 0){const p=Ha.SCALAR,_=is[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,w=new _(a[1],y,s.sparse.count*p),E=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,A=w.length;C<A;C++){const b=w[C];if(m.setX(b,E[C*c]),c>=2&&m.setY(b,E[C*c+1]),c>=3&&m.setZ(b,E[C*c+2]),c>=4&&m.setW(b,E[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=th[u.magFilter]||Nt,h.minFilter=th[u.minFilter]||Nn,h.wrapS=nh[u.wrapS]||Un,h.wrapT=nh[u.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==Nt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Pt(v);m.needsUpdate=!0,u(m)}),t.load(zs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),jn(d,a),d.userData.mimeType=a.mimeType||Ix(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new qh,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new hc,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ye}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){const d=s[je.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Vt),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,St)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ht);const h=r.alphaMode||Va.OPAQUE;if(h===Va.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Va.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Gt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Gt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Gt){const d=r.emissiveFactor;o.emissive=new Ne().setRGB(d[0],d[1],d[2],Vt)}return r.emissiveTexture!==void 0&&a!==Gt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){const d=new a(o);return r.name&&(d.name=r.name),jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&bi(s,d,r),d})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return ih(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=Lx(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=ih(new Ct,l,t),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Cx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=a[f];let p;const _=l[f];if(m.mode===un.TRIANGLES||m.mode===un.TRIANGLE_STRIP||m.mode===un.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new lf(v,_):new V(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===un.TRIANGLE_STRIP?p.geometry=Ql(p.geometry,Ih):m.mode===un.TRIANGLE_FAN&&(p.geometry=Ql(p.geometry,Uo));else if(m.mode===un.LINES)p=new Xh(v,_);else if(m.mode===un.LINE_STRIP)p=new dc(v,_);else if(m.mode===un.LINE_LOOP)p=new pf(v,_);else if(m.mode===un.POINTS)p=new Kh(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Px(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),jn(p,r),m.extensions&&bi(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&bi(s,d[0],r),d[0];const u=new Ye;r.extensions&&bi(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Ln.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){o.push(d);const u=new He;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new cc(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){const f=s.channels[d],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],v=d[3],m=d[4],p=[];for(let _=0,y=u.length;_<y;_++){const x=u[_],w=f[_],E=g[_],C=v[_],A=m[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const b=n._createAnimationTracks(x,w,E,C,A);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new Of(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Dx)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Wh:l.length>1?h=new Ye:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),jn(h,r),r.extensions&&bi(n,h,r),r.matrix!==void 0){const d=new He;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ye;n.name&&(r.name=s.createUniqueName(n.name)),jn(r,n),n.extensions&&bi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)r.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of s.associations)(u instanceof Bn||u instanceof Pt)&&d.set(u,f);return h.traverse(u=>{const f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];hi[r.path]===hi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(hi[r.path]){case hi.weights:l=hs;break;case hi.rotation:l=ds;break;case hi.translation:case hi.scale:l=us;break;default:switch(n.itemSize){case 1:l=hs;break;case 2:case 3:default:l=us;break}break}const h=s.interpolation!==void 0?Ax[s.interpolation]:js,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+hi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Vo(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ds?wx:hd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Bx(i,e,t){const n=e.attributes,s=new Fn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){const h=Vo(is[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const v=Vo(is[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new On;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ih(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Ho[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Qe.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),jn(i,e),Bx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Rx(i,e.targets,t):i})}function ln(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function hn(i,e=1,t=1,n=!0){const s=new Us(i);return s.wrapS=Un,s.wrapT=Un,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=St),s.needsUpdate=!0,s}function Ut(i){const e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}class Ux{constructor(e){this.renderer=e,this.texLoader=new td,this.rgbeLoader=new ex,this.gltfLoader=new tx,this.pmrem=new zo(e),this.pmrem.compileEquirectangularShader(),this.hdriCache=new Map,this.pbrCache=new Map,this.loadedRealAssets={hdri:!1,ballast:!1,grass:!1,concrete:!1}}async loadHDRI(e){const t=e==="morning"?"sunset":e;if(this.hdriCache.has(t))return this.hdriCache.get(t);const n=`./assets/hdri/${t}.hdr`;try{const s=await this.rgbeLoader.loadAsync(n);s.mapping=Gr;const r=this.pmrem.fromEquirectangular(s),a={bgTex:s,envTex:r.texture,envRT:r};return this.hdriCache.set(t,a),this.loadedRealAssets.hdri=!0,a}catch{return null}}async loadPBRSet(e,t,n=1,s=1){if(this.pbrCache.has(e))return this.pbrCache.get(e);const r=async(c,l)=>{try{const h=await this.texLoader.loadAsync(c);return h.wrapS=Un,h.wrapT=Un,h.repeat.set(n,s),h.anisotropy=8,l&&(h.colorSpace=St),h}catch{return null}},a=await r(`./assets/textures/${e}_diff.jpg`,!0);if(a){const c=await r(`./assets/textures/${e}_nor.jpg`,!1),l=await r(`./assets/textures/${e}_rough.jpg`,!1),h={map:a,normalMap:c,roughnessMap:l,isReal:!0};return this.pbrCache.set(e,h),this.loadedRealAssets[e]=!0,h}const o=t(n,s);return this.pbrCache.set(e,o),o}async loadCustomGLB(e,t=18){let n=e,s=!1;e instanceof File&&(n=URL.createObjectURL(e),s=!0);try{const a=(await this.gltfLoader.loadAsync(n)).scene,o=new Fn().setFromObject(a),c=new I,l=new I;o.getSize(c),o.getCenter(l);const h=new Ye;c.x>c.z*1.15&&(a.rotation.y=Math.PI/2,o.setFromObject(a),o.getSize(c),o.getCenter(l));const d=Math.max(c.z,.01),u=t/d;return a.scale.setScalar(u),o.setFromObject(a),o.getCenter(l),a.position.set(-l.x,-o.min.y+.18,-l.z),a.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),h.add(a),h}finally{s&&URL.revokeObjectURL(n)}}fallbackBallast(e=1,t=1){const s=ln(512,512),r=s.getContext("2d");r.fillStyle="#5c5852",r.fillRect(0,0,512,512);const a=["#7c7870","#635f59","#4a4641","#8e887f","#524e48"];for(let o=0;o<2e3;o++)r.fillStyle=a[Math.floor(Ut(o*19.3)*a.length)],r.beginPath(),r.ellipse(Ut(o*3.1)*512,Ut(o*7.7)*512,3+Ut(o*11)*5,2+Ut(o*13)*4,Ut(o*17)*3,0,Math.PI*2),r.fill();return{map:hn(s,e,t,!0),normalMap:null,roughnessMap:null,isReal:!1}}fallbackGrass(e=1,t=1){const s=ln(512,512),r=s.getContext("2d");r.fillStyle="#3d6b24",r.fillRect(0,0,512,512);for(let a=0;a<2e3;a++)r.fillStyle=Ut(a*16.9)>.5?"rgba(79,130,43,0.3)":"rgba(42,84,26,0.3)",r.beginPath(),r.arc(Ut(a*4.1)*512,Ut(a*8.3)*512,6+Ut(a*12)*24,0,Math.PI*2),r.fill();return{map:hn(s,e,t,!0),normalMap:null,roughnessMap:null,isReal:!1}}fallbackConcrete(e=1,t=1){const s=ln(256,256),r=s.getContext("2d");r.fillStyle="#9ca3af",r.fillRect(0,0,256,256);for(let a=0;a<1200;a++){const o=135+Math.floor(Ut(a*17.9)*45);r.fillStyle=`rgba(${o},${o},${o+3},0.22)`,r.fillRect(Ut(a*3.7)*256,Ut(a*9.3)*256,6,6)}return{map:hn(s,e,t,!0),normalMap:null,roughnessMap:null,isReal:!1}}createPlatformTexture(){const t=ln(256,256),n=t.getContext("2d");n.fillStyle="#cbd5e1",n.fillRect(0,0,256,256),n.strokeStyle="rgba(100,116,139,0.28)",n.lineWidth=1.5;for(let s=0;s<=256;s+=32)n.beginPath(),n.moveTo(s,0),n.lineTo(s,256),n.stroke(),n.beginPath(),n.moveTo(0,s),n.lineTo(256,s),n.stroke();n.fillStyle="#facc15",n.fillRect(0,0,26,256),n.fillStyle="#ca8a04";for(let s=6;s<256;s+=12)n.fillRect(5,s,16,4);return hn(t,1,16,!0)}createTunnelTexture(){const t=ln(256,256),n=t.getContext("2d");n.fillStyle="#242830",n.fillRect(0,0,256,256);for(let s=0;s<1200;s++){const r=24+Math.floor(Ut(s*11.3)*34);n.fillStyle=`rgba(${r},${r},${r+4},0.35)`,n.fillRect(Ut(s*5.1)*256,Ut(s*7.7)*256,8,8)}return n.fillStyle="rgba(12,15,20,0.7)",n.fillRect(0,0,256,12),n.fillRect(0,128,256,12),hn(t,2,24,!0)}createBuildingFacadeTexture(e=!1){const s=ln(256,512),r=s.getContext("2d");r.fillStyle="#5c6878",r.fillRect(0,0,256,512);const a=6,o=14,c=10,l=10,h=(256-c*(a+1))/a,d=(512-l*(o+1))/o;for(let u=0;u<o;u++)for(let f=0;f<a;f++){const g=Ut(u*31+f*17)>.42;r.fillStyle=e?g?"#fde68a":"#1e293b":g?"#334155":"#1e293b",r.fillRect(c+f*(h+c),l+u*(d+l),h,d)}return hn(s,1,1,!0)}createSignTexture(e,t,n,s=!1){const a=ln(256,256),o=a.getContext("2d");return o.clearRect(0,0,256,256),s?(o.fillStyle=t,o.beginPath(),o.arc(128,128,114,0,Math.PI*2),o.fill(),o.lineWidth=22,o.strokeStyle=n,o.stroke()):(o.fillStyle=t,o.fillRect(10,44,236,168),o.lineWidth=14,o.strokeStyle=n,o.strokeRect(10,44,236,168)),o.fillStyle=s?"#0f172a":n,o.font=`900 ${e.length>3?72:92}px system-ui, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(e,128,132),hn(a,1,1,!0)}createStationBoardTexture(e,t){const n=ln(512,128),s=n.getContext("2d");return s.fillStyle="#0f172a",s.fillRect(0,0,512,128),s.fillStyle="#f97316",s.fillRect(0,0,512,14),s.fillStyle="#1d4ed8",s.fillRect(0,114,512,14),s.fillStyle="#ffffff",s.font="800 38px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e.toUpperCase(),256,56),s.fillStyle="#94a3b8",s.font="700 22px ui-monospace, monospace",s.fillText(`KODE: ${t} • NUSANTARA RAIL 3D`,256,94),hn(n,1,1,!0)}createKmPostTexture(e){const t=ln(160,220),n=t.getContext("2d");return n.fillStyle="#f1f5f9",n.fillRect(0,0,160,220),n.strokeStyle="#0f172a",n.lineWidth=10,n.strokeRect(5,5,150,210),n.fillStyle="#1d4ed8",n.fillRect(10,10,140,48),n.fillStyle="#ffffff",n.font="900 30px system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("KM",80,35),n.fillStyle="#0f172a",n.font=`900 ${String(e).length>2?64:84}px ui-monospace, monospace`,n.fillText(String(e),80,136),hn(t,1,1,!0)}createLocoGrilleTexture(){const e=ln(256,128),t=e.getContext("2d");t.fillStyle="#1e293b",t.fillRect(0,0,256,128);for(let n=8;n<120;n+=10)t.fillStyle="#0b1120",t.fillRect(8,n,240,5),t.fillStyle="#475569",t.fillRect(8,n+5,240,2);return t.strokeStyle="#64748b",t.lineWidth=4,t.strokeRect(2,2,252,124),hn(e,2,1,!0)}createCoachInteriorTexture(){const e=ln(256,256),t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,256);return n.addColorStop(0,"#fffbeb"),n.addColorStop(.28,"#fde68a"),n.addColorStop(.75,"#d97706"),n.addColorStop(1,"#451a03"),t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="#ffffff",t.fillRect(28,12,200,18),t.fillStyle="#78350f",t.fillRect(18,152,68,72),t.fillRect(170,152,68,72),t.fillStyle="#e2e8f0",t.fillRect(123,28,10,220),t.fillStyle="#334155",t.fillRect(0,224,256,32),hn(e,1,1,!0)}createCabLegendTexture(){const e=ln(512,64),t=e.getContext("2d");t.fillStyle="#090e1a",t.fillRect(0,0,512,64),t.strokeStyle="#1e293b",t.lineWidth=4,t.strokeRect(2,2,508,60);const n=[{txt:"SIFA",col:"#fbbf24"},{txt:"SLIP",col:"#fb923c"},{txt:"E-BRK",col:"#f87171"},{txt:"DOORS",col:"#34d399"},{txt:"HI-BM",col:"#60a5fa"}];t.font="800 22px ui-monospace, monospace",t.textAlign="center",t.textBaseline="middle";const s=512/n.length;return n.forEach((r,a)=>{t.fillStyle=r.col,t.fillText(r.txt,s*(a+.5),34)}),hn(e,1,1,!0)}}function Xa(i="smoke"){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d"),s=128*.5;n.clearRect(0,0,128,128);const r=n.createRadialGradient(s,s,0,s,s,s);i==="smoke"?(r.addColorStop(0,"rgba(255,255,255,0.85)"),r.addColorStop(.35,"rgba(235,238,242,0.58)"),r.addColorStop(.7,"rgba(200,206,214,0.22)"),r.addColorStop(1,"rgba(180,188,198,0.0)")):i==="spark"?(r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.25,"rgba(255,235,170,0.95)"),r.addColorStop(.6,"rgba(255,140,40,0.45)"),r.addColorStop(1,"rgba(255,80,0,0.0)")):(r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.18,"rgba(190,235,255,0.95)"),r.addColorStop(.5,"rgba(70,165,255,0.45)"),r.addColorStop(1,"rgba(20,90,255,0.0)")),n.fillStyle=r,n.fillRect(0,0,128,128),i==="arc"&&(n.strokeStyle="rgba(220,245,255,0.85)",n.lineWidth=3,n.beginPath(),n.moveTo(10,s),n.lineTo(118,s),n.moveTo(s,14),n.lineTo(s,114),n.stroke());const a=new Us(t);return a.needsUpdate=!0,a}function Fx(i,e=!1){return new Ft({uniforms:{uMap:{value:i}},vertexShader:`
      attribute float aSize;
      attribute float aAlpha;
      attribute vec3 aColor;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vAlpha = aAlpha;
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp(aSize * (340.0 / dist), 1.0, 210.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha <= 0.008) discard;
        gl_FragColor = vec4(vColor * tex.rgb, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:e?Ws:Di})}class qa{constructor(e,t,n=!1){this.maxCount=e,this.cursor=0,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.endSizes=new Float32Array(e),this.startSizes=new Float32Array(e),this.alphas=new Float32Array(e),this.peakAlphas=new Float32Array(e),this.ages=new Float32Array(e),this.lifetimes=new Float32Array(e),this.gravities=new Float32Array(e),this.drags=new Float32Array(e),this.floorYs=new Float32Array(e);for(let s=0;s<e;s++)this.positions[s*3+1]=-9999,this.lifetimes[s]=0,this.ages[s]=1,this.alphas[s]=0;this.geometry=new Ct,this.geometry.setAttribute("position",new At(this.positions,3)),this.geometry.setAttribute("aColor",new At(this.colors,3)),this.geometry.setAttribute("aSize",new At(this.sizes,1)),this.geometry.setAttribute("aAlpha",new At(this.alphas,1)),this.texture=t,this.material=Fx(t,n),this.points=new Kh(this.geometry,this.material),this.points.frustumCulled=!1,this.activeCount=0}spawn(e){const t=this.cursor;this.cursor=(this.cursor+1)%this.maxCount;const n=t*3;this.positions[n]=e.x,this.positions[n+1]=e.y,this.positions[n+2]=e.z,this.velocities[n]=e.vx||0,this.velocities[n+1]=e.vy||0,this.velocities[n+2]=e.vz||0,this.colors[n]=e.r,this.colors[n+1]=e.g,this.colors[n+2]=e.b,this.startSizes[t]=e.startSize,this.endSizes[t]=e.endSize,this.sizes[t]=e.startSize,this.peakAlphas[t]=e.alpha,this.alphas[t]=.01,this.ages[t]=0,this.lifetimes[t]=Math.max(.05,e.life),this.gravities[t]=e.gravity||0,this.drags[t]=e.drag||0,this.floorYs[t]=e.floorY!==void 0?e.floorY:-9999}update(e){let t=!1;for(let n=0;n<this.maxCount;n++){const s=this.lifetimes[n];if(s<=0)continue;this.ages[n]+=e;const r=this.ages[n],a=n*3;if(r>=s){this.lifetimes[n]=0,this.alphas[n]=0,this.positions[a+1]=-9999;continue}t=!0;const o=r/s;this.velocities[a+1]+=this.gravities[n]*e;const c=this.drags[n];if(c>0){const u=Math.max(.1,1-c*e);this.velocities[a]*=u,this.velocities[a+1]*=Math.max(.35,1-c*.45*e),this.velocities[a+2]*=u}this.positions[a]+=this.velocities[a]*e,this.positions[a+1]+=this.velocities[a+1]*e,this.positions[a+2]+=this.velocities[a+2]*e;const l=this.floorYs[n];this.positions[a+1]<l&&(this.positions[a+1]=l,this.velocities[a+1]=Math.abs(this.velocities[a+1])*.35),this.sizes[n]=this.startSizes[n]+(this.endSizes[n]-this.startSizes[n])*o;const h=Math.min(1,o/.12),d=Math.pow(Math.max(0,1-o),1.35);this.alphas[n]=this.peakAlphas[n]*h*d}this.points.visible=t||this.activeCount>0,this.activeCount=t?1:0,this.points.visible&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0)}reset(){for(let e=0;e<this.maxCount;e++)this.lifetimes[e]=0,this.ages[e]=1,this.alphas[e]=0,this.positions[e*3+1]=-9999;this.activeCount=0,this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.points.visible=!1}dispose(){this.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}class Ox{constructor(e){this.scene=e,this.group=new Ye,this.scene.add(this.group),this.smokePool=new qa(110,Xa("smoke"),!1),this.sparkPool=new qa(160,Xa("spark"),!0),this.arcPool=new qa(40,Xa("arc"),!0),this.group.add(this.smokePool.points,this.sparkPool.points,this.arcPool.points),this.arcLight=new Mc(6333946,0,26,1.6),this.group.add(this.arcLight),this.smokeAccum=0,this.sparkAccum=0,this.arcCooldown=.8,this.arcFlashTimer=0}reset(){this.smokePool.reset(),this.sparkPool.reset(),this.arcPool.reset(),this.arcLight.intensity=0,this.smokeAccum=0,this.sparkAccum=0,this.arcCooldown=.8,this.arcFlashTimer=0}update(e,t,n){if(!e||!t||!e.train)return;const s=Math.min(n,.08),r=e.train,a=e.speedMs||0,o=Math.abs(e.speedKmh||0),c=e.throttle||0,l=r.motorType==="diesel",h=!l;if(l){const f=c/8,g=3.2+f*24+Math.min(10,Math.abs(a)*.22);this.smokeAccum+=s*g;const v=r.id==="cc201"?-1.4:r.id==="cc205"?-.6:-1.8,m=r.id==="cc201"?4.22:4.35,p=t.x+t.tx*v,_=t.y+m,y=t.z+t.tz*v;for(;this.smokeAccum>=1;){this.smokeAccum-=1;const x=Math.max(.14,.56-f*.36)+(Math.random()-.5)*.08,w=a*.35,E=.45+f*.65;this.smokePool.spawn({x:p+(Math.random()-.5)*.28,y:_+(Math.random()-.5)*.12,z:y+(Math.random()-.5)*.28,vx:t.tx*w+(Math.random()-.5)*E+t.rx*.35,vy:2.1+f*3.1+Math.random()*.9,vz:t.tz*w+(Math.random()-.5)*E+t.rz*.35,r:x,g:x*1.01,b:x*1.04,startSize:.45+f*.35,endSize:2.3+f*2.6+Math.random()*.8,alpha:.24+f*.44,life:1.35+f*.95+Math.random()*.4,gravity:.35,drag:.85})}}const d=(e.eBrake||(e.brakeBar||0)>3.5)&&o>12,u=!!e.wheelSlip;if(u||d){const f=(u?55:0)+(e.eBrake?85:d?42:0);this.sparkAccum+=s*f;const g=u?[-4.4,4.4]:[-5.8,-3.2,3.2,5.8,-14.5,-21],v=a>=0?-1:1;for(;this.sparkAccum>=1;){this.sparkAccum-=1;const m=g[Math.floor(Math.random()*g.length)],p=Math.random()<.5?-.62:.62,_=t.x+t.tx*m+t.rx*p,y=t.y+.24,x=t.z+t.tz*m+t.rz*p,w=(4.5+Math.abs(a)*.48+Math.random()*5)*v,E=p*(1.2+Math.random()*2.8)+(Math.random()-.5)*2.2,C=Math.random();this.sparkPool.spawn({x:_+(Math.random()-.5)*.16,y,z:x+(Math.random()-.5)*.16,vx:t.tx*w+t.rx*E,vy:1.4+Math.random()*3.4,vz:t.tz*w+t.rz*E,r:2.8+C*.6,g:1.3+C*1.2,b:.15+C*.45,startSize:.18+Math.random()*.14,endSize:.04,alpha:.95,life:.22+Math.random()*.28,gravity:-14,drag:1.2,floorY:t.y+.12})}}if(this.arcFlashTimer>0?(this.arcFlashTimer=Math.max(0,this.arcFlashTimer-s),this.arcLight.intensity=this.arcFlashTimer/.11*8.5):this.arcLight.intensity=0,h&&o>6){const f=e.weather==="rain"&&!e.inTunnel,g=o>190&&!e.inTunnel;if((f||g)&&(this.arcCooldown-=s,this.arcCooldown<=0)){this.arcCooldown=f?(.35+Math.random()*1.45)/Math.max(.8,Math.min(2.2,o/65)):2.2+Math.random()*3.5;const v=-3.2,m=t.x+t.tx*v,p=t.y+5.48,_=t.z+t.tz*v;this.arcLight.position.set(m,p+.15,_),this.arcFlashTimer=.09+Math.random()*.05,this.arcPool.spawn({x:m,y:p,z:_,vx:t.tx*a*.7,vy:.2,vz:t.tz*a*.7,r:.9,g:2.4,b:5,startSize:.95+Math.random()*.65,endSize:.25,alpha:1,life:.11,gravity:0,drag:.5});const y=f?6:3;for(let x=0;x<y;x++)this.arcPool.spawn({x:m+(Math.random()-.5)*.35,y:p+(Math.random()-.5)*.12,z:_+(Math.random()-.5)*.35,vx:t.tx*(a*.25-3-Math.random()*4)+t.rx*(Math.random()-.5)*4.5,vy:.5+Math.random()*2.2,vz:t.tz*(a*.25-3-Math.random()*4)+t.rz*(Math.random()-.5)*4.5,r:.7,g:1.9,b:4.2,startSize:.22+Math.random()*.14,endSize:.04,alpha:.95,life:.16+Math.random()*.16,gravity:-9.5,drag:1.4})}}this.smokePool.update(s),this.sparkPool.update(s),this.arcPool.update(s)}dispose(){this.scene.remove(this.group),this.smokePool.dispose(),this.sparkPool.dispose(),this.arcPool.dispose()}}const Rt=-4.6,Ti=.62;function _t(i,e,t=0,n=0,s=!1){i.position.set(e.x+e.rx*t,e.y+n,e.z+e.rz*t);const r=s?-1:1;i.lookAt(i.position.x+e.tx*r*10,i.position.y+e.ty*r*10,i.position.z+e.tz*r*10)}function Kn(i,e,t,n,s,r=1,a=.25){const o=Math.max(2,Math.ceil((t-e)/n)),c=s.length,l=[],h=[],d=[];for(let f=0;f<=o;f++){const g=e+f/o*(t-e),v=ut(i,g);for(let m=0;m<c;m++){const[p,_,y]=s[m];l.push(v.x+v.rx*p,v.y+_,v.z+v.rz*p),h.push(y*r,g*a)}}for(let f=0;f<o;f++)for(let g=0;g<c-1;g++){const v=f*c+g,m=v+1,p=(f+1)*c+g,_=p+1;d.push(v,m,p),d.push(m,_,p)}const u=new Ct;return u.setAttribute("position",new ht(l,3)),u.setAttribute("uv",new ht(h,2)),u.setIndex(d),u.computeVertexNormals(),u}class kx{constructor(e){this.canvas=e,this.quality="ultra",this.useBloom=!0,this.useHDRI=!0,this.baseFov=62,this.renderer=new Wv({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fh,this.renderer.toneMapping=Yo,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=St,this.scene=new af,this.camera=new Kt(this.baseFov,16/9,.12,2400),this.composer=new jv(this.renderer),this.renderPass=new Jv(this.scene,this.camera),this.bloomPass=new fs(new le(800,480),.34,.55,.88),this.outputPass=new Qv,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.assets=new Ux(this.renderer),this.particles=new Ox(this.scene),this.sky=new ta,this.sky.scale.setScalar(4500),this.scene.add(this.sky),this.hemiLight=new qf(12442111,3886382,.65),this.scene.add(this.hemiLight),this.sunLight=new id(16774624,2.5),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=260;const t=85;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-4e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.headlightSpot=new nd(16774348,0,290,Math.PI*.2,.55,1.25),this.scene.add(this.headlightSpot),this.scene.add(this.headlightSpot.target),this.rainSystem=this.createRainSystem(),this.scene.add(this.rainSystem),this.texPlatform=this.assets.createPlatformTexture(),this.texTunnel=this.assets.createTunnelTexture(),this.texBuildingDay=this.assets.createBuildingFacadeTexture(!1),this.texBuildingNight=this.assets.createBuildingFacadeTexture(!0),this.texLocoGrille=this.assets.createLocoGrilleTexture(),this.texCoachInterior=this.assets.createCoachInteriorTexture(),this.texCabLegend=this.assets.createCabLegendTexture(),this.cabScreenCanvas=document.createElement("canvas"),this.cabScreenCanvas.width=640,this.cabScreenCanvas.height=320,this.cabScreenCtx=this.cabScreenCanvas.getContext("2d"),this.cabScreenTex=new Us(this.cabScreenCanvas),this.cabScreenTex.colorSpace=St,this.lastCabDraw=0,this.stationClockCanvas=document.createElement("canvas"),this.stationClockCanvas.width=256,this.stationClockCanvas.height=96,this.stationClockCtx=this.stationClockCanvas.getContext("2d"),this.stationClockTex=new Us(this.stationClockCanvas),this.stationClockTex.colorSpace=St,this.lastClockSec=-1,this.updateStationClockTexture(0),this.windshieldCanvas=document.createElement("canvas"),this.windshieldCanvas.width=512,this.windshieldCanvas.height=256,this.windshieldCtx=this.windshieldCanvas.getContext("2d"),this.windshieldTex=new Us(this.windshieldCanvas),this.windshieldTex.colorSpace=St,this.windshieldDrops=[],this.windshieldAccum=0,this.prevWiperAng=-.68,this.windshieldMat=null,this.routeGroup=null,this.trainGroup=null,this.cabGroup=null,this.customLocoMesh=null,this.customLocoName=null,this.wheelMeshes=[],this.headlightCones=[],this.coachDoorPairs=[],this.coachInteriorMats=[],this.tailLightMats=[],this.doorOpenProgress=0,this.aiMeshes=[],this.signalMeshes=[],this.crossingObjects=[],this.stationLampMats=[],this.cabLedMats={},this.cabThrottleAngle=.55,this.cabBrakeAngle=.55,this.cabReverserAngle=-.42,this.camPosLerp=new I,this.camLookLerp=new I,this.camInitialized=!1,this._lastCameraMode=null,this.camYawTarget=0,this.camPitchTarget=0,this.camYaw=0,this.camPitch=0,this.camZoomTarget=0,this.camZoom=0,this._cabAnchor=new vt,this._lookEuler=new Cn(0,0,0,"YXZ"),this._lookQuat=new ii,this._tmpTargetPos=new I,this._tmpTargetLook=new I,this._tmpOffset=new I,this._tmpDummy=new vt}setCameraLookOffset(e,t){Number.isFinite(e)||(e=0),Number.isFinite(t)||(t=0),this.camYawTarget+=e,this.camPitchTarget+=t,this._lastCameraMode==="cab"?(this.camYawTarget=Ln.clamp(this.camYawTarget,-1.25,1.25),this.camPitchTarget=Ln.clamp(this.camPitchTarget,-.58,.52)):this.camPitchTarget=Ln.clamp(this.camPitchTarget,-.32,.95)}adjustCameraZoom(e){if(!Number.isFinite(e))return;const t=Math.abs(e)>5?e*.0012:e;this.camZoomTarget=Ln.clamp(this.camZoomTarget+t,-.95,1.25)}resetCameraLook(){this.camYawTarget=0,this.camPitchTarget=0,this.camZoomTarget=0}setQuality(e){this.quality=e,e==="ultra"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.sunLight.castShadow=!0,this.useBloom=!0,this.useHDRI=!0):e==="high"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this.sunLight.castShadow=!0,this.useBloom=!0,this.useHDRI=!0):(this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!1,this.sunLight.castShadow=!1,this.useBloom=!1,this.useHDRI=!0);const t=this.canvas.clientWidth||800,n=this.canvas.clientHeight||480;this.resize(t,n)}resize(e,t){!e||!t||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.bloomPass.setSize(e,t))}createRainSystem(){const t=new Float32Array(6600);this.rainOffsets=new Float32Array(1100*3);for(let a=0;a<1100;a++)this.rainOffsets[a*3]=(Math.random()-.5)*52,this.rainOffsets[a*3+1]=Math.random()*24,this.rainOffsets[a*3+2]=(Math.random()-.5)*58;const n=new Ct;n.setAttribute("position",new At(t,3));const s=new hc({color:13358561,transparent:!0,opacity:.45}),r=new Xh(n,s);return r.frustumCulled=!1,r.visible=!1,r}async applyEnvironment(e,t){const n=this.sky.material.uniforms,s=new I;let r=38,a=145,o=16774628,c=2.6,l=10405374,h=3886382,d=.65,u=13163760,f=48e-5,g=1.02,v=.28,m=1,p=1;e==="morning"?(r=12,a=115,o=16766361,c=2.3,l=16639626,h=3820075,d=.6,u=15260101,f=75e-5,g=.98,v=.34,m=.9,p=.95):e==="sunset"?(r=4.5,a=235,o=16745284,c=2.4,l=16486972,h=2760493,d=.55,u=14256731,f=8e-4,g=.94,v=.42,m=.85,p=.9):e==="night"&&(r=-8,a=210,o=8037111,c=.42,l=1976635,h=593174,d=.38,u=593951,f=.0012,g=.85,v=.62,m=.65,p=.55),t==="fog"?(c*=.55,u=e==="night"?923430:13358561,f=.0044,m*=.65):t==="rain"&&(c*=.48,u=e==="night"?659743:8096155,f=.0024,m*=.55);const _=Ln.degToRad(90-r),y=Ln.degToRad(a);s.setFromSphericalCoords(1,_,y),n.turbidity.value=t==="clear"?4.5:14,n.rayleigh.value=e==="sunset"?3:1.5,n.mieCoefficient.value=.005,n.mieDirectionalG.value=.82,n.sunPosition.value.copy(s),this.sunDir=s.clone().normalize(),this.sunLight.color.setHex(o),this.sunLight.intensity=c,this.baseSunIntensity=c,this.hemiLight.color.setHex(l),this.hemiLight.groundColor.setHex(h),this.hemiLight.intensity=d,this.baseHemiIntensity=d,this.scene.fog=new rc(u,f),this.renderer.toneMappingExposure=g,this.bloomPass.strength=v,this.rainSystem.visible=t==="rain";let x=!1;if(this.useHDRI){const E=await this.assets.loadHDRI(e);E&&(this.scene.background=E.bgTex,this.scene.backgroundIntensity=m,this.scene.backgroundBlurriness=t==="fog"?.35:t==="rain"?.2:0,this.scene.environment=E.envTex,this.scene.environmentIntensity=p,this.sky.visible=!1,x=!0)}x||(this.sky.visible=!0,this.scene.background=new Ne(u)),this.railMat&&(this.railMat.roughness=t==="rain"?.09:.22);const w=e==="night"||e==="sunset";this.coachWindowMat&&(this.coachWindowMat.emissive.setHex(w?16770206:0),this.coachWindowMat.emissiveIntensity=e==="night"?1.45:w?.65:0),this.buildingMat&&(this.buildingMat.map=w?this.texBuildingNight:this.texBuildingDay,this.buildingMat.emissive.setHex(w?16766336:0),this.buildingMat.emissiveIntensity=e==="night"?.45:0,this.buildingMat.needsUpdate=!0),this.stationLampMats.forEach(E=>{E.emissiveIntensity=w?2.8:.15})}async buildRouteWorld(e,t,n,s,r,a,o){this.customLocoMesh&&this.locoMesh&&this.locoMesh.remove(this.customLocoMesh),this.disposeGroup(this.routeGroup),this.disposeGroup(this.trainGroup),this.disposeGroup(this.cabGroup),this.particles.reset(),this.aiMeshes=[],this.signalMeshes=[],this.crossingObjects=[],this.stationLampMats=[],this.wheelMeshes=[],this.headlightCones=[],this.coachDoorPairs=[],this.coachInteriorMats=[],this.tailLightMats=[],this.doorOpenProgress=0,this.windshieldDrops=[],this.camInitialized=!1,this.resetCameraLook(),this.camYaw=0,this.camPitch=0,this.camZoom=0,this.route=e,this.spline=t,this.trainSpec=s;const[c,l,h]=await Promise.all([this.assets.loadPBRSet("ballast",(x,w)=>this.assets.fallbackBallast(x,w),1,1),this.assets.loadPBRSet("grass",(x,w)=>this.assets.fallbackGrass(x,w),1,1),this.assets.loadPBRSet("concrete",(x,w)=>this.assets.fallbackConcrete(x,w),1,1)]),d=new Ye;this.routeGroup=d,this.scene.add(d);const u=e.lengthM,f=new ye({map:c.map,normalMap:c.normalMap,normalScale:new le(1.2,1.2),roughnessMap:c.roughnessMap,roughness:.92,metalness:.04}),g=[[-2.4,-.38,0],[-1.55,.02,.2],[1.55,.02,.8],[2.4,-.38,1]],v=new V(Kn(t,-180,u+120,18,g,1.5,.22),f);v.receiveShadow=!0,d.add(v);const m=g.map(([x,w,E])=>[x+Rt,w,E]),p=new V(Kn(t,-180,u+120,22,m,1.5,.22),f);p.receiveShadow=!0,d.add(p),this.railMat=new ye({color:14870768,metalness:.94,roughness:o==="rain"?.09:.22});for(const x of[-Ti,Ti,Rt-Ti,Rt+Ti]){const w=[[x-.065,.04,0],[x-.045,.14,.25],[x-.055,.2,.4],[x+.055,.2,.6],[x+.045,.14,.75],[x+.065,.04,1]];d.add(new V(Kn(t,-180,u+120,14,w,1,.2),this.railMat))}const _=new ie(2.35,.12,.24),y=new ye({map:h.map,color:e.id==="priangan"?7034692:10462898,roughness:.88,metalness:.05});this.sleeperCount=360,this.sleeperInst=new Yn(_,y,this.sleeperCount),this.sleeperInst.receiveShadow=!0,this.sleeperInst.frustumCulled=!1,d.add(this.sleeperInst),this.lastSleeperBucket=-9999,this.buildTerrain(d,e,t,l),this.buildBridges(d,e,t,h),this.buildTunnels(d,e,t,h),e.electrified&&this.buildCatenary(d,e,t),this.buildStations(d,e,t),this.buildCrossings(d,e,t),this.buildSignsAndSignals(d,e,t,n),this.buildSceneryProps(d,e,t),this.buildPlayerTrain(s),this.buildCabInterior(s),this.buildAiTrains(r),await this.applyEnvironment(a,o)}buildTerrain(e,t,n,s){const r=new ye({map:s.map,normalMap:s.normalMap,normalScale:new le(.85,.85),roughnessMap:s.roughnessMap,color:t.scenery==="urban"?8160894:t.scenery==="rural"?10732152:10074242,roughness:.94,metalness:0}),a=42,o=-200,c=t.lengthM+200,l=Math.ceil((c-o)/a),h=[-220,-95,-26,-7.2,3,26,95,220],d=h.length,u=[],f=[],g=[];for(let p=0;p<=l;p++){const _=o+p/l*(c-o),y=ut(n,_),x=Ds(t,_),w=Ai(t,_);for(let E=0;E<d;E++){const C=h[E],A=Math.abs(C);let b=-.46;if(x)b=A<10?-15.5:-13.5+(A-10)*.09;else if(w)b=A<12?12.8:18+Math.sin(_*.008+E)*6+A*.14;else if(A>10)if(t.scenery==="mountain"){const S=Math.sin(_*.0038+C*.025)*14+Math.cos(_*.009-C*.015)*7;b=Math.max(-5.5,(A-14)*.16+S)}else if(t.scenery==="rural"){const S=Math.sin(_*.0028+C*.018)*5.5+Math.cos(_*.006-C*.01)*3;b=Math.max(-2.5,(A-22)*.065+S)}else t.scenery==="highspeed"?b=-1.8+(A>50?(A-50)*.1+Math.sin(_*.0025+C*.02)*7:0):b=-.5+Math.sin(_*.005+C*.02)*1.1;u.push(y.x+y.rx*C,y.y+b,y.z+y.rz*C),f.push(C*.06,_*.06)}}for(let p=0;p<l;p++)for(let _=0;_<d-1;_++){const y=p*d+_,x=y+1,w=(p+1)*d+_,E=w+1;g.push(y,x,w),g.push(x,E,w)}const v=new Ct;v.setAttribute("position",new ht(u,3)),v.setAttribute("uv",new ht(f,2)),v.setIndex(g),v.computeVertexNormals();const m=new V(v,r);if(m.receiveShadow=!0,e.add(m),t.scenery!=="urban"){const p=new ye({color:2902581,roughness:.96,flatShading:!0});for(let _=1400;_<t.lengthM;_+=2200){const y=ut(n,_);for(const x of[-1,1]){const w=190+_*17%110,E=120+(_*29+(x>0?40:0))%95,C=new V(new ks(w,E,9),p),A=300+_*13%130;C.position.set(y.x+y.rx*x*A,y.y+E*.34-18,y.z+y.rz*x*A),e.add(C)}}}}buildBridges(e,t,n,s){const r=new ye({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:.85,metalness:.06}),a=new ye({color:4674921,metalness:.72,roughness:.35}),o=new ye({color:1725294,metalness:.82,roughness:.1});for(const c of t.bridges){const l=[[Rt-2.6,-1.6,0],[Rt-2.6,-.05,.1],[2.6,-.05,.9],[2.6,-1.6,1]],h=new V(Kn(n,c.startM,c.endM,16,l,1,.08),r);h.castShadow=!0,h.receiveShadow=!0,e.add(h);for(const g of[Rt-2.45,2.45]){const v=[[g-.1,-.05,0],[g-.1,1.25,.5],[g+.1,1.25,1]];e.add(new V(Kn(n,c.startM,c.endM,18,v),a))}const d=new ie(7.2,18,2.2);for(let g=c.startM+25;g<c.endM-15;g+=42){const v=new V(d,r);_t(v,ut(n,g),Rt*.5,-10.4),e.add(v)}const u=ut(n,(c.startM+c.endM)*.5),f=new V(new Zt(360,c.endM-c.startM+70),o);f.rotation.x=-Math.PI/2,f.position.set(u.x,u.y-13.2,u.z),e.add(f)}}buildTunnels(e,t,n,s){const r=new ye({map:this.texTunnel,roughness:.92,metalness:.05,side:Ht}),a=new ye({map:s.map,normalMap:s.normalMap,color:8160400,roughness:.9});for(const o of t.tunnels){const c=[],l=Rt*.5;for(let h=0;h<=14;h++){const d=Math.PI-h/14*Math.PI;c.push([l+Math.cos(d)*5.6,-.3+Math.sin(d)*6.2,h/14])}e.add(new V(Kn(n,o.startM,o.endM,16,c,1,.08),r));for(const h of[o.startM,o.endM]){const d=new Ye,u=new V(new ie(15,3.2,1.8),a);u.position.set(l,6.8,0);const f=new V(new ie(2.6,8.6,2.2),a);f.position.set(l-6.4,3.6,0);const g=new V(new ie(2.6,8.6,2.2),a);g.position.set(l+6.4,3.6,0),d.add(u,f,g),_t(d,ut(n,h),0,0),e.add(d)}}}buildCatenary(e,t,n){const s=new ye({color:6583435,metalness:.78,roughness:.32}),r=Math.floor(t.lengthM/55),a=new Yn(new ie(.24,6.6,.24),s,r*2),o=new Yn(new ie(8.8,.18,.18),s,r),c=new vt;let l=0,h=0;for(let u=0;u<r;u++){const f=30+u*55;if(Ai(t,f))continue;const g=ut(n,f);_t(c,g,2.6,3.2),c.updateMatrix(),a.setMatrixAt(l++,c.matrix),_t(c,g,Rt-2.6,3.2),c.updateMatrix(),a.setMatrixAt(l++,c.matrix),_t(c,g,Rt*.5,6.15),c.updateMatrix(),o.setMatrixAt(h++,c.matrix)}a.count=l,o.count=h,e.add(a,o);const d=new Gt({color:1976635});for(const u of[0,Rt])e.add(new V(Kn(n,0,t.lengthM,30,[[u-.025,5.55,0],[u+.025,5.55,1]]),d))}updateStationClockTexture(e){const t=Math.floor(e);if(t===this.lastClockSec)return;this.lastClockSec=t;const n=this.stationClockCtx;n.fillStyle="#070b14",n.fillRect(0,0,256,96),n.strokeStyle="#334155",n.lineWidth=4,n.strokeRect(3,3,250,90);const s=7*3600+900+t,r=String(Math.floor(s/3600)%24).padStart(2,"0"),a=String(Math.floor(s%3600/60)).padStart(2,"0"),o=String(s%60).padStart(2,"0");n.fillStyle="#38bdf8",n.font="900 42px ui-monospace, monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(`${r}:${a}:${o}`,128,44),n.fillStyle="#f97316",n.font="800 15px system-ui, sans-serif",n.fillText("WIB • NUSANTARA RAIL",128,78),this.stationClockTex.needsUpdate=!0}buildStations(e,t,n){const s=new ye({map:this.texPlatform,roughness:.72,metalness:.06}),r=new ye({color:1981066,roughness:.4,metalness:.38,side:Ht}),a=new ye({color:9741240,metalness:.7,roughness:.32}),o=new ye({color:9584654,roughness:.82,metalness:.08}),c=new ye({color:1976635,metalness:.75,roughness:.35}),l=new ye({color:3359061,metalness:.65,roughness:.38}),h=new $t({color:3718648,transparent:!0,opacity:.42,roughness:.12,metalness:.2}),d=new ye({map:this.stationClockTex,emissiveMap:this.stationClockTex,emissive:16777215,emissiveIntensity:1.3}),u=new Gt({map:this.assets.createSignTexture("STOP","#dc2626","#ffffff",!1),side:Ht});t.stations.forEach((f,g)=>{const v=f.side==="right"?1:-1,m=v===1?1.85:Rt-1.85,p=m+v*6,_=(m+p)*.5,y=Math.max(-80,f.distM-105),x=f.distM+35,w=v===1?[[m,-.2,0],[m,1.05,.05],[p,1.05,1],[p,-.2,1]]:[[p,-.2,1],[p,1.05,1],[m,1.05,.05],[m,-.2,0]],E=new V(Kn(n,y,x,14,w,1,.08),s);E.receiveShadow=!0,E.castShadow=!0,e.add(E);const C=m+v*.35,A=p+v*.25,b=v===1?[[C,4.9,0],[C,5.15,.1],[A,4.85,.9],[A,4.65,1]]:[[A,4.65,1],[A,4.85,.9],[C,5.15,.1],[C,4.9,0]],S=new V(Kn(n,y+10,x-8,14,b),r);S.castShadow=!0,e.add(S);const L=new ye({color:16776171,emissive:16707722,emissiveIntensity:.2});this.stationLampMats.push(L);const B=[3900150,15680580,1096065,16096779,6514417,15485081];let k=0;for(let ve=y+18;ve<x-12;ve+=18){const X=ut(n,ve),ne=new V(new it(.15,.17,3.85,8),a);_t(ne,X,_,2.95),e.add(ne);const de=new V(new ie(5.6,.18,.22),a);_t(de,X,_,4.85),e.add(de);const oe=new V(new ie(.3,.12,1.6),L);if(_t(oe,X,_-v*1.1,4.72),e.add(oe),k%2===0&&ve+9<x-12){const Je=ut(n,ve+9),qe=new Ye,Pe=new V(new ie(.55,.08,2.4),o);Pe.position.y=.48;const D=new V(new ie(.08,.45,2.4),o);D.position.set(v*.24,.72,0);const et=new V(new ie(.45,.48,.1),c);et.position.set(0,.24,-.95);const Re=et.clone();Re.position.z=.95,qe.add(Pe,D,et,Re),_t(qe,Je,_+v*.95,1.05),e.add(qe)}k++;const xe=new Ye,Oe=new V(new mc(.22,.72,4,6),new ye({color:B[Math.floor(Math.abs(ve))%B.length],roughness:.8}));Oe.position.y=.65;const Ce=new V(new di(.18,8,8),new ye({color:15055001,roughness:.7}));Ce.position.y=1.38,xe.add(Oe,Ce),_t(xe,X,m+v*(1.4+ve*7%18*.12),1.05),e.add(xe)}const N=this.assets.createStationBoardTexture(f.name,f.code),U=new V(new ie(4.4,1.1,.18),new ye({map:N,emissiveMap:N,emissive:16777215,emissiveIntensity:.45}));_t(U,ut(n,f.distM-32),_,3.9,!0),e.add(U);const z=new Ye,Y=new V(new ie(1.75,.68,.24),c),W=new V(new Zt(1.62,.56),d);W.position.z=.13;const Z=new V(new Zt(1.62,.56),d);Z.position.z=-.13,Z.rotation.y=Math.PI;const $=new V(new it(.03,.03,.9,6),a);$.position.set(-.6,.75,0);const se=$.clone();if(se.position.x=.6,z.add(Y,W,Z,$,se),_t(z,ut(n,f.distM-14),_-v*.6,3.75,!0),e.add(z),(g===0||g===t.stations.length-1||g%2===0)&&f.distM-54>-60){const ve=ut(n,f.distM-54),X=new Ye,ne=Rt*.5,de=Rt-4.4,oe=4.4,xe=oe-de+1.4,Oe=new V(new ie(xe,.35,3.2),l);Oe.position.set(ne,6.85,0),Oe.castShadow=!0;const Ce=new V(new ie(xe+.5,.26,3.6),r);Ce.position.set(ne,9.55,0),Ce.castShadow=!0;const Je=new V(new ie(xe-.6,1.85,.08),h);Je.position.set(ne,8.15,1.56);const qe=Je.clone();qe.position.z=-1.56;const Pe=new V(new ie(xe,.65,.14),l);Pe.position.set(ne,7.2,1.56);const D=Pe.clone();D.position.z=-1.56,X.add(Oe,Ce,Je,qe,Pe,D);for(const et of[de,oe]){for(const Be of[-1.2,1.2]){const _e=new V(new ie(.45,7,.45),l);_e.position.set(et,3.5,Be),_e.castShadow=!0,X.add(_e)}const Re=new V(new ie(1.9,.32,9.5),l);Re.position.set(et+(et>0?1.15:-1.15),3.9,5.2),Re.rotation.x=.62,X.add(Re)}_t(X,ve,0,0),e.add(X)}if(f.distM>50){const ve=new Ye,X=new V(new it(.06,.06,2.4,6),a);X.position.y=1.2;const ne=new V(new Zt(1.15,.85),u);ne.position.y=2.35,ve.add(X,ne),_t(ve,ut(n,f.distM),v===1?2.1:-2.1,0,!0),e.add(ve)}})}buildCrossings(e,t,n){const s=new ye({color:2764856,roughness:.88}),r=new ye({color:1976635,metalness:.55,roughness:.4}),a=new ye({color:15680580,roughness:.45}),o=new Gt({map:this.assets.createSignTexture("S35","#facc15","#0f172a",!1),side:Ht});for(const c of t.crossings){const l=new Ye,h=new V(new ie(48,.14,7.2),s);h.position.set(Rt*.5,.02,0),h.receiveShadow=!0,l.add(h);const d=[],u=[];for(const y of[Rt-2.9,2.9]){const x=new V(new ie(.28,2.6,.28),r);x.position.set(y,1.3,3.6),l.add(x);const w=new ye({color:15680580,emissive:15680580,emissiveIntensity:.2}),E=new V(new di(.22,8,8),w);E.position.set(y,2.75,3.6),l.add(E),u.push(w);const C=new Ye;C.position.set(y,1.15,3.6);const A=y>0?-1:1,b=new V(new ie(3.8,.14,.12),a);b.position.x=A*1.9,C.add(b),l.add(C),d.push({pivot:C,dir:A})}const f=new Ye,g=new V(new ie(4.2,1.1,1.9),new $t({color:14427686,metalness:.4,roughness:.25,clearcoat:.8}));g.position.y=.7;const v=new V(new ie(2.1,.75,1.65),new ye({color:988970,roughness:.2}));v.position.set(-.2,1.45,0),f.add(g,v),f.position.set(7.6,.05,1.6),l.add(f),_t(l,ut(n,c.distM),0,0),e.add(l),this.crossingObjects.push({distM:c.distM,arms:d,beacons:u});const m=new Ye,p=new V(new it(.05,.05,2.3,6),r);p.position.y=1.15;const _=new V(new Zt(.95,.75),o);_.position.y=2.25,m.add(p,_),_t(m,ut(n,c.distM-300),2.55,0,!0),e.add(m)}}buildSignsAndSignals(e,t,n,s){const r=new ye({color:3359061,metalness:.65,roughness:.38}),a=new ye({color:593174,roughness:.55}),o=new ye({color:14870768,roughness:.82});for(const g of t.speedZones){if(g.startM<50)continue;const v=new Gt({map:this.assets.createSignTexture(String(g.limit),"#ffffff","#dc2626",!0),transparent:!0,side:Ht}),m=new Ye,p=new V(new it(.05,.05,2.5,6),r);p.position.y=1.25;const _=new V(new Zt(1.1,1.1),v);_.position.y=2.55,m.add(p,_),_t(m,ut(n,g.startM),2.6,0,!0),e.add(m)}const c=new ie(.54,1.15,.18),l=new Zt(.48,.68);for(let g=1;g*1e3<t.lengthM-80;g++){const v=g*1e3;if(Ai(t,v))continue;const p=t.stations.some(A=>Math.abs(A.distM-v)<120)?-2.35:2.35,_=this.assets.createKmPostTexture(g),y=new ye({map:_,roughness:.55}),x=new Ye,w=new V(c,o);w.position.y=.58;const E=new V(l,y);E.position.set(0,.72,.095);const C=new V(l,y);C.position.set(0,.72,-.095),C.rotation.y=Math.PI,x.add(w,E,C),_t(x,ut(n,v),p,0,!0),e.add(x)}const h=Math.floor(t.lengthM/200)+1,d=new Yn(new ie(.14,.52,.08),o,h),u=new vt;let f=0;for(let g=200;g<t.lengthM-100&&f<h;g+=200)g%1e3===0||Ai(t,g)||t.stations.some(v=>Math.abs(v.distM-g)<110)||(_t(u,ut(n,g),2.25,.25,!0),u.updateMatrix(),d.setMatrixAt(f++,u.matrix));d.count=f,e.add(d);for(const g of s){const v=new Ye,m=new V(new it(.1,.13,5.2,8),r);m.position.y=2.6;const p=new V(new ie(.65,1.75,.45),a);p.position.set(0,5.1,0),v.add(m,p);const _=(E,C)=>{const A=new ye({color:C,emissive:C,emissiveIntensity:.08}),b=new V(new di(.21,10,10),A);return b.position.set(0,5.1+E,.22),v.add(b),A},y=_(.5,15680580),x=_(0,16096779),w=_(-.5,1096065);_t(v,ut(n,g.distM),2.75,0,!0),e.add(v),this.signalMeshes.push({sig:g,redMat:y,yelMat:x,grnMat:w})}}buildSceneryProps(e,t,n){const s=new vt;if(t.scenery==="urban"){this.buildingMat=new ye({map:this.texBuildingDay,roughness:.68,metalness:.2});const r=new Yn(new ie(1,1,1),this.buildingMat,540);r.receiveShadow=!0;let a=0;for(let o=40;o<t.lengthM&&a<538;o+=50){if(Ds(t,o)||t.stations.some(l=>Math.abs(l.distM-o)<120))continue;const c=ut(n,o);for(const l of[-1,1]){const h=10+(o*13+(l>0?7:0))%14,d=12+(o*29+(l>0?19:3))%38,u=10+o*17%12,f=l>0?15+h*.5+o*11%24:Rt-15-h*.5-o*7%24;_t(s,c,f,d*.5-.5),s.scale.set(h,d,u),s.updateMatrix(),r.setMatrixAt(a++,s.matrix)}}r.count=a,e.add(r)}else{const r=new ye({color:5519396,roughness:.95}),a=new ye({color:2249766,roughness:.88,flatShading:!0}),o=new ye({color:3568942,roughness:.85,flatShading:!0}),c=900,l=new Yn(new it(.2,.36,3.8,6),r,c),h=new Yn(new Kr(2.6,1),a,c),d=new Yn(new Kr(1.9,1),o,c);let u=0;const f=t.id==="nusantara"?56:34;for(let g=40;g<t.lengthM&&u<c-2;g+=f){if(Ds(t,g)||Ai(t,g)||t.stations.some(m=>Math.abs(m.distM-g)<115))continue;const v=ut(n,g);for(const m of[-1,1]){const p=Math.abs(Math.sin(g*.13+m*4.1)),_=m>0?10+p*45:Rt-10-p*45,y=.8+p*1.05,x=t.scenery==="mountain"&&Math.abs(_)>14?(Math.abs(_)-14)*.14:t.scenery==="rural"&&Math.abs(_)>22?(Math.abs(_)-22)*.05:-.4,w=v.x+v.rx*_,E=v.y+x,C=v.z+v.rz*_;s.position.set(w,E+1.8*y,C),s.rotation.set(0,p*Math.PI*2,0),s.scale.setScalar(y),s.updateMatrix(),l.setMatrixAt(u,s.matrix),s.position.set(w,E+4.3*y,C),s.scale.set(y*1.1,y*.95,y*1.1),s.updateMatrix(),h.setMatrixAt(u,s.matrix),s.position.set(w+.5*y,E+5.7*y,C-.4*y),s.scale.set(y*.85,y*.85,y*.85),s.updateMatrix(),d.setMatrixAt(u,s.matrix),u++}}l.count=u,h.count=u,d.count=u,e.add(l,h,d)}}buildBogie(e,t,n,s,r){const a=new Ye,o=Math.min(...s),c=Math.max(...s),l=c-o+1.15,h=(o+c)*.5,d=new ie(.18,.34,l);for(const f of[-.94,.94]){const g=new V(d,t);g.position.set(f,.58,h),a.add(g);for(const v of[h-.34,h+.34])for(let m=0;m<3;m++){const p=new V(r.springRing,n);p.rotation.x=Math.PI/2,p.position.set(f*.98,.58+m*.11,v),a.add(p)}}const u=new V(r.bolster,t);u.position.set(0,.66,h),a.add(u);for(const f of s){const g=new Ye;g.position.set(0,.54,f);const v=new V(r.axle,t),m=new V(r.wheelDisc,e);m.position.x=-Ti;const p=new V(r.wheelDisc,e);p.position.x=Ti;const _=new V(r.wheelFlange,e);_.position.x=-.56;const y=new V(r.wheelFlange,e);y.position.x=Ti-.06,g.add(v,m,p,_,y),a.add(g),this.wheelMeshes.push(g);for(const x of[-1.02,1.02]){const w=new V(r.axleBox,t);w.position.set(x,.54,f),a.add(w)}}return a}buildPlayerTrain(e){const t=new Ye;this.trainGroup=t,this.scene.add(t);const n=new $t({color:e.colorBody,metalness:e.id==="krl205"?.72:.28,roughness:e.id==="whoosh"?.14:.28,clearcoat:.88,clearcoatRoughness:.14}),s=new ye({color:e.colorStripe,metalness:.22,roughness:.32}),r=new ye({color:e.colorStripe2,metalness:.28,roughness:.32}),a=new ye({color:1712688,metalness:.6,roughness:.48}),o=new ye({color:988970,roughness:.88,metalness:.1}),c=new ye({color:6583435,metalness:.88,roughness:.26}),l=new ye({color:9741240,metalness:.82,roughness:.28}),h=new ye({color:16436245,metalness:.4,roughness:.35}),d=new ye({map:this.texLocoGrille,metalness:.6,roughness:.42}),u=new $t({color:528412,metalness:.15,roughness:.06,clearcoat:1}),f=new ye({color:10033947,roughness:.4});this.coachWindowMat=new ye({color:1385016,metalness:.25,roughness:.12,emissive:0,emissiveIntensity:0});const g=new ye({color:16776171,emissive:16707722,emissiveIntensity:3.2}),v=new ye({color:16720418,emissive:16716049,emissiveIntensity:4.2});this.tailLightMats.push(v);const m={axle:(()=>{const N=new it(.08,.08,1.56,10);return N.rotateZ(Math.PI/2),N})(),wheelDisc:(()=>{const N=new it(.47,.47,.12,16);return N.rotateZ(Math.PI/2),N})(),wheelFlange:(()=>{const N=new it(.52,.52,.035,16);return N.rotateZ(Math.PI/2),N})(),springRing:new vc(.11,.028,6,12),bolster:new ie(1.9,.24,.55),axleBox:new ie(.18,.24,.24)},p=new ie(.34,.24,.85),_=new it(.035,.035,.62,6),y=new Ye,x=new Ye,w=e.id==="whoosh"?15.5:17.6;if(e.id==="cc201"){const U=new V(new ie(2.94,.64,17.8),a);U.position.y=.78,x.add(U);const z=new V(new ie(2.98,.2,17.8+.04),r);z.position.y=1.16,x.add(z);const Y=new V(new ie(2.9,2.75,3.9),n);Y.position.set(0,2.52,4.1),Y.castShadow=!0,Y.receiveShadow=!0;const W=new V(new ie(2.95,.42,3.94),s);W.position.set(0,1.82,4.1);const Z=new V(new ie(2.95,.22,3.94),r);Z.position.set(0,1.48,4.1);const $=new V(new ie(2.82,.22,4.35),s);$.position.set(0,3.96,4.2),x.add(Y,W,Z,$);for(const et of[-.66,.66]){const Re=new V(new ie(1.02,.78,.14),u);Re.position.set(et,3.22,6.04),x.add(Re)}const se=new V(new ie(2.96,.72,1.85),u);se.position.set(0,3.16,4.25),x.add(se);const he=new V(new ie(2.26,1.62,2.65),n);he.position.set(0,1.98,7.28),he.castShadow=!0;const ve=new V(new ie(2.31,.46,2.7),s);ve.position.set(0,1.82,7.28);const X=new V(new ie(2.31,.22,2.7),r);X.position.set(0,1.48,7.28),x.add(he,ve,X);const ne=new V(new ie(2.04,2.38,10.6),n);ne.position.set(0,2.36,-3.1),ne.castShadow=!0,ne.receiveShadow=!0;const de=new V(new ie(2.09,.42,10.64),s);de.position.set(0,1.82,-3.1);const oe=new V(new ie(2.09,.22,10.64),r);oe.position.set(0,1.48,-3.1),x.add(ne,de,oe);const xe=new V(new ie(.08,1.15,4.8),d);xe.position.set(-1.04,2.68,-4.4);const Oe=xe.clone();Oe.position.x=1.04,x.add(xe,Oe);const Ce=new V(new ie(2.28,.48,3.2),s);Ce.position.set(0,3.72,-1.6);const Je=new V(new it(.22,.25,.45,10),a);Je.position.set(0,4.02,-1.4);const qe=Je.clone();qe.position.z=-3.8,x.add(Ce,Je,qe);for(const et of[-.18,.18]){const Re=new V(new it(.06,.03,.52,8),c);Re.rotation.x=Math.PI/2,Re.position.set(et,4.15,5.15),x.add(Re)}for(const et of[-1.42,1.42]){const Re=new V(new it(.025,.025,11.2,6),h);Re.rotation.x=Math.PI/2,Re.position.set(et,2.02,-3),x.add(Re);for(let Be=-8.2;Be<=2.2;Be+=2){const _e=new V(new it(.022,.022,.92,6),h);_e.position.set(et,1.56,Be),x.add(_e)}}const Pe=new V(new it(1.05,1.48,.68,4),s);Pe.rotation.y=Math.PI/4,Pe.position.set(0,.56,17.8*.5+.35),x.add(Pe);const D=new V(new it(.16,.16,.14,12),g);D.rotation.x=Math.PI/2,D.position.set(0,3.84,6.26),x.add(D)}else{const N=new V(new ie(2.96,3,w),n);if(N.position.y=2.48,N.castShadow=!0,N.receiveShadow=!0,x.add(N),e.id==="whoosh"){const $=new ks(1.66,5.4,20);$.rotateX(Math.PI/2),$.scale(.92,.85,1);const se=new V($,n);se.position.set(0,2.08,w*.5+2.45),se.castShadow=!0,x.add(se)}else{const $=new V(new ie(2.88,1.5,1.3),s);$.position.set(0,1.78,w*.5+.6);const se=new V(new it(1.1,1.45,.65,4),a);se.rotation.y=Math.PI/4,se.position.set(0,.55,w*.5+1.15),x.add($,se)}const U=new V(new ie(3.02,.44,w+.05),s);U.position.y=1.66;const z=new V(new ie(3.02,.22,w+.05),r);z.position.y=1.32;const Y=new V(new ie(2.48,.96,.14),u);Y.position.set(0,3.12,w*.5+.05);const W=new V(new ie(2.74,.68,w+.9),a);if(W.position.y=.74,x.add(U,z,Y,W),e.motorType==="diesel"){for(const se of[-1.49,1.49]){const he=new V(new ie(.06,1.05,5.6),d);he.position.set(se,2.86,-1.6),x.add(he)}const $=new V(new it(.25,.3,.42,10),a);$.position.set(0,4.32,e.id==="cc205"?-.6:-1.8),x.add($)}const Z=new V(new ie(1.95,.36,7.8),a);Z.position.set(0,4.14,-1.2),x.add(Z);for(const $ of[-.24,0,.24]){const se=new V(new it(.06,.03,.5,8),c);se.rotation.x=Math.PI/2,se.position.set($,4.18,w*.5-2.2),x.add(se)}if(e.motorType!=="diesel"){const $=new Ye;$.position.set(0,4.02,-3.2);for(const ne of[-.55,.55]){const de=new V(new it(.08,.1,.26,8),f);de.position.set(ne,.12,0),$.add(de)}const se=new V(new ie(1.3,.1,.8),a);se.position.y=.24;const he=new V(new ie(.12,.95,.1),c);he.position.set(0,.62,-.35),he.rotation.x=-.62;const ve=new V(new ie(.09,1,.09),c);ve.position.set(0,1.15,-.35),ve.rotation.x=.64;const X=new V(new ie(1.72,.07,.24),c);X.position.set(0,1.46,0),$.add(se,he,ve,X),x.add($)}}const E=e.motorType==="diesel"?[-6,-4.5,-3]:[-5.5,-3.4],C=e.motorType==="diesel"?[3,4.5,6]:[3.4,5.5];x.add(this.buildBogie(c,a,l,E,m),this.buildBogie(c,a,l,C,m));for(const N of[-(w*.5+.55),w*.5+(e.id==="whoosh"?2.4:.9)]){const U=new V(p,a);U.position.set(0,.82,N),x.add(U)}const A=new ks(2.6,26,16,1,!0);A.rotateX(-Math.PI/2),A.translate(0,0,13);const b=new Gt({color:16774348,transparent:!0,opacity:0,blending:Ws,depthWrite:!1,side:Ht}),S=e.id==="whoosh"?w*.5+2.6:e.id==="cc201"?8.65:w*.5+1.2,L=e.id==="cc201"?.68:.85;for(const N of[-L,L]){const U=new V(new it(.19,.19,.16,12),g);U.rotation.x=Math.PI/2,U.position.set(N,1.62,S),x.add(U);const z=new V(A,b);z.position.copy(U.position),y.add(z),this.headlightCones.push(b)}this.builtInLocoMesh=x,y.add(x),this.customLocoMesh&&(x.visible=!1,y.add(this.customLocoMesh)),t.add(y),this.locoMesh=y,this.coachMeshes=[];const B=e.id==="cc205"?13.5:17.5;this.carSpacing=B+1.1;const k=new ye({map:this.texCoachInterior,emissiveMap:this.texCoachInterior,emissive:16765565,emissiveIntensity:.35,roughness:.8});this.coachInteriorMats.push(k);for(let N=0;N<e.cars;N++){const U=new Ye,z=N===e.cars-1;if(e.id==="cc205"){const Z=new V(new ie(2.8,2.35,B),a);Z.position.y=2.1,Z.castShadow=!0;const $=new V(new ie(2.45,.65,B-1.2),new ye({color:724500,roughness:.95}));$.position.y=3.35;const se=new V(new ie(2.85,.28,B),s);se.position.y=1.45,U.add(Z,$,se)}else{const he=B*.5-6.46,ve=(5.8-1.32*.5)*2,X=(Pe,D,et)=>{const Re=new V(new ie(2.92,2.95,D),n);Re.position.set(0,2.42,Pe),Re.castShadow=!0,Re.receiveShadow=!0;const Be=new V(new ie(2.92+.05,.4,D+.01),s);Be.position.set(0,1.62,Pe);const _e=new V(new ie(2.92+.05,.18,D+.01),r);if(_e.position.set(0,1.32,Pe),U.add(Re,Be,_e),et){const tt=new V(new ie(2.98,.85,D-.6),this.coachWindowMat);tt.position.set(0,2.75,Pe),U.add(tt)}};X(0,ve,!0),X(5.8+1.32*.5+he*.5,he,!1),X(-(5.8+1.32*.5+he*.5),he,!1);const ne=new V(new ie(2.92+.02,.58,B),n);ne.position.y=3.62;const de=new V(new ie(2.92+.02,.24,B),a);de.position.y=1.06,U.add(ne,de);const oe=new V(new ie(1.7,.26,4.2),a);oe.position.set(0,4.02,0),U.add(oe);const xe=1.32*.5,Oe=new ie(.08,2.18,xe),Ce=new ie(.095,.4,xe),Je=new ie(.1,.78,xe*.64);for(const Pe of[-5.8,5.8]){const D=new V(new ie(2.6399999999999997,2.22,1.36),k);D.position.set(0,2.24,Pe),U.add(D);for(const et of[-1,1]){const Re=et*1.44,Be=M=>{const O=new Ye,j=new V(Oe,n),ee=new V(Ce,s);ee.position.y=-.62;const Q=new V(Je,u);return Q.position.y=.42,O.add(j,ee,Q),O.position.set(Re,2.24,M),U.add(O),O},_e=Pe-xe*.5,tt=Pe+xe*.5,Le=Be(_e),P=Be(tt);this.coachDoorPairs.push({leftMesh:Le,rightMesh:P,leftBaseZ:_e,rightBaseZ:tt,slideDist:.58})}}const qe=new V(new ie(1.55,2.35,.75),o);if(qe.position.set(0,2.25,B*.5+.34),U.add(qe),!z){const Pe=qe.clone();Pe.position.z=-(B*.5+.34),U.add(Pe)}}const Y=new V(new ie(2.5,.55,B),a);Y.position.y=.72,U.add(Y);const W=B*.33;U.add(this.buildBogie(c,a,l,[-W-1,-W+1],m),this.buildBogie(c,a,l,[W-1,W+1],m));for(const Z of[B*.5+.42,-(B*.5+.42)]){const $=new V(p,a);$.position.set(0,.82,Z);const se=new V(_,o);se.position.set(.32,.62,Z),se.rotation.z=.25,U.add($,se)}if(z){const Z=-(B*.5+.06);for(const se of[-.95,.95]){const he=new V(new it(.18,.18,.1,12),a);he.rotation.x=Math.PI/2,he.position.set(se,1.52,Z);const ve=new V(new it(.13,.13,.12,12),v);ve.rotation.x=Math.PI/2,ve.position.set(se,1.52,Z-.02),U.add(he,ve)}const $=new V(new di(.13,10,10),v);$.position.set(0,3.42,Z-.04),U.add($)}t.add(U),this.coachMeshes.push(U)}}async loadCustomLocomotiveFile(e){const t=await this.assets.loadCustomGLB(e,18.2);return this.customLocoMesh&&this.locoMesh&&this.locoMesh.remove(this.customLocoMesh),this.customLocoMesh=t,this.customLocoName=e.name,this.locoMesh&&(this.builtInLocoMesh&&(this.builtInLocoMesh.visible=!1),this.locoMesh.add(t)),e.name}clearCustomLocomotive(){this.customLocoMesh&&this.locoMesh&&this.locoMesh.remove(this.customLocoMesh),this.customLocoMesh=null,this.customLocoName=null,this.builtInLocoMesh&&(this.builtInLocoMesh.visible=!0)}buildCabInterior(e){const t=new Ye;this.cabGroup=t,this.scene.add(t);const n=new ye({color:1778222,roughness:.62,metalness:.28}),s=new ye({color:1251620,roughness:.66,metalness:.32}),r=new ye({color:725019,roughness:.48,metalness:.45}),a=new ye({color:329484,roughness:.7}),o=new ye({color:14212841,metalness:.9,roughness:.16}),c=new V(new ie(2.35,.56,1.06),n);c.position.set(0,-.78,-.95),c.rotation.x=.22;const l=new V(new ie(1.18,.16,.42),r);l.position.set(0,-.37,-1.04),l.rotation.x=.18,t.add(c,l);const h=new V(new ie(.72,.58,1.25),s);h.position.set(-1.26,-.76,-.62),h.rotation.set(.12,.36,-.05);const d=new V(new ie(.72,.58,1.25),s);d.position.set(1.26,-.76,-.62),d.rotation.set(.12,-.36,.05);const u=new V(new ie(.24,.16,.32),r);u.position.set(-1.14,-.44,-.68),u.rotation.y=.36;const f=new V(new ie(.28,.12,.42),r);f.position.set(1.12,-.46,-.66),f.rotation.y=-.36,t.add(h,d,u,f);const g=new V(new ie(.16,1.85,.16),r);g.position.set(-1.26,.1,-1.25);const v=new V(new ie(.16,1.85,.16),r);v.position.set(1.26,.1,-1.25);const m=new V(new ie(2.78,.22,.36),r);m.position.set(0,.92,-1.15),t.add(g,v,m);for(const Z of[-1.14,1.14]){const $=new V(new it(.018,.018,.55,8),o);$.position.set(Z,.08,-1.18),t.add($)}if(e.cabStyle==="classic"||e.cabStyle==="freight"){const Z=new V(new ie(.05,1.78,.08),r);Z.position.set(0,.1,-1.28),t.add(Z)}const p=(Z,$)=>{const se=new V(new ie(.11,.04,.32),r);se.position.set(Z,-.5,$);const he=new V(new ie(.032,.045,.25),a);he.position.set(Z,-.495,$),t.add(se,he)};p(-.84,-.82),this.cabReverserPivot=new Ye,this.cabReverserPivot.position.set(-.84,-.49,-.82);const _=new V(new it(.014,.014,.18,10),o);_.position.y=.09;const y=new V(new ie(.09,.035,.045),new ye({color:16096779,roughness:.3}));y.position.y=.18,this.cabReverserPivot.add(_,y),t.add(this.cabReverserPivot),p(-.56,-.82),this.cabThrottlePivot=new Ye,this.cabThrottlePivot.position.set(-.56,-.49,-.82);const x=new V(new it(.018,.018,.24,10),o);x.position.y=.12;const w=new V(new it(.032,.032,.14,12),new ye({color:2450411,roughness:.3}));w.rotation.z=Math.PI/2,w.position.y=.24,this.cabThrottlePivot.add(x,w),t.add(this.cabThrottlePivot),p(.56,-.82),this.cabBrakePivot=new Ye,this.cabBrakePivot.position.set(.56,-.49,-.82);const E=new V(new it(.018,.018,.24,10),o);E.position.y=.12;const C=new V(new it(.032,.032,.14,12),new ye({color:14427686,roughness:.3}));C.rotation.z=Math.PI/2,C.position.y=.24,this.cabBrakePivot.add(E,C),t.add(this.cabBrakePivot);const A=new Ye;A.position.set(0,-.34,-.97),A.rotation.x=-.58;const b=new V(new ie(.66,.095,.025),r);A.add(b);const S=new V(new Zt(.62,.042),new Gt({map:this.texCabLegend}));S.position.set(0,-.022,.015),A.add(S);const L=[{key:"sifa",hex:16096779},{key:"slip",hex:16347926},{key:"ebrake",hex:15680580},{key:"doors",hex:1096065},{key:"highbeam",hex:3900150}];this.cabLedMats={};const B=new di(.016,10,10),k=new it(.021,.021,.012,10);k.rotateX(Math.PI/2),L.forEach((Z,$)=>{const se=-.248+$*.124,he=new V(k,a);he.position.set(se,.022,.014);const ve=new ye({color:Z.hex,emissive:Z.hex,emissiveIntensity:.08,roughness:.2}),X=new V(B,ve);X.position.set(se,.022,.019),A.add(he,X),this.cabLedMats[Z.key]=ve}),t.add(A);const N=new V(new ie(.68,.34,.04),r);N.position.set(0,-.49,-.88),N.rotation.x=-.68;const U=new V(new Zt(.62,.3),new Gt({map:this.cabScreenTex}));U.position.set(0,-.474,-.865),U.rotation.x=-.68,t.add(N,U),this.windshieldMat=new Gt({map:this.windshieldTex,transparent:!0,opacity:.92,depthWrite:!1});const z=new V(new Zt(2.44,1.38),this.windshieldMat);z.position.set(0,.18,-1.29),z.renderOrder=4,t.add(z),this.clearWindshieldCanvas(!1),this.cabWipers=[];const Y=new ye({color:593174,roughness:.4});for(const Z of[-.46,.46]){const $=new Ye;$.position.set(Z,-.46,-1.32);const se=new V(new ie(.024,.88,.02),Y);se.position.y=.44,$.add(se),t.add($),this.cabWipers.push($)}const W=new Mc(9684477,.38,3.4);W.position.set(0,.4,-.5),t.add(W)}clearWindshieldCanvas(e){const t=this.windshieldCtx;t.clearRect(0,0,512,256);const n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,e?"rgba(148,184,218,0.16)":"rgba(186,216,245,0.09)"),n.addColorStop(.25,"rgba(186,216,245,0.02)"),n.addColorStop(1,"rgba(15,23,42,0.03)"),t.fillStyle=n,t.fillRect(0,0,512,256),this.windshieldTex.needsUpdate=!0}updateCabWindshield(e,t,n){if(!(e.weather==="rain"&&!e.inTunnel)){this.windshieldDrops.length>0&&(this.windshieldDrops=[],this.clearWindshieldCanvas(!1)),this.prevWiperAng=n;return}if(this.windshieldAccum+=t,this.windshieldAccum<.04)return;const r=this.windshieldAccum;this.windshieldAccum=0;const a=Math.min(10,Math.floor(4+Math.abs(e.speedKmh||0)*.04));for(let v=0;v<a&&this.windshieldDrops.length<185;v++)this.windshieldDrops.push({x:Math.random()*512,y:Math.random()*210,r:1.5+Math.random()*2.8,vy:18+Math.random()*42+Math.abs(e.speedKmh||0)*.35,len:4+Math.random()*14});const o=[160,352],c=250,l=Math.min(this.prevWiperAng,n)-.06,h=Math.max(this.prevWiperAng,n)+.06,d=!!e.wipersOn,u=[];for(let v=0;v<this.windshieldDrops.length;v++){const m=this.windshieldDrops[v];if(m.y+=m.vy*r,m.x+=(Math.random()-.5)*4*r,m.y>260)continue;let p=!1;if(d)for(const _ of o){const y=m.x-_,x=c-m.y,w=Math.hypot(y,x);if(w>14&&w<178){const E=Math.atan2(-y,x);if(E>=l&&E<=h){p=!0;break}}}p||u.push(m)}this.windshieldDrops=u,this.prevWiperAng=n;const f=this.windshieldCtx;f.clearRect(0,0,512,256);const g=f.createLinearGradient(0,0,0,256);if(g.addColorStop(0,"rgba(148,184,218,0.16)"),g.addColorStop(.5,"rgba(186,216,245,0.04)"),g.addColorStop(1,"rgba(15,23,42,0.06)"),f.fillStyle=g,f.fillRect(0,0,512,256),d){f.strokeStyle="rgba(203,213,225,0.14)",f.lineWidth=2;for(const v of o)f.beginPath(),f.arc(v,c,174,-Math.PI*.5-.72,-Math.PI*.5+.72),f.stroke()}f.strokeStyle="rgba(219,234,254,0.34)",f.fillStyle="rgba(226,240,255,0.52)";for(let v=0;v<u.length;v++){const m=u[v];f.lineWidth=Math.max(1,m.r*.55),f.beginPath(),f.moveTo(m.x,m.y-m.len),f.lineTo(m.x,m.y),f.stroke(),f.beginPath(),f.arc(m.x,m.y,m.r*.65,0,Math.PI*2),f.fill()}this.windshieldTex.needsUpdate=!0}updateLiveCabScreen(e){const t=this.cabScreenCtx,n=640,s=320;t.fillStyle="#060c18",t.fillRect(0,0,n,s),t.strokeStyle="#1e3a5f",t.lineWidth=4,t.strokeRect(4,4,n-8,s-8),t.fillStyle="#0f1c33",t.fillRect(8,8,n-16,36),t.fillStyle="#94a3b8",t.font="800 18px ui-monospace, monospace",t.textAlign="left";const r=e.train&&e.train.code?e.train.code:"LOCO",a=e.reverser>0?"F":e.reverser<0?"R":"N";t.fillText(`${r}  •  REV [${a}]`,20,32),t.textAlign="right";const o=e.train&&e.train.id==="cc205",c=e.passengers!==void 0?Math.round(e.passengers):0;t.fillStyle=o?"#fbbf24":"#34d399",t.fillText(o?`KARGO ${e.train.massTons}t`:`PNP: ${c}`,n-20,32);const l=e.speedKmh>e.currentLimit+3;t.fillStyle=l?"#ef4444":"#38bdf8",t.font="900 94px ui-monospace, monospace",t.textAlign="center",t.fillText(String(Math.round(Math.abs(e.speedKmh||0))),160,152),t.fillStyle="#94a3b8",t.font="800 21px system-ui, sans-serif",t.fillText(`KM/J   (MAX ${e.currentLimit})`,160,188);const h=e.train&&e.train.motorType!=="diesel",d=Math.max(0,Math.min(100,e.fuelPct!==void 0?e.fuelPct:100)),u=h?`ENERGI ${Math.round(d)}%`:`BBM ${Math.round(d)}%`;t.textAlign="left",t.fillStyle=d<20?"#ef4444":h?"#38bdf8":"#fbbf24",t.font="800 18px ui-monospace, monospace",t.fillText(u,26,224),t.fillStyle="#1e293b",t.fillRect(26,232,265,16),t.fillStyle=d<20?"#ef4444":h?"#0ea5e9":"#f59e0b",t.fillRect(26,232,d/100*265,16),t.textAlign="left",t.fillStyle="#cbd5e1",t.font="800 20px ui-monospace, monospace",t.fillText(`GAS N${e.throttle}`,335,82),t.fillStyle="#1e293b",t.fillRect(335,90,275,20),t.fillStyle="#2563eb",t.fillRect(335,90,(e.throttle||0)/8*275,20);const f=e.brakeBar||0,g=e.mainResBar!==void 0?e.mainResBar:8.4;t.fillStyle=e.eBrake?"#f87171":"#cbd5e1",t.fillText(e.eBrake?`REM DARURAT (${f.toFixed(1)} BAR)`:`REM ${f.toFixed(1)} BAR`,335,146),t.fillStyle="#1e293b",t.fillRect(335,154,275,20),t.fillStyle="#ef4444",t.fillRect(335,154,Math.min(1,f/5)*275,20),t.fillStyle="#94a3b8",t.font="700 18px ui-monospace, monospace";const v=h&&e.regenKwh?`  •  REGEN +${e.regenKwh.toFixed(1)}kWh`:"";t.fillText(`MR ${g.toFixed(1)} BAR${v}`,335,204),e.sifaAlertActive?(t.fillStyle="#f59e0b",t.fillRect(335,218,128,30),t.fillStyle="#0f172a",t.font="900 18px system-ui, sans-serif",t.fillText("! SIFA [Q]",348,239)):e.wheelSlip?(t.fillStyle="#f97316",t.fillRect(335,218,145,30),t.fillStyle="#0f172a",t.font="900 18px system-ui, sans-serif",t.fillText("! SLIP [X]",348,239)):e.doorsOpen&&(t.fillStyle="#10b981",t.fillRect(335,218,155,30),t.fillStyle="#052e16",t.font="900 18px system-ui, sans-serif",t.fillText("PINTU BUKA",348,239)),t.fillStyle="#0b1426",t.fillRect(8,264,n-16,48);const m=e.signals?e.signals.find(x=>x.distM>e.distM-5):null,p=m?m.aspect:"GREEN",_=m?Math.max(0,Math.round(m.distM-e.distM)):0;t.fillStyle=p==="RED"?"#ef4444":p==="YELLOW"?"#f59e0b":"#10b981",t.beginPath(),t.arc(38,288,13,0,Math.PI*2),t.fill(),t.fillStyle="#f8fafc",t.font="800 21px system-ui, sans-serif",t.textAlign="left";const y=p==="RED"?`MERAH (${_}m)`:p==="YELLOW"?`KUNING (${_}m)`:"AMAN";t.fillText(`SINYAL: ${y}`,64,295),t.textAlign="right",t.fillStyle="#cbd5e1",t.fillText(`GRADIEN: ${(e.currentGrade||0).toFixed(1)}%`,n-22,295),this.cabScreenTex.needsUpdate=!0}buildAiTrains(e){const t=new ye({color:1976635,roughness:.5}),n=new ye({color:16776171,emissive:16707722,emissiveIntensity:3.5});for(const s of e){const r=new Ye,a=new $t({color:s.colorHex,metalness:.35,roughness:.3,clearcoat:.65}),o=new ye({color:s.accentHex,roughness:.4});for(let c=0;c<4;c++){const l=-c*17.5,h=new V(new ie(2.9,3,16.5),a);h.position.set(0,2.4,l);const d=new V(new ie(2.95,.45,16.5),o);d.position.set(0,1.6,l);const u=new V(new ie(2.5,.6,16.5),t);u.position.set(0,.72,l),r.add(h,d,u)}for(const c of[-.8,.8]){const l=new V(new di(.22,8,8),n);l.position.set(c,1.7,8.35),r.add(l)}this.routeGroup.add(r),this.aiMeshes.push({ai:s,mesh:r})}}updateAndRender(e,t){if(!this.spline||!this.locoMesh)return;const n=ut(this.spline,e.distM),s=Math.floor(e.distM/20);if(s!==this.lastSleeperBucket&&this.sleeperInst){this.lastSleeperBucket=s;const u=this._tmpDummy,f=Math.max(-180,s*20-80);for(let g=0;g<this.sleeperCount;g++)_t(u,ut(this.spline,f+g*.95),0,.03),u.updateMatrix(),this.sleeperInst.setMatrixAt(g,u.matrix);this.sleeperInst.instanceMatrix.needsUpdate=!0}const r=Math.sin(e.elapsedSec*31)*(e.cabShake||0)*.016;_t(this.locoMesh,n,0,r,!1),this.locoMesh.visible=e.camera!=="cab";const a=(e.speedMs||0)*t/.47;for(let u=0;u<this.wheelMeshes.length;u++)this.wheelMeshes[u].rotation.x+=a;for(let u=0;u<this.coachMeshes.length;u++)_t(this.coachMeshes[u],ut(this.spline,e.distM-(u+1)*this.carSpacing),0,0,!1);const o=e.doorsOpen?1:0;if(Math.abs(this.doorOpenProgress-o)>.001){this.doorOpenProgress+=(o-this.doorOpenProgress)*Math.min(1,t*4.5),Math.abs(this.doorOpenProgress-o)<.002&&(this.doorOpenProgress=o);const u=this.doorOpenProgress*this.doorOpenProgress*(3-2*this.doorOpenProgress);for(let g=0;g<this.coachDoorPairs.length;g++){const v=this.coachDoorPairs[g];v.leftMesh.position.z=v.leftBaseZ-v.slideDist*u,v.rightMesh.position.z=v.rightBaseZ+v.slideDist*u}const f=.35+u*1.65;for(let g=0;g<this.coachInteriorMats.length;g++)this.coachInteriorMats[g].emissiveIntensity=f}this.updateStationClockTexture(e.elapsedSec||0),this.particles.update(e,n,t);for(const u of this.aiMeshes)_t(u.mesh,ut(this.spline,u.ai.distM),Rt,0,!0);for(const u of this.signalMeshes){const f=u.sig.aspect;u.redMat.emissiveIntensity=f==="RED"?4.2:.06,u.yelMat.emissiveIntensity=f==="YELLOW"?4.2:.06,u.grnMat.emissiveIntensity=f==="GREEN"?3.8:.06}const c=Math.floor(e.elapsedSec*5)%2===0;for(const u of this.crossingObjects){const f=u.distM-e.distM,g=f<550&&f>-65,v=g?0:1.25;for(const m of u.arms)m.pivot.rotation.z+=(m.dir*v-m.pivot.rotation.z)*Math.min(1,t*3.5);u.beacons.forEach((m,p)=>{m.emissiveIntensity=g?(p===0?c:!c)?4.2:.15:.1})}this.sunLight.intensity=this.baseSunIntensity*(e.inTunnel?.04:1),this.hemiLight.intensity=this.baseHemiIntensity*(e.inTunnel?.18:1),this.sunDir&&(this.sunLight.position.set(n.x+this.sunDir.x*110,n.y+Math.max(25,this.sunDir.y*110),n.z+this.sunDir.z*110),this.sunLight.target.position.set(n.x,n.y,n.z));const l=e.inTunnel||e.timeOfDay==="night"||e.timeOfDay==="sunset"||e.weather==="fog";this.headlightSpot.intensity=e.headlights===2?l?210:40:e.headlights===1?l?85:18:0,this.headlightSpot.position.set(n.x+n.tx*9.5,n.y+2.3,n.z+n.tz*9.5),this.headlightSpot.target.position.set(n.x+n.tx*72,n.y+n.ty*72+.5,n.z+n.tz*72);const h=e.headlights>0&&l?e.headlights===2?.13:.07:0;this.headlightCones.forEach(u=>{u.opacity=h}),this._lastCameraMode!==e.camera&&(this._lastCameraMode=e.camera,this.resetCameraLook());const d=Math.min(1,t*10);if(this.camYaw+=(this.camYawTarget-this.camYaw)*d,this.camPitch+=(this.camPitchTarget-this.camPitch)*d,this.camZoom+=(this.camZoomTarget-this.camZoom)*d,e.camera==="cab"){const u=Ln.clamp(this.baseFov+this.camZoom*20,38,78);Math.abs(this.camera.fov-u)>.05&&(this.camera.fov=u,this.camera.updateProjectionMatrix()),this._cabAnchor.position.set(n.x+n.tx*8.4,n.y+3.25+r,n.z+n.tz*8.4);const f=ut(this.spline,e.distM+55);this._cabAnchor.lookAt(f.x,f.y+2.45,f.z),this.cabGroup.visible=!0,this.cabGroup.position.copy(this._cabAnchor.position),this.cabGroup.quaternion.copy(this._cabAnchor.quaternion),this.camera.position.copy(this._cabAnchor.position),this._lookEuler.set(this.camPitch,this.camYaw,0,"YXZ"),this._lookQuat.setFromEuler(this._lookEuler),this.camera.quaternion.copy(this._cabAnchor.quaternion).multiply(this._lookQuat);const g=.55-(e.throttle||0)/8*1.15,v=.55-(e.eBrake?1:(e.brakeCmd||0)/100)*1.15,m=e.reverser>0?-.42:e.reverser<0?.42:0,p=Math.min(1,t*12);this.cabThrottleAngle+=(g-this.cabThrottleAngle)*p,this.cabBrakeAngle+=(v-this.cabBrakeAngle)*p,this.cabReverserAngle+=(m-this.cabReverserAngle)*p,this.cabThrottlePivot.rotation.x=this.cabThrottleAngle,this.cabBrakePivot.rotation.x=this.cabBrakeAngle,this.cabReverserPivot&&(this.cabReverserPivot.rotation.x=this.cabReverserAngle);const _=e.sifaAlertActive&&Math.floor(e.elapsedSec*7)%2===0;this.cabLedMats.sifa&&(this.cabLedMats.sifa.emissiveIntensity=_?4.8:e.sifaAlertActive?.9:.06),this.cabLedMats.slip&&(this.cabLedMats.slip.emissiveIntensity=e.wheelSlip?4.5:.06),this.cabLedMats.ebrake&&(this.cabLedMats.ebrake.emissiveIntensity=e.eBrake?4.8:.06),this.cabLedMats.doors&&(this.cabLedMats.doors.emissiveIntensity=e.doorsOpen?4:.06),this.cabLedMats.highbeam&&(this.cabLedMats.highbeam.emissiveIntensity=e.headlights===2?4.2:e.headlights===1?1.1:.05);const y=e.wipersOn?Math.sin(e.wiperPhase)*.72:-.68;this.cabWipers.forEach(w=>{w.rotation.z=y}),this.updateCabWindshield(e,t,y);const x=performance.now();x-this.lastCabDraw>120&&(this.lastCabDraw=x,this.updateLiveCabScreen(e))}else{Math.abs(this.camera.fov-this.baseFov)>.05&&(this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()),this.cabGroup.visible=!1;const u=this._tmpTargetPos,f=this._tmpTargetLook;if(e.camera==="chase"){const g=ut(this.spline,e.distM-24);u.set(g.x+g.rx*5.2,g.y+7.2,g.z+g.rz*5.2),f.set(n.x+n.tx*16,n.y+2.5,n.z+n.tz*16)}else if(e.camera==="side"){const g=ut(this.spline,e.distM+22);u.set(g.x+g.rx*13.5,g.y+3.4,g.z+g.rz*13.5),f.set(n.x-n.tx*8,n.y+2.4,n.z-n.tz*8)}else{const g=ut(this.spline,e.distM-36);u.set(g.x+g.rx*34,g.y+24,g.z+g.rz*34),f.set(n.x+n.tx*12,n.y+2,n.z+n.tz*12)}if(Math.abs(this.camYaw)>5e-4||Math.abs(this.camPitch)>5e-4||Math.abs(this.camZoom)>5e-4){const g=this._tmpOffset.subVectors(u,f),v=Ln.clamp(Math.pow(1.55,this.camZoom),.45,2.4);if(g.multiplyScalar(v),Math.abs(this.camYaw)>5e-4){const m=Math.cos(this.camYaw),p=Math.sin(this.camYaw),_=g.x,y=g.z;g.x=_*m-y*p,g.z=_*p+y*m}if(Math.abs(this.camPitch)>5e-4){const m=Math.hypot(g.x,g.z)||.001,p=Math.atan2(g.y,m),_=Ln.clamp(p+this.camPitch,.04,1.38),y=g.length(),x=Math.cos(_)*y;g.x=g.x/m*x,g.z=g.z/m*x,g.y=Math.sin(_)*y}u.copy(f).add(g),u.y=Math.max(n.y+1.15,u.y)}if(!this.camInitialized)this.camPosLerp.copy(u),this.camLookLerp.copy(f),this.camInitialized=!0;else{const g=Math.min(1,t*6.5);this.camPosLerp.lerp(u,g),this.camLookLerp.lerp(f,g)}this.camera.position.copy(this.camPosLerp),this.camera.lookAt(this.camLookLerp)}if(this.sky.position.copy(this.camera.position),e.weather==="rain"&&!e.inTunnel){this.rainSystem.visible=!0;const u=this.rainSystem.geometry.attributes.position.array,f=this.rainOffsets,g=this.camera.position.x,v=this.camera.position.y,m=this.camera.position.z,p=t*24;for(let _=0;_<f.length/3;_++){f[_*3+1]-=p,f[_*3+1]<-4&&(f[_*3+1]=20);const y=g+f[_*3],x=v+f[_*3+1],w=m+f[_*3+2],E=_*6;u[E]=y,u[E+1]=x,u[E+2]=w,u[E+3]=y-.15,u[E+4]=x-1.1,u[E+5]=w+(e.speedMs||0)*.03}this.rainSystem.geometry.attributes.position.needsUpdate=!0}else this.rainSystem.visible=!1;this.useBloom?this.composer.render():this.renderer.render(this.scene,this.camera)}disposeGroup(e){if(!e)return;this.scene.remove(e);const t=new Set([this.texPlatform,this.texTunnel,this.texBuildingDay,this.texBuildingNight,this.texLocoGrille,this.texCoachInterior,this.texCabLegend,this.cabScreenTex,this.stationClockTex,this.windshieldTex]);e.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(r=>{r.map&&!t.has(r.map)&&r.map.isCanvasTexture&&r.map.dispose(),r.dispose()})})}}const re=new Ld,yn=document.getElementById("game-canvas"),Pi=document.getElementById("radar-canvas"),ft=Pi.getContext("2d"),Wo=document.getElementById("speedo-canvas"),Mt=Wo.getContext("2d");let Fe=null;try{Fe=new kx(yn)}catch(i){console.error("WebGL2 init error:",i)}const Gs=[{id:"cab",label:"🎥 Kabin 3D"},{id:"chase",label:"🎥 Chase 3D"},{id:"side",label:"🎥 Sinematik"},{id:"drone",label:"🎥 Drone 3D"}],Hs=[{id:"ultra",label:"✨ Ultra"},{id:"high",label:"⚡ High"},{id:"medium",label:"🪶 Medium"}],R=Ed();let En=!1,rn=!1,Ka=!1;function pn(i,e=0,t="info"){const n=document.getElementById("toast-container"),s=document.createElement("div"),r=t==="success"?"rgba(6,78,59,0.92);border:1px solid rgba(52,211,153,0.6);color:#d1fae5":t==="danger"?"rgba(127,29,29,0.94);border:1px solid rgba(248,113,113,0.7);color:#fee2e2":t==="warn"?"rgba(120,53,15,0.92);border:1px solid rgba(251,191,36,0.7);color:#fef3c7":"rgba(15,23,42,0.92);border:1px solid rgba(255,255,255,0.2);color:#f8fafc",a=e>0?`<span style="padding:2px 6px;border-radius:5px;background:#10b981;color:#052e16;font-weight:900">+${e}</span>`:e<0?`<span style="padding:2px 6px;border-radius:5px;background:#ef4444;color:#fff;font-weight:900">${e}</span>`:"";for(s.className="toast-item",s.style.cssText=`background:${r}`,s.innerHTML=`<span>${i}</span>${a}`,n.appendChild(s);n.children.length>3;)n.removeChild(n.firstChild);setTimeout(()=>{s.style.opacity="0",s.style.transform="translateY(-6px)",setTimeout(()=>s.remove(),320)},4200)}const Ec={onEvent(i,e,t){pn(i,e,t)},onToast(i,e,t){pn(i,e,t)},onChime(i){re.playChime(i)},onBrakeHiss(i){re.playBrakeHiss(i)},onPA(i){re.announcePA(i,{chime:!1})},onTunnelTransition(i,e){re.playTunnelBoom(e)},onEnvChange(i,e){Fe&&Fe.applyEnvironment(i,e),Ze()},onFinish(){zx()}};function dn(){Cd(R,Ec)}function $a(){Rd(R,Ec)&&(re.playSwitchClick("toggle"),Ze(),En&&ia())}function ps(){const i=document.getElementById("viewport-wrap"),e=i.clientWidth||800,t=i.clientHeight||480;Fe&&Fe.resize(e,t);const n=Math.min(window.devicePixelRatio||1,2),s=Pi.clientWidth||500,r=Pi.clientHeight||34;Pi.width=Math.floor(s*n),Pi.height=Math.floor(r*n),ft.setTransform(n,0,0,n,0,0)}function na(i){rn=!!i,["hud-top","cab-console","radar-strip","toast-container","alert-overlay"].forEach(t=>{document.getElementById(t).classList.toggle("hidden",rn)}),rn?(document.getElementById("station-banner").classList.add("hidden"),document.getElementById("timetable-drawer").classList.add("hidden")):En&&document.getElementById("timetable-drawer").classList.remove("hidden"),document.getElementById("btn-exit-photo").classList.toggle("hidden",!rn),ps(),requestAnimationFrame(ps)}function Ya(){R.running&&(re.playSwitchClick("button"),na(!rn),rn||pn("HUD ditampilkan kembali",0,"info"))}function Is(i){if(!R.running)return;const e=typeof i=="boolean"?i:!En;e&&rn&&na(!1),En=e,document.getElementById("timetable-drawer").classList.toggle("hidden",!En),document.getElementById("btn-timetable").classList.toggle("btn-active",En),En&&ia()}function ia(){const i=document.getElementById("tt-route-title"),e=document.getElementById("tt-clock"),t=document.getElementById("tt-stops-summary"),n=document.getElementById("timetable-list"),s=Math.max(1,R.route.stations.length-1),r=R.stationLog.filter(a=>a.status==="done").length;i.textContent=`${R.route.name} (${R.train.code})`,e.textContent=ts(R.elapsedSec),t.textContent=`${r} / ${s} Stasiun`,n.innerHTML=R.stationLog.map(a=>{const o=a.idx===R.nextStationIdx&&a.status==="upcoming";let c="",l="Berikutnya",h="background:rgba(148,163,184,0.2);color:#cbd5e1";a.status==="origin"?(l="Asal",h="background:rgba(56,189,248,0.2);color:#38bdf8"):a.status==="boarding"?(c="tt-boarding",l="⏳ Boarding",h="background:rgba(245,158,11,0.28);color:#fde68a"):a.status==="done"?(c="tt-done",l="✓ Selesai",h="background:rgba(16,185,129,0.26);color:#6ee7b7"):a.status==="missed"?(c="tt-missed",l="✕ Terlewat",h="background:rgba(239,68,68,0.28);color:#fca5a5"):o?(c="tt-active",l="➜ Tujuan Berikutnya",h="background:rgba(56,189,248,0.28);color:#7dd3fc"):l="Terjadwal";const d=ts(a.schedSec),u=a.actualSec!==null?ts(a.actualSec):"—";let f=`KM ${(a.distM/1e3).toFixed(1)}`;if(a.status==="done"||a.status==="boarding"){const g=a.delaySec<=20?"Tepat":`+${a.delaySec}s`,v=a.stopErrorM!==null?` • ±${a.stopErrorM}m`:"",m=!R.train.isFreight&&(a.boarded||a.alighted)?` • -${a.alighted}/+${a.boarded}`:"";f+=` • ${g}${v}${m}`}else a.status==="origin"&&!R.train.isFreight&&(f+=` • Awal ${a.boarded} pnp`);return`
      <div class="tt-row ${c} tabular">
        <div class="panel-row">
          <div style="display:flex;align-items:center;gap:6px;min-width:0">
            <span class="mono" style="padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.1);font-size:10px;font-weight:800">${a.code}</span>
            <strong style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.name}</strong>
          </div>
          <span class="tt-status-badge" style="${h}">${l}</span>
        </div>
        <div class="panel-row" style="font-size:11px;color:var(--muted)">
          <span>${f}</span>
          <span class="mono">Jadwal <strong style="color:var(--fg)">${d}</strong> • Tiba <strong style="color:${a.actualSec!==null?"#34d399":"var(--muted)"}">${u}</strong></span>
        </div>
      </div>`}).join("")}async function Xo(i={}){if(Ka)return;Ka=!0;const e=document.getElementById("btn-start-game");e.textContent="⏳ Memuat HDRI & Tekstur PBR...",e.disabled=!0;try{const t={...i};t.scenarioId||(t.scenarioId=null,t.sifaEnabled=document.getElementById("opt-sifa").checked,t.dynamicEnv=document.getElementById("opt-dynamic-env").checked),wd(R,t),R.running=!1,R.paused=!0,re.stopHorn(),re.stopPA(),document.getElementById("opt-sifa").checked=R.sifaEnabled,document.getElementById("opt-dynamic-env").checked=R.dynamicEnv,rn=!1,En=!1,Fe&&(Fe.setQuality(R.quality),await Fe.buildRouteWorld(R.route,R.spline,R.signals,R.train,R.aiTrains,R.timeOfDay,R.weather),typeof Fe.resetCameraLook=="function"&&Fe.resetCameraLook()),document.getElementById("menu-overlay").classList.add("hidden"),document.getElementById("summary-overlay").classList.add("hidden"),document.getElementById("achievements-overlay").classList.add("hidden"),document.getElementById("modal-overlay").classList.add("hidden"),document.getElementById("btn-exit-photo").classList.add("hidden"),document.getElementById("timetable-drawer").classList.add("hidden"),document.getElementById("station-banner").classList.add("hidden"),document.getElementById("btn-timetable").classList.remove("btn-active"),document.getElementById("hud-top").classList.remove("hidden"),document.getElementById("cab-console").classList.remove("hidden"),document.getElementById("radar-strip").classList.remove("hidden"),document.getElementById("toast-container").classList.remove("hidden"),document.getElementById("alert-overlay").classList.remove("hidden"),document.getElementById("btn-resume-trip").classList.remove("hidden"),document.getElementById("btn-pause").textContent="⏸";const n=R.scenarioId?Zs.find(c=>c.id===R.scenarioId):null,s=document.getElementById("hud-scenario-badge");n?(s.textContent=`${n.icon} ${n.title}`,s.classList.remove("hidden")):s.classList.add("hidden"),R.running=!0,R.paused=!1,re.init(),re.setEnabled(document.getElementById("opt-sound").checked),re.setVoiceEnabled(document.getElementById("opt-pa").checked),re.stopPA(),re.lastClackDist=0,ps(),Ze(),ia(),dd(),ud(),qo=0,fd(performance.now());const r=Fe?Object.values(Fe.assets.loadedRealAssets).filter(Boolean).length:0,a=n?`Misi "${n.title}" dimulai! Berangkat dari ${R.route.stations[0].name} — lepas rem [A] & gas [W].`:r>0?`HDRI & PBR 1K aktif! Berangkat dari ${R.route.stations[0].name} — lepas rem [A] & gas [W].`:`Berangkat dari ${R.route.stations[0].name} — lepas rem [A] & naikkan gas [W]!`;pn(a,0,"info"),re.playChime("depart");const o=R.route.stations[1];!R.train.isFreight&&o&&re.announcePA(`Selamat datang di ${R.train.name}. Kereta segera diberangkatkan dari ${R.route.stations[0].name} menuju ${o.name}.`,{chime:!1})}finally{e.textContent="🚆 BERANGKATKAN KERETA 3D",e.disabled=!1,Ka=!1}}function zx(){re.stopHorn(),re.stopPA(),rn&&na(!1),En&&Is(!1);const i=Pd(R);document.getElementById("btn-resume-trip").classList.add("hidden"),re.update(R),Vs();const e=R.scenarioId?Zs.find(c=>c.id===R.scenarioId):null;document.getElementById("sum-route").textContent=e?`${e.icon} ${e.title} • ${R.route.name}`:`${R.route.name} • ${R.train.name}`;const t=document.getElementById("sum-grade");t.textContent=i.grade,t.style.background=i.gradeColor;const n=document.getElementById("sum-achievements");i.newlyUnlockedAchievements&&i.newlyUnlockedAchievements.length>0?(n.className="sum-ach-banner",n.innerHTML=`
      <div style="font-size:11px;font-weight:800;color:#fde68a;text-transform:uppercase">🏅 Medali Baru Terbuka (+${i.achBonusXp} XP)</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${i.newlyUnlockedAchievements.map(c=>`
          <span style="padding:3px 8px;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid rgba(251,191,36,0.45);font-size:12px;font-weight:700">
            ${c.icon} ${c.title} (+${c.xpReward} XP)
          </span>`).join("")}
      </div>`):(n.className="hidden",n.innerHTML="");const s=i.stats,r=R.train.isElectric?"Energi & Regen":"Sisa BBM Diesel",a=R.train.isElectric?`${s.fuelPct}% (+${s.regenKwh.toFixed(1)} kWh)`:`${s.fuelPct}%`,o=i.scenarioBonusXp>0?` <span style="font-size:11px;color:#fcd34d">(+${i.scenarioBonusXp} Misi)</span>`:"";document.getElementById("sum-stats").innerHTML=`
    <div class="card"><div style="font-size:11px;color:var(--muted)">Skor Total</div><strong style="font-size:18px;color:var(--sky)">${i.score.toLocaleString("id-ID")}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">XP Diperoleh</div><strong style="font-size:18px;color:var(--emerald)">+${i.xpGain} XP</strong>${o}</div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Jarak / Waktu</div><strong class="mono" style="font-size:14px">${s.distKm.toFixed(1)} km • ${ts(s.elapsedSec)}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Kenyamanan</div><strong style="font-size:15px">${s.comfort}%</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Kecepatan Maks</div><strong class="mono" style="font-size:15px">${s.maxSpeedKmh} km/j</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">${r}</div><strong class="mono" style="font-size:14px;color:#34d399">${a}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Stasiun Tepat Waktu</div><strong style="font-size:15px">${s.onTimeStops} / ${s.expectedStops}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Berhenti Sempurna</div><strong style="font-size:15px;color:#fcd34d">${s.perfectStops}× (≤6m)</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Pelanggaran Sinyal</div><strong style="font-size:15px;color:${s.spadCount>0?"#ef4444":"#10b981"}">${s.spadCount}</strong></div>
  `,document.getElementById("sum-events").innerHTML=R.eventsLog.slice(0,14).map(c=>{const l=c.delta>0?`<strong style="color:#10b981">+${c.delta}</strong>`:c.delta<0?`<strong style="color:#ef4444">${c.delta}</strong>`:"";return`<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0"><span class="mono" style="color:var(--muted)">${c.time}</span><span style="flex:1">${c.msg}</span>${l}</div>`}).join("")||"Perjalanan selesai.",document.getElementById("summary-overlay").classList.remove("hidden"),document.getElementById("station-banner").classList.add("hidden")}function dd(){if(rn)return;const i=Pi.clientWidth,e=Pi.clientHeight;if(!i||!e)return;ft.clearRect(0,0,i,e);const t=2500,n=e*.68;ft.beginPath(),ft.moveTo(0,n);let s=0;for(let r=0;r<=i;r+=8)s+=Yr(R.route,R.distM+r/i*t)*.08,ft.lineTo(r,Math.max(8,Math.min(e-6,n-s*2.5)));ft.strokeStyle="rgba(148,163,184,0.72)",ft.lineWidth=2,ft.stroke();for(const r of R.route.tunnels){const a=(r.startM-R.distM)/t*i,o=(r.endM-R.distM)/t*i;o>0&&a<i&&(ft.fillStyle="rgba(100,116,139,0.45)",ft.fillRect(Math.max(0,a),2,Math.min(i,o)-Math.max(0,a),e-4))}for(const r of R.route.crossings){const a=(r.distM-R.distM)/t*i;a>=0&&a<=i&&(ft.fillStyle="#facc15",ft.fillRect(a-1.5,4,3,e-8))}for(const r of R.signals){const a=(r.distM-R.distM)/t*i;a>=0&&a<=i&&(ft.fillStyle=r.aspect==="RED"?"#ef4444":r.aspect==="YELLOW"?"#f59e0b":"#10b981",ft.beginPath(),ft.arc(a,e*.3,4.5,0,Math.PI*2),ft.fill())}for(const r of R.route.stations){const a=(r.distM-R.distM)/t*i;a>=0&&a<=i&&(ft.fillStyle="#38bdf8",ft.fillRect(a-2,2,4,e-4),ft.fillStyle="#fff",ft.font="bold 10px system-ui, sans-serif",ft.textAlign=a>i-65?"right":"left",ft.fillText(r.code,a+(a>i-65?-5:5),11))}ft.fillStyle="#f97316",ft.beginPath(),ft.moveTo(12,n),ft.lineTo(2,n-6),ft.lineTo(2,n+6),ft.closePath(),ft.fill()}function ud(){if(rn)return;const i=Wo.width,e=Wo.height,t=i*.5,n=e*.82,s=46,r=R.train.id==="whoosh"?360:140;Mt.clearRect(0,0,i,e),Mt.lineWidth=8,Mt.lineCap="round",Mt.strokeStyle="rgba(255,255,255,0.14)",Mt.beginPath(),Mt.arc(t,n,s,Math.PI,Math.PI*2),Mt.stroke();const a=Math.PI+Math.min(1,R.currentLimit/r)*Math.PI;Mt.strokeStyle="rgba(239,68,68,0.75)",Mt.beginPath(),Mt.arc(t,n,s,a,Math.PI*2),Mt.stroke();const o=Math.PI+Math.min(1,Math.abs(R.speedKmh)/r)*Math.PI;Mt.strokeStyle=R.speedKmh>R.currentLimit+3?"#ef4444":"#38bdf8",Mt.beginPath(),Mt.arc(t,n,s,Math.PI,o),Mt.stroke(),Mt.strokeStyle="#f97316",Mt.lineWidth=3,Mt.beginPath(),Mt.moveTo(t,n),Mt.lineTo(t+Math.cos(o)*(s-8),n+Math.sin(o)*(s-8)),Mt.stroke(),Mt.fillStyle="#f8fafc",Mt.beginPath(),Mt.arc(t,n,5,0,Math.PI*2),Mt.fill()}let qo=0,ja=0,Ja=performance.now();function fd(i){if(ja++,i-Ja>=600){const C=Math.round(ja*1e3/(i-Ja));document.getElementById("hud-fps").textContent=`${C} FPS`,ja=0,Ja=i}if(i-qo<90||rn)return;qo=i;const e=R.route.stations[R.nextStationIdx];document.getElementById("hud-train-badge").textContent=R.train.code,document.getElementById("hud-next-station").textContent=e?e.name:"Tujuan Akhir";const t=e?Math.round(e.distM-R.distM):0;if(document.getElementById("hud-station-dist").textContent=t>=1e3?`${(t/1e3).toFixed(2)} km`:`${t} m`,document.getElementById("hud-clock").textContent=ts(R.elapsedSec),e){const C=Math.round(R.elapsedSec-e.schedSec),A=document.getElementById("hud-schedule");C<=-15?(A.textContent=`Cepat ${Math.abs(C)} dtk`,A.style.color="#38bdf8"):C<=20?(A.textContent="Tepat Waktu",A.style.color="#10b981"):(A.textContent=`Telat +${C} dtk`,A.style.color="#f59e0b")}const n=document.getElementById("hud-speed-limit");n.textContent=R.currentLimit,n.style.color=R.speedKmh>R.currentLimit+3?"#ef4444":"var(--fg)";const s=document.getElementById("hud-grade");s.textContent=`${R.currentGrade>=0?"+":""}${R.currentGrade.toFixed(1)}%`,s.style.color=R.currentGrade>.8?"#f59e0b":R.currentGrade<-.8?"#38bdf8":"var(--fg)";const r=R.signals.find(C=>C.distM>R.distM-5),a=document.getElementById("hud-signal-dot"),o=document.getElementById("hud-signal-text"),c=r?r.aspect:"GREEN";c==="RED"?(a.style.background="#ef4444",o.textContent=`MERAH (${Math.max(0,Math.round(r.distM-R.distM))}m)`):c==="YELLOW"?(a.style.background="#f59e0b",o.textContent=`KUNING (${Math.max(0,Math.round(r.distM-R.distM))}m)`):(a.style.background="#10b981",o.textContent="AMAN");const l=document.getElementById("hud-energy-icon"),h=document.getElementById("hud-energy"),d=document.getElementById("hud-regen"),u=Math.round(R.fuelPct);l.textContent=R.train.isElectric?"⚡":"⛽",h.textContent=`${u}%`,h.style.color=u<=12?"#ef4444":u<=28?"#f59e0b":"var(--fg)",R.train.isElectric?(d.classList.remove("hidden"),d.textContent=`+${R.regenKwh.toFixed(1)}kWh`):d.classList.add("hidden");const f=document.getElementById("hud-pax-icon"),g=document.getElementById("hud-pax");R.train.isFreight?(f.textContent="🪨",g.textContent=`${R.train.massTons.toLocaleString("id-ID")}t`):(f.textContent="👥",g.textContent=`${R.passengers}/${R.passengerCapacity}`),document.getElementById("hud-comfort").textContent=`${Math.round(R.comfort)}%`,document.getElementById("hud-score").textContent=R.score.toLocaleString("id-ID"),document.getElementById("radar-route-name").textContent=`${R.route.name} • ${Fe&&Fe.customLocoName?"Custom GLB: "+Fe.customLocoName:"PBR HDRI + Bloom"}${R.dynamicEnv?" • Dinamis":""}`,document.getElementById("radar-progress").textContent=`${(R.distM/1e3).toFixed(2)} / ${(R.route.lengthM/1e3).toFixed(1)} km`,document.getElementById("val-speed-digital").textContent=Math.round(Math.abs(R.speedKmh)),document.getElementById("val-traction").textContent=`${Math.round(R.tractionKN)} kN`,document.getElementById("val-brake-bar").textContent=`${R.brakeBar.toFixed(1)} BAR`,document.getElementById("bar-brake-psi").style.width=`${Math.min(100,R.brakeBar/5*100)}%`;const v=document.getElementById("val-mainres-bar"),m=document.getElementById("bar-mainres-psi");v.textContent=`${R.mainResBar.toFixed(1)} BAR`;const p=Math.max(0,Math.min(100,(R.mainResBar-6.8)/2.2*100));m.style.width=`${p}%`;const _=R.mainResBar<7.5?"#ef4444":R.mainResBar<7.85?"#f59e0b":"#38bdf8";v.style.color=_,m.style.background=_;const y=document.getElementById("ind-comp");y.classList.toggle("hidden",!R.compressorOn),y.classList.toggle("pulse",R.compressorOn);const x=document.getElementById("ind-dyn");R.regenActive?(x.classList.remove("hidden"),x.textContent=`⚡ REGEN ${R.dynamicBrake}%`,x.style.background="rgba(16,185,129,0.22)",x.style.color="#34d399"):R.dynBrakeActive?(x.classList.remove("hidden"),x.textContent=`🔥 DINAMIS ${R.dynamicBrake}%`,x.style.background="rgba(245,158,11,0.22)",x.style.color="#fbbf24"):x.classList.add("hidden");const w=document.getElementById("lamp-sifa-alert");R.sifaAlertActive?(w.classList.remove("hidden"),document.getElementById("sifa-countdown").textContent=Math.ceil(R.sifaCountdown)):w.classList.add("hidden"),document.getElementById("lamp-slip-alert").classList.toggle("hidden",!R.wheelSlip),document.getElementById("lamp-overspeed-alert").classList.toggle("hidden",!(R.speedKmh>R.currentLimit+4)),document.getElementById("lamp-redsignal-alert").classList.toggle("hidden",!(r&&r.aspect==="RED"&&r.distM-R.distM<650));const E=document.getElementById("station-banner");if(e&&Math.abs(e.distM-R.distM)<220){E.classList.remove("hidden");const C=Math.round(e.distM-R.distM);document.getElementById("sb-title").textContent=e.name,document.getElementById("sb-dist-badge").textContent=C>0?`Sisa ${C} m`:`Lewat ${Math.abs(C)} m`;const A=document.getElementById("sb-progress-wrap"),b=document.getElementById("sb-door-btn");if(R.boardingActive){A.classList.remove("hidden");const S=Math.min(100,Math.round(R.boardingTimer/R.boardingDuration*100));document.getElementById("sb-progress-pct").textContent=`${S}%`,document.getElementById("sb-progress-bar").style.width=`${S}%`,document.getElementById("sb-subtitle").textContent=R.train.isFreight?"Pemeriksaan muatan & dokumen...":"Penumpang naik & turun...",document.getElementById("sb-hint").textContent="Tunggu hingga 100%",b.classList.add("hidden")}else R.doorsOpen?(A.classList.add("hidden"),document.getElementById("sb-subtitle").textContent="Proses naik-turun selesai!",document.getElementById("sb-hint").textContent="Tutup pintu [O] lalu berangkat",b.textContent="🚪 Tutup Pintu (O)",b.classList.remove("hidden")):Math.abs(C)<=45&&Math.abs(R.speedKmh)<1.5?(A.classList.add("hidden"),document.getElementById("sb-subtitle").textContent="Posisi berhenti pas di peron!",document.getElementById("sb-hint").textContent="Buka pintu sekarang",b.textContent="🚪 Buka Pintu (O)",b.classList.remove("hidden")):(A.classList.add("hidden"),document.getElementById("sb-subtitle").textContent="Berhenti di papan STOP (±45m) hingga 0 km/j",document.getElementById("sb-hint").textContent=Math.abs(C)<=45?"Kurangi kecepatan ke 0 km/j":"Dekati papan STOP",b.classList.add("hidden"))}else E.classList.add("hidden");En&&ia(),R.autopilot&&Ze()}function Ze(){document.getElementById("slider-throttle").value=R.throttle,document.getElementById("val-throttle").textContent=`N${R.throttle}`,document.getElementById("slider-brake").value=R.eBrake?100:R.brakeCmd,document.getElementById("val-brake").textContent=R.eBrake?"DARURAT":`${R.brakeCmd}%`,document.querySelectorAll(".rev-btn").forEach(a=>a.classList.toggle("btn-active",Number(a.dataset.rev)===R.reverser));const i=document.getElementById("btn-ebrake");i.textContent=R.eBrake?"🔓 LEPAS DARURAT":"⛔ DARURAT",i.style.background=R.eBrake?"#f59e0b":"#dc2626",i.style.color=R.eBrake?"#0f172a":"#fff";const e=(a,o,c)=>{const l=document.getElementById(a);l.style.background=o?c:"var(--card-2)",l.style.color=o?"#fff":"var(--fg)"};e("sw-doors",R.doorsOpen,"#059669"),e("sw-lights",R.headlights>0,R.headlights===2?"#d97706":"#78350f"),e("sw-wipers",R.wipersOn,"#0284c7"),e("sw-sand",R.sanderOn,"#ea580c"),e("sw-auto",R.autopilot,"#0284c7");const t=document.getElementById("ind-doors");t.textContent=R.doorsOpen?"PINTU TERBUKA":"PINTU TUTUP",t.style.background=R.doorsOpen?"rgba(245,158,11,0.22)":"rgba(16,185,129,0.16)",t.style.color=R.doorsOpen?"#fbbf24":"#34d399",document.getElementById("ind-auto").classList.toggle("hidden",!R.autopilot),document.getElementById("btn-camera").textContent=(Gs.find(a=>a.id===R.camera)||Gs[0]).label,document.getElementById("btn-quality").textContent=(Hs.find(a=>a.id===R.quality)||Hs[0]).label;const n={morning:"🌅 Pagi",day:"☀ Siang",sunset:"🌇 Senja",night:"🌙 Malam"},s={clear:"",fog:" • Kabut",rain:" • Hujan"};document.getElementById("btn-env-cycle").textContent=(n[R.timeOfDay]||"☀ Siang")+(s[R.weather]||""),document.getElementById("btn-sound").textContent=re.enabled?"🔊":"🔇";const r=document.getElementById("btn-pa");r.textContent=re.voiceEnabled?"📢":"🔕",r.style.opacity=re.voiceEnabled?"1":"0.55",r.title=re.voiceEnabled?"Pengumuman Suara PA: AKTIF":"Pengumuman Suara PA: MATI"}function Vs(){const i=$r();document.getElementById("career-xp").textContent=i.xp.toLocaleString("id-ID"),document.getElementById("career-trips").textContent=i.trips,document.getElementById("career-km").textContent=(i.totalKm||0).toFixed(1),document.getElementById("career-rank").textContent=ch(i.xp);const e=(i.achievements||[]).length;document.getElementById("career-ach-count").textContent=`${e}/${es.length}`}function Gx(){const i=$r(),e=new Set(i.achievements||[]),t=Math.round(e.size/Math.max(1,es.length)*100);document.getElementById("ach-career-banner").innerHTML=`
    <div class="card"><div style="font-size:10px;color:var(--muted)">Pangkat Saat Ini</div><strong style="font-size:13px;color:#fde68a">${ch(i.xp)}</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Total Jarak Tempuh</div><strong class="mono" style="font-size:15px;color:var(--sky)">${(i.totalKm||0).toFixed(1)} km</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Total XP / Trip</div><strong class="mono" style="font-size:14px;color:var(--emerald)">${i.xp.toLocaleString("id-ID")} XP • ${i.trips}×</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Koleksi Medali</div><strong class="mono" style="font-size:15px;color:#fbbf24">${e.size} / ${es.length} (${t}%)</strong></div>
  `,document.getElementById("ach-grid").innerHTML=es.map(n=>{const s=e.has(n.id);return`
      <div class="ach-card ${s?"unlocked":"locked"}">
        <div class="ach-icon">${n.icon}</div>
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
          <div class="panel-row">
            <strong style="font-size:13px">${n.title}</strong>
            <span class="mono" style="font-size:10px;font-weight:800;padding:2px 6px;border-radius:4px;${s?"background:rgba(16,185,129,0.22);color:#34d399":"background:rgba(148,163,184,0.16);color:#94a3b8"}">
              ${s?"✓ TERBUKA":"🔒 TERKUNCI"}
            </span>
          </div>
          <div style="font-size:11px;color:var(--muted);line-height:1.45">${n.desc}</div>
          <div style="font-size:11px;font-weight:700;color:${s?"#fde68a":"var(--muted)"}">Hadiah: +${n.xpReward} XP</div>
        </div>
      </div>`}).join(""),document.getElementById("achievements-overlay").classList.remove("hidden")}function fn(){document.querySelectorAll(".mode-opt").forEach(a=>a.classList.toggle("btn-active",a.dataset.mode===R.mode)),document.querySelectorAll(".qual-opt").forEach(a=>a.classList.toggle("btn-active",a.dataset.quality===R.quality)),document.querySelectorAll(".time-opt").forEach(a=>a.classList.toggle("btn-active",a.dataset.time===R.timeOfDay)),document.querySelectorAll(".weather-opt").forEach(a=>a.classList.toggle("btn-active",a.dataset.weather===R.weather)),document.getElementById("opt-dynamic-env").checked=!!R.dynamicEnv,document.getElementById("opt-sifa").checked=!!R.sifaEnabled,document.getElementById("opt-pa").checked=!!re.voiceEnabled,document.getElementById("btn-resume-trip").classList.toggle("hidden",!(R.running&&!R.finished));const i=document.getElementById("glb-status"),e=document.getElementById("btn-clear-glb");Fe&&Fe.customLocoName?(i.textContent=`Model aktif: Custom .GLB (${Fe.customLocoName})`,e.classList.remove("hidden")):(i.textContent=`Model aktif: Bawaan PBR 3D (${R.train.code})`,e.classList.add("hidden"));const t=document.getElementById("scenario-grid");t.innerHTML=Zs.map(a=>`
    <button data-scenario="${a.id}" class="scenario-card" style="--sc-accent:${a.accentColor||"#38bdf8"}">
      <div style="display:flex;flex-direction:column;gap:6px;width:100%">
        <div class="panel-row">
          <span style="font-size:20px;line-height:1">${a.icon}</span>
          <div style="display:flex;gap:4px;align-items:center">
            <span style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.08);font-size:10px;font-weight:700;color:${a.accentColor}">${a.badge}</span>
            <span style="padding:2px 6px;border-radius:4px;background:var(--bg);border:1px solid var(--border);font-size:10px;font-weight:700">${a.difficulty}</span>
          </div>
        </div>
        <div>
          <div style="font-weight:900;font-size:14px">${a.title}</div>
          <div style="font-size:11px;color:var(--sky);font-weight:600;margin-top:2px">${a.subtitle}</div>
        </div>
        <div style="font-size:11px;color:var(--muted);line-height:1.45">${a.desc}</div>
      </div>
      <div class="scenario-cta">
        <span style="color:#fde68a">Bonus +${a.bonusXp} XP</span>
        <span style="color:${a.accentColor||"#38bdf8"}">▶ Mulai Misi →</span>
      </div>
    </button>
  `).join(""),t.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{Xo({scenarioId:a.dataset.scenario})}));const n=document.getElementById("train-grid");n.innerHTML=Li.map(a=>{const o=a.id===R.train.id,c=Math.min(100,Math.round(a.maxSpeed/350*100)),l=Math.min(100,Math.round(a.maxTractionKN/530*100));return`
      <button data-train="${a.id}" class="opt-card ${o?"selected":""}">
        <div style="display:flex;flex-direction:column;gap:7px;width:100%">
          <div style="height:52px;border-radius:8px;background:#070c17;position:relative;overflow:hidden">
            <svg viewBox="0 0 180 54" style="width:100%;height:100%">
              <rect x="0" y="45" width="180" height="4" fill="#475569"/>
              <rect x="14" y="14" width="132" height="28" rx="${a.id==="whoosh"?12:4}" fill="${a.cssBody}"/>
              <rect x="14" y="29" width="132" height="6" fill="${a.cssStripe}"/>
              <rect x="14" y="35" width="132" height="4" fill="${a.cssStripe2}"/>
              <rect x="116" y="18" width="22" height="10" rx="2" fill="#0f172a"/>
              <circle cx="34" cy="43" r="4.5" fill="#94a3b8"/><circle cx="50" cy="43" r="4.5" fill="#94a3b8"/>
              <circle cx="114" cy="43" r="4.5" fill="#94a3b8"/><circle cx="130" cy="43" r="4.5" fill="#94a3b8"/>
            </svg>
            <span class="mono" style="position:absolute;top:5px;right:6px;padding:2px 6px;border-radius:4px;background:rgba(0,0,0,0.68);font-size:10px;font-weight:800">${a.code}</span>
          </div>
          <div>
            <div style="font-weight:800;font-size:13px">${a.name}</div>
            <div style="font-size:11px;color:var(--muted)">${a.type} • ${a.cars} Gerbong • ${a.massTons}t</div>
          </div>
          <div style="font-size:11px;color:var(--muted);line-height:1.4">${a.desc}</div>
        </div>
        <div class="tabular" style="width:100%;padding-top:7px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:4px;font-size:11px">
          <div class="panel-row"><span>Maks ${a.maxSpeed} km/j</span><strong>${a.difficulty}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${c}%;background:#2563eb"></div></div>
          <div class="panel-row" style="color:var(--muted)"><span>Traksi ${a.maxTractionKN} kN</span><span>${a.isElectric?"⚡ Regen":a.isFreight?"🪨 Kargo":"⛽ Diesel"}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${l}%;background:#10b981"></div></div>
        </div>
      </button>`}).join(""),n.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{R.train=Li.find(o=>o.id===a.dataset.train)||Li[0],fn()}));const s=$r(),r=document.getElementById("route-grid");r.innerHTML=Ii.map(a=>{const o=a.id===R.route.id,c=s.bestScores[a.id];return`
      <button data-route="${a.id}" class="opt-card ${o?"selected":""}">
        <div style="display:flex;flex-direction:column;gap:6px;width:100%">
          <div class="panel-row"><strong style="font-size:14px">${a.name}</strong><span style="padding:2px 7px;border-radius:5px;background:var(--bg);border:1px solid var(--border);font-size:11px;font-weight:700">${a.difficulty}</span></div>
          <div style="font-size:12px;color:var(--sky);font-weight:600">${a.subtitle}</div>
          <div style="font-size:11px;color:var(--muted);line-height:1.45">${a.desc}</div>
        </div>
        <div class="panel-row tabular" style="width:100%;padding-top:8px;border-top:1px solid var(--border);font-size:11px;color:var(--muted)">
          <span>📍 ${a.stations.length} Stasiun • ${(a.lengthM/1e3).toFixed(1)} km</span>
          ${c?`<strong style="color:#10b981">Rekor: ${c.toLocaleString("id-ID")}</strong>`:`<span>${a.electrified?"⚡ LAA 3D":"🏔 Pegunungan"}</span>`}
        </div>
      </button>`}).join(""),r.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{R.route=Ii.find(o=>o.id===a.dataset.route)||Ii[0],fn()}))}async function sh(i){if(!(!i||!Fe))try{const e=await Fe.loadCustomLocomotiveFile(i);fn(),R.running&&(R.camera="chase",Fe.camInitialized=!1,typeof Fe.resetCameraLook=="function"&&Fe.resetCameraLook(),Ze(),pn(`Model 3D "${e}" berhasil dipasang! Kamera dialihkan ke Chase 3D.`,0,"success"))}catch(e){console.error(e),pn("Gagal memuat file .GLB/.GLTF — pastikan format valid.",0,"danger")}}function rh(){const i=Gs.findIndex(e=>e.id===R.camera);R.camera=Gs[(i+1)%Gs.length].id,Fe&&(Fe.camInitialized=!1,typeof Fe.resetCameraLook=="function"&&Fe.resetCameraLook()),re.playSwitchClick("button"),Ze()}function ah(){R.paused=!0,re.stopPA(),document.getElementById("modal-body").innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="card">
        <strong>Kontrol Utama Lokomotif</strong>
        <div style="margin-top:6px"><kbd>W</kbd>/<kbd>S</kbd> atau <kbd>↑</kbd>/<kbd>↓</kbd> Tambah / Kurangi Gas</div>
        <div><kbd>D</kbd>/<kbd>A</kbd> atau <kbd>→</kbd>/<kbd>←</kbd> Tambah / Lepas Rem</div>
        <div><kbd>Spasi</kbd> Rem Darurat (Emergency)</div>
        <div><kbd>R</kbd>/<kbd>F</kbd> Reverser (Mundur / Netral / Maju)</div>
      </div>
      <div class="card">
        <strong>Kabin, Jadwal &amp; Kamera 3D</strong>
        <div style="margin-top:6px"><kbd>C</kbd> Ganti 4 Kamera (Kabin / Chase / Sinematik / Drone)</div>
        <div><kbd>T</kbd> Buka / Tutup Jadwal Perjalanan (GAPEKA)</div>
        <div><kbd>F9</kbd> Mode Foto (Sembunyikan HUD Sinematik)</div>
        <div><kbd>H</kbd> Klakson / S35 • <kbd>O</kbd> Pintu • <kbd>Q</kbd> SIFA</div>
        <div><kbd>L</kbd>/<kbd>V</kbd>/<kbd>X</kbd>/<kbd>U</kbd> Lampu / Wiper / Pasir / Auto</div>
      </div>
    </div>
    <div class="card" style="margin-top:10px">
      <strong>🖱️ Kontrol Kamera Bebas (Free-Look &amp; Zoom)</strong>
      <div style="margin-top:5px;color:var(--muted)">
        <strong>Drag Mouse / Sentuh</strong> di layar 3D untuk menoleh bebas di dalam kabin atau mengorbit 360° di kamera luar •
        <strong>Scroll Mouse</strong> untuk Zoom In/Out •
        <strong>Klik Ganda (Double-Click)</strong> layar 3D untuk mereset sudut kamera.
      </div>
    </div>
    <div class="card" style="margin-top:10px;color:var(--muted)">
      <strong style="color:var(--fg)">Sistem Realisme &amp; Custom .GLB:</strong>
      <p style="margin:6px 0 0">Pantau <strong>Tangki Utama (BAR)</strong> saat pengereman berat (kompresor aktif otomatis di bawah 7,65 BAR), manfaatkan <strong>Rem Regeneratif</strong> pada KRL &amp; Whoosh, dan drag-and-drop file <code>.glb</code> / <code>.gltf</code> dari Sketchfab/Blender kapan saja untuk mengganti model lokomotif.</p>
    </div>
  `,document.getElementById("modal-overlay").classList.remove("hidden")}function Hx(){let i=!1,e=0,t=0;yn.addEventListener("pointerdown",s=>{if(!(!R.running||!Fe)&&!(s.pointerType==="mouse"&&s.button!==0)){i=!0,e=s.clientX,t=s.clientY,yn.classList.add("dragging");try{yn.setPointerCapture(s.pointerId)}catch{}}}),yn.addEventListener("pointermove",s=>{if(!i||!R.running||!Fe)return;const r=s.clientX-e,a=s.clientY-t;e=s.clientX,t=s.clientY,typeof Fe.setCameraLookOffset=="function"&&Fe.setCameraLookOffset(-r*.004,-a*.004)});const n=s=>{if(i){i=!1,yn.classList.remove("dragging");try{s&&s.pointerId!=null&&yn.releasePointerCapture(s.pointerId)}catch{}}};yn.addEventListener("pointerup",n),yn.addEventListener("pointercancel",n),yn.addEventListener("wheel",s=>{!R.running||!Fe||(s.preventDefault(),typeof Fe.adjustCameraZoom=="function"&&Fe.adjustCameraZoom(s.deltaY))},{passive:!1}),yn.addEventListener("dblclick",()=>{!R.running||!Fe||typeof Fe.resetCameraLook=="function"&&(Fe.resetCameraLook(),re.playSwitchClick("button"),pn("Sudut pandang kamera direset",0,"info"))})}function Vx(){document.querySelectorAll(".mode-opt").forEach(a=>a.addEventListener("click",()=>{R.mode=a.dataset.mode,fn()})),document.querySelectorAll(".qual-opt").forEach(a=>a.addEventListener("click",()=>{R.quality=a.dataset.quality,Fe&&Fe.setQuality(R.quality),fn()})),document.querySelectorAll(".time-opt").forEach(a=>a.addEventListener("click",()=>{R.timeOfDay=a.dataset.time,fn()})),document.querySelectorAll(".weather-opt").forEach(a=>a.addEventListener("click",()=>{R.weather=a.dataset.weather,fn()})),document.getElementById("opt-dynamic-env").addEventListener("change",a=>{R.dynamicEnv=a.target.checked}),document.getElementById("opt-sifa").addEventListener("change",a=>{R.sifaEnabled=a.target.checked}),document.getElementById("opt-sound").addEventListener("change",a=>{re.setEnabled(a.target.checked),Ze()}),document.getElementById("opt-pa").addEventListener("change",a=>{re.setVoiceEnabled(a.target.checked),Ze()}),document.getElementById("btn-start-game").addEventListener("click",()=>Xo({scenarioId:null})),document.getElementById("btn-resume-trip").addEventListener("click",()=>{!R.running||R.finished||(document.getElementById("menu-overlay").classList.add("hidden"),R.paused=!1,document.getElementById("btn-pause").textContent="⏸",ps())}),document.getElementById("btn-open-achievements").addEventListener("click",Gx),document.getElementById("ach-close").addEventListener("click",()=>{document.getElementById("achievements-overlay").classList.add("hidden")});const i=document.getElementById("glb-file-input");document.getElementById("btn-load-glb-menu").addEventListener("click",()=>i.click()),document.getElementById("btn-load-glb-hud").addEventListener("click",()=>i.click()),document.getElementById("btn-clear-glb").addEventListener("click",()=>{Fe&&Fe.clearCustomLocomotive(),fn()}),i.addEventListener("change",a=>{a.target.files&&a.target.files[0]&&sh(a.target.files[0]),i.value=""});const e=document.getElementById("drop-overlay");let t=0;window.addEventListener("dragenter",a=>{a.preventDefault(),t++,e.classList.remove("hidden")}),window.addEventListener("dragover",a=>a.preventDefault()),window.addEventListener("dragleave",()=>{t--,t<=0&&(t=0,e.classList.add("hidden"))}),window.addEventListener("drop",a=>{var c,l;a.preventDefault(),t=0,e.classList.add("hidden");const o=(l=(c=a.dataTransfer)==null?void 0:c.files)==null?void 0:l[0];o&&/\.(glb|gltf)$/i.test(o.name)&&sh(o)}),document.getElementById("btn-open-menu").addEventListener("click",()=>{R.paused=!0,re.stopHorn(),re.stopPA(),fn(),Vs(),document.getElementById("menu-overlay").classList.remove("hidden")}),document.getElementById("btn-timetable").addEventListener("click",()=>{re.playSwitchClick("button"),Is()}),document.getElementById("btn-close-timetable").addEventListener("click",()=>{re.playSwitchClick("button"),Is(!1)}),document.getElementById("btn-photo-mode").addEventListener("click",Ya),document.getElementById("btn-exit-photo").addEventListener("click",Ya),document.getElementById("btn-camera").addEventListener("click",rh),document.getElementById("btn-quality").addEventListener("click",()=>{const a=Hs.findIndex(o=>o.id===R.quality);R.quality=Hs[(a+1)%Hs.length].id,Fe&&Fe.setQuality(R.quality),re.playSwitchClick("button"),Ze()}),document.getElementById("btn-env-cycle").addEventListener("click",()=>{const a=["morning","day","sunset","night"],o=["clear","fog","rain"],c=a.indexOf(R.timeOfDay);c===a.length-1?(R.timeOfDay=a[0],R.weather=o[(o.indexOf(R.weather)+1)%o.length]):R.timeOfDay=a[c+1],Fe&&Fe.applyEnvironment(R.timeOfDay,R.weather),re.playSwitchClick("button"),Ze()}),document.getElementById("btn-pa").addEventListener("click",()=>{re.init(),re.setVoiceEnabled(!re.voiceEnabled),document.getElementById("opt-pa").checked=re.voiceEnabled,re.playSwitchClick("toggle"),pn(re.voiceEnabled?"Pengumuman Suara PA AKTIF":"Pengumuman Suara PA MATI",0,"info"),Ze()}),document.getElementById("btn-sound").addEventListener("click",()=>{re.init(),re.setEnabled(!re.enabled),document.getElementById("opt-sound").checked=re.enabled,Ze()}),document.getElementById("btn-help").addEventListener("click",ah),document.getElementById("btn-pause").addEventListener("click",()=>{R.paused=!R.paused,R.paused&&(re.stopHorn(),re.stopPA()),document.getElementById("btn-pause").textContent=R.paused?"▶":"⏸"}),document.getElementById("modal-close").addEventListener("click",()=>{document.getElementById("modal-overlay").classList.add("hidden"),R.paused=!1}),document.getElementById("sum-btn-menu").addEventListener("click",()=>{document.getElementById("summary-overlay").classList.add("hidden"),fn(),Vs(),document.getElementById("menu-overlay").classList.remove("hidden")}),document.getElementById("sum-btn-replay").addEventListener("click",()=>{Xo(R.scenarioId?{scenarioId:R.scenarioId}:{scenarioId:null})}),document.getElementById("slider-throttle").addEventListener("input",a=>{R.autopilot=!1,R.throttle=Number(a.target.value),re.playSwitchClick("notch"),dn(),Ze()}),document.getElementById("btn-thr-up").addEventListener("click",()=>{R.autopilot=!1,R.throttle=Math.min(8,R.throttle+1),re.playSwitchClick("notch"),dn(),Ze()}),document.getElementById("btn-thr-down").addEventListener("click",()=>{R.autopilot=!1,R.throttle=Math.max(0,R.throttle-1),re.playSwitchClick("notch"),dn(),Ze()}),document.querySelectorAll(".rev-btn").forEach(a=>a.addEventListener("click",()=>{if(Math.abs(R.speedKmh)>2){pn("Hentikan kereta dulu!",0,"warn");return}R.reverser=Number(a.dataset.rev),re.playSwitchClick("lever"),Ze()})),document.getElementById("slider-brake").addEventListener("input",a=>{R.autopilot=!1,R.eBrake=!1,R.brakeCmd=Number(a.target.value),re.playSwitchClick("lever"),re.playBrakeHiss(.35),dn(),Ze()}),document.getElementById("btn-brk-up").addEventListener("click",()=>{R.autopilot=!1,R.brakeCmd=Math.min(100,R.brakeCmd+10),re.playSwitchClick("lever"),re.playBrakeHiss(.45),dn(),Ze()}),document.getElementById("btn-brk-down").addEventListener("click",()=>{R.autopilot=!1,R.eBrake=!1,R.brakeCmd=Math.max(0,R.brakeCmd-10),re.playSwitchClick("lever"),re.playBrakeHiss(.3),dn(),Ze()}),document.getElementById("btn-ebrake").addEventListener("click",()=>{R.eBrake=!R.eBrake,re.playSwitchClick("lever"),R.eBrake?(R.throttle=0,R.autopilot=!1,re.playBrakeHiss(1)):(R.brakeCmd=25,re.playBrakeHiss(.5)),Ze()});const n=document.getElementById("sw-horn"),s=a=>{a.preventDefault(),R.hornPressed=!0,re.startHorn(R.train.hornFreqs)},r=()=>{R.hornPressed=!1,re.stopHorn()};n.addEventListener("mousedown",s),n.addEventListener("touchstart",s,{passive:!1}),window.addEventListener("mouseup",r),window.addEventListener("touchend",r),document.getElementById("sw-doors").addEventListener("click",$a),document.getElementById("sb-door-btn").addEventListener("click",$a),document.getElementById("sw-lights").addEventListener("click",()=>{R.headlights=(R.headlights+1)%3,re.playSwitchClick("toggle"),pn(`Lampu Sorot: ${["Mati","Redup","Terang (Jauh)"][R.headlights]}`,0,"info"),Ze()}),document.getElementById("sw-wipers").addEventListener("click",()=>{R.wipersOn=!R.wipersOn,re.playSwitchClick("toggle"),Ze()}),document.getElementById("sw-sand").addEventListener("click",()=>{R.sanderOn=!R.sanderOn,re.playSwitchClick("toggle"),pn(R.sanderOn?"Pasir Anti-Selip AKTIF":"Pasir Anti-Selip MATI",0,"info"),Ze()}),document.getElementById("sw-auto").addEventListener("click",()=>{R.autopilot=!R.autopilot,re.playSwitchClick("toggle"),pn(R.autopilot?"Auto-Pilot AKTIF":"Kendali Manual AKTIF",0,"info"),Ze()}),document.getElementById("lamp-sifa-alert").addEventListener("click",()=>{re.playSwitchClick("button"),dn()}),Hx(),window.addEventListener("keydown",a=>{if(a.key==="Escape"){const c=document.getElementById("achievements-overlay");if(!c.classList.contains("hidden")){c.classList.add("hidden");return}const l=document.getElementById("modal-overlay");if(!l.classList.contains("hidden")){l.classList.add("hidden"),R.paused=!1;return}}if(!R.running)return;if(a.key==="F9"){a.preventDefault(),Ya();return}const o=a.key.toLowerCase();if(o==="p"){R.paused=!R.paused,R.paused&&(re.stopHorn(),re.stopPA()),document.getElementById("btn-pause").textContent=R.paused?"▶":"⏸";return}if(o==="escape"){if(rn){na(!1);return}if(En){Is(!1);return}R.paused=!0,re.stopHorn(),re.stopPA(),fn(),Vs(),document.getElementById("menu-overlay").classList.remove("hidden");return}R.paused||(o==="t"?(re.playSwitchClick("button"),Is()):o==="w"||o==="arrowup"?(a.preventDefault(),R.autopilot=!1,R.throttle=Math.min(8,R.throttle+1),re.playSwitchClick("notch"),dn(),Ze()):o==="s"||o==="arrowdown"?(a.preventDefault(),R.autopilot=!1,R.throttle=Math.max(0,R.throttle-1),re.playSwitchClick("notch"),dn(),Ze()):o==="d"||o==="arrowright"?(a.preventDefault(),R.autopilot=!1,R.brakeCmd=Math.min(100,R.brakeCmd+10),re.playSwitchClick("lever"),re.playBrakeHiss(.4),dn(),Ze()):o==="a"||o==="arrowleft"?(a.preventDefault(),R.autopilot=!1,R.eBrake=!1,R.brakeCmd=Math.max(0,R.brakeCmd-10),re.playSwitchClick("lever"),re.playBrakeHiss(.3),dn(),Ze()):o===" "?(a.preventDefault(),R.eBrake=!R.eBrake,re.playSwitchClick("lever"),R.eBrake?(R.throttle=0,R.autopilot=!1,re.playBrakeHiss(1)):R.brakeCmd=25,Ze()):o==="h"?R.hornPressed||(R.hornPressed=!0,re.startHorn(R.train.hornFreqs)):o==="o"?$a():o==="q"?(re.playSwitchClick("button"),dn()):o==="l"?(R.headlights=(R.headlights+1)%3,re.playSwitchClick("toggle"),Ze()):o==="v"?(R.wipersOn=!R.wipersOn,re.playSwitchClick("toggle"),Ze()):o==="x"?(R.sanderOn=!R.sanderOn,re.playSwitchClick("toggle"),Ze()):o==="c"?rh():o==="u"?(R.autopilot=!R.autopilot,re.playSwitchClick("toggle"),Ze()):o==="m"?(re.init(),re.setEnabled(!re.enabled),document.getElementById("opt-sound").checked=re.enabled,Ze()):o==="r"&&Math.abs(R.speedKmh)<=2?(R.reverser=Math.max(-1,R.reverser-1),re.playSwitchClick("lever"),Ze()):o==="f"&&Math.abs(R.speedKmh)<=2?(R.reverser=Math.min(1,R.reverser+1),re.playSwitchClick("lever"),Ze()):o==="?"&&ah())}),window.addEventListener("keyup",a=>{a.key.toLowerCase()==="h"&&(R.hornPressed=!1,re.stopHorn())}),window.addEventListener("resize",ps)}let oh=performance.now();function pd(i){const e=Math.min(.05,Math.max(.001,(i-oh)/1e3));oh=i,R.running&&(Ad(R,e,Ec),re.update(R),Fe&&Fe.updateAndRender(R,e),dd(),ud(),fd(i)),requestAnimationFrame(pd)}Vs();fn();Vx();ps();requestAnimationFrame(pd);
