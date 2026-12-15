// Interactive dashboard for "The Power Cost of the AI Race"
// Data: team warehouse exports (Epoch AI Data Centers + Ember), the same figures behind the Tableau dashboard.
// Method: yearly energy = total power (IT x PUE) x 8,760 h x 70% utilisation; emissions = energy x grid intensity.
(function(){
const D={"years":[[2021,48.0,0.35,0.11,0.01],[2022,67.0,0.5,0.2,0.01],[2023,401.0,3.12,1.17,0.18],[2024,2015.0,15.62,6.32,1.19],[2025,6756.7,52.81,22.81,5.92],[2026,15122.0,119.37,52.21,15.77]],"sites":[["Alibaba Zhangbei","China","",203.0,1.201,528.3,3239],["Microsoft SAT40","United States","TX",106.0,1.413,379.4,2326],["Google Red Oak","United States","TX",93.0,1.208,379.4,2326],["QTS Richmond 1","United States","VA",333.0,1.399,356.6,2187],["STACK Infrastructure NVA02","United States","VA",118.0,1.388,356.6,2187],["Vantage TX1","United States","TX",44.8,1.4,379.4,2326],["CoreWeave Dalton 1 & 2","United States","GA",40.0,1.429,351.6,2156],["Google Lancaster","United States","OH",164.0,1.197,535.9,3286],["Microsoft SAT14","United States","TX",66.0,1.404,379.4,2326],["Google Storey County","United States","NV",214.0,1.329,325.9,1998],["Meta-QTS Hillsboro 2","United States","OR",243.0,1.35,199.6,1224],["Google Waltham Cross","United Kingdom","",124.0,1.409,218.0,1337],["Microsoft Goodyear","United States","AZ",263.0,1.302,311.4,1909],["Google The Dalles","United States","OR",185.0,1.201,199.6,1224],["Stream Phoenix","United States","AZ",77.0,1.203,311.4,1909],["Meta Eagle Mountain","United States","UT",179.0,1.346,619.8,3801],["Google Papillion","United States","NE",284.0,1.198,460.0,2821],["VNET Bayin Ulanqab","China","",252.0,1.14,528.3,3239],["CoreWeave Marble NC","United States","NC",91.0,1.4,349.9,2145],["Oracle Batam","Indonesia","",94.0,1.306,705.3,4325],["Google Lincoln","United States","NE",170.0,1.206,460.0,2821],["QTS Richmond 3","United States","VA",202.0,1.403,356.6,2187],["QTS Richmond 2","United States","VA",252.0,1.4,356.6,2187],["Microsoft Fairwater Wisconsin","United States","WI",442.0,1.198,529.9,3250],["Amazon Ridgeland","United States","MS",273.0,1.197,454.4,2786],["Google New Albany","United States","OH",400.0,1.201,535.9,3286],["AWS New Albany","United States","OH",255.0,1.197,535.9,3286],["Google Bristow","United States","VA",286.0,1.202,356.6,2187],["CoreWeave Chester VA","United States","VA",114.0,1.39,356.6,2187],["Meta Kuna","United States","ID",198.0,1.303,168.8,1035],["Meta Huntsville","United States","AL",198.0,1.356,398.8,2446],["Meta Jeffersonville","United States","IN",241.0,1.354,642.9,3942],["Amazon Madison Mega Site","United States","MS",341.0,1.201,454.4,2786],["Microsoft Fairwater Atlanta","United States","GA",859.0,1.351,351.6,2156],["Colossus 2","United States","TN",1276.0,1.349,363.5,2229],["Colossus 1","United States","TN",425.0,1.25,363.5,2229],["Google Arcola","United States","VA",93.0,1.208,356.6,2187],["Microsoft Project Osmium","United States","IA",228.0,1.2,312.8,1918],["Meta Montgomery","United States","AL",199.0,1.301,398.8,2446],["Meta Rosemount","United States","MN",241.0,1.354,344.2,2111],["Nebius Mantsala","Finland","",90.0,1.2,58.8,360],["Google Omaha","United States","NE",284.0,1.198,460.0,2821],["CoreWeave Ellendale ND","United States","ND",88.0,1.294,538.9,3305],["Google Midlothian","United States","TX",123.0,1.194,379.4,2326],["Google Council Bluffs (East)","United States","IA",284.0,1.198,312.8,1918],["xAI QTS Atlanta","United States","GA",24.0,1.385,351.6,2156],["Microsoft-Nebius New Jersey","United States","NJ",70.0,1.4,264.9,1624],["YTL Johor","Malaysia","",155.0,1.372,605.5,3713],["Core42 Lake Mariner","United States","NY",58.0,1.0,267.6,1641],["Meta Cheyenne","United States","WY",182.0,1.197,620.3,3804],["Nscale Keflavik","Iceland","",6.6,1.299,27.8,170],["Google Kansas City East","United States","MO",126.0,1.2,674.3,4135],["AWS Berwick","United States","PA",139.0,1.287,387.0,2373],["Meta Sarpy","United States","NE",105.0,1.312,460.0,2821],["Google Columbus","United States","OH",364.0,1.201,535.9,3286],["Southgate Melbourne","Australia","",57.0,1.39,518.0,3176],["CoreWeave Norway","Norway","",55.0,1.31,28.1,172],["Google Mesa","United States","AZ",237.0,1.295,311.4,1909],["Start Campus Sines Data Campus","Portugal","",40.0,1.212,127.8,784],["Huawei Horinger","China","",212.4,1.25,528.3,3239],["Meta Gallatin","United States","TN",114.0,1.31,363.5,2229],["Coreweave Helios","United States","TX",200.0,1.515,379.4,2326],["Meta Prometheus","United States","OH",612.0,1.299,535.9,3286],["CoreWeave Denton TX","United States","TX",367.0,1.401,379.4,2326],["Google Pryor (North)","United States","OK",442.0,1.201,343.1,2104],["Bridge Data Centres MY06","Malaysia","",315.0,1.296,605.5,3713],["Meta Temple","United States","TX",231.0,1.298,379.4,2326],["DayOne Kempas","Malaysia","",590.4,1.4,605.5,3713],["DayOne Nusajaya","Malaysia","",662.0,1.4,605.5,3713],["Anthropic-Amazon New Carlisle","United States","IN",1244.0,1.2,642.9,3942],["Meta Los Lunas","United States","NM",147.0,1.246,346.5,2125],["Anthropic Lake Mariner","United States","NY",245.0,1.167,267.6,1641],["Huawei Wuhu","China","",256.0,1.3,528.3,3239],["OpenAI Stargate Abilene","United States","TX",1154.0,1.401,379.4,2326],["Envision Galaxy Ulanqab","China","",153.0,1.297,528.3,3239],["Meta Aiken","United States","SC",168.0,1.302,288.3,1768]],"regions":[["state","Alabama",397.0,1.71,398.8,1.328],["state","Arizona",577.0,2.89,311.4,1.295],["state","Georgia",923.0,3.85,351.6,1.385],["state","Iowa",512.0,4.2,312.8,1.199],["state","Idaho",198.0,5.77,168.8,1.303],["state","Indiana",1485.0,8.26,642.9,1.277],["state","Minnesota",241.0,2.41,344.2,1.354],["state","Missouri",126.0,1.06,674.3,1.2],["state","Mississippi",614.0,4.82,454.4,1.199],["state","North Carolina",91.0,0.41,349.9,1.4],["state","North Dakota",88.0,1.27,538.9,1.294],["state","Nebraska",843.0,12.97,460.0,1.202],["state","New Jersey",70.0,0.66,264.9,1.4],["state","New Mexico",147.0,2.26,346.5,1.246],["state","Nevada",214.0,2.77,325.9,1.329],["state","New York",303.0,1.36,267.6,1.083],["state","Ohio",1795.0,7.49,535.9,1.201],["state","Oklahoma",442.0,2.97,343.1,1.201],["state","Oregon",428.0,4.01,199.6,1.276],["state","Pennsylvania",139.0,0.34,387.0,1.287],["state","South Carolina",168.0,0.98,288.3,1.302],["state","Tennessee",1815.0,14.88,363.5,1.31],["state","Texas",2384.8,2.45,379.4,1.401],["state","Utah",179.0,2.86,619.8,1.346],["state","Virginia",1398.0,8.01,356.6,1.39],["state","Wisconsin",442.0,4.04,529.9,1.198],["state","Wyoming",182.0,2.42,620.3,1.197],["country","Australia",57.0,0.12,518.0,1.39],["country","China",1076.4,0.06,528.3,1.25],["country","Finland",90.0,0.67,58.8,1.2],["country","Iceland",6.6,0.22,27.8,1.299],["country","Indonesia",94.0,0.11,705.3,1.306],["country","Malaysia",1722.4,5.02,605.5,1.386],["country","Norway",55.0,0.21,28.1,1.31],["country","Portugal",40.0,0.48,127.8,1.212],["country","United Kingdom",124.0,0.26,218.0,1.409],["country","United States",16201.8,2.2,417.7,1.299]]};
const root=document.getElementById('aidc'); if(!root) return;
const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const fmt=(n,d=0)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const NS='http://www.w3.org/2000/svg';
const el=(t,a={},txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e};
const tip=$('.ax-tip');
function showTip(e,html){tip.innerHTML=html;tip.hidden=false;const r=root.getBoundingClientRect();let x=e.clientX-r.left+14,y=e.clientY-r.top+14;if(x>r.width-250)x-=264;tip.style.left=x+'px';tip.style.top=y+'px'}
function hideTip(){tip.hidden=true}
$$('.ax-tabs button').forEach(b=>b.addEventListener('click',()=>{
  $$('.ax-tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
  $$('.ax-pane').forEach(p=>p.hidden=p.id!==b.getAttribute('aria-controls'));
  hideTip();
}));
function seg(pane,fn){$$('#'+pane+' .ax-seg button').forEach(b=>b.addEventListener('click',()=>{$$('#'+pane+' .ax-seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.k)}))}

/* 1. growth */
const metrics={it:{i:1,unit:'MW',d:0,note:'IT power of tracked AI data centers at year end.'},
 twh:{i:2,unit:'TWh',d:1,note:'Estimated yearly electricity use at 70% utilisation.'},
 mt:{i:3,unit:'Mt CO2e',d:1,note:'Estimated yearly emissions, using the grid intensity of each country or US state.'},
 h:{i:4,unit:'million H100e',d:2,note:'Compute capacity in H100-equivalent chips.'}};
function growth(key){
  const m=metrics[key], svg=$('#ax-growth'); svg.innerHTML='';
  const W=640,H=300,L=8,B=34,T=30, n=D.years.length, bw=(W-L*2)/n;
  const max=Math.max(...D.years.map(y=>y[m.i]));
  D.years.forEach((y,i)=>{
    const v=y[m.i], h=Math.max((v/max)*(H-B-T),2), x=L+i*bw+bw*.14, w=bw*.72;
    const r=el('rect',{x,y:H-B-h,width:w,height:h,rx:6,class:i===n-1?'ax-bar hi':'ax-bar'});
    r.addEventListener('mousemove',e=>showTip(e,`<b>${y[0]}</b>${fmt(v,m.d)} ${m.unit}`));r.addEventListener('mouseleave',hideTip);
    svg.append(r, el('text',{x:x+w/2,y:H-B-h-8,'text-anchor':'middle',class:'ax-val'},fmt(v,m.d)), el('text',{x:x+w/2,y:H-12,'text-anchor':'middle',class:'ax-lab'},y[0]));
  });
  const a=D.years[0][m.i], z=D.years[n-1][m.i];
  $('#ax-growth-k').textContent=`${fmt(z,m.d)} ${m.unit}`;
  $('#ax-growth-s').textContent=`in 2026, about ${fmt(Math.round(z/a))} times the 2021 level. ${m.note}`;
}
seg('ax-p1',growth); growth('it');

/* 2. sites: grid intensity vs emissions per MW, bubble = size */
function sites(filter){
  const svg=$('#ax-sites'); svg.innerHTML='';
  const W=640,H=330,L=52,R=14,T=18,B=40, xmax=750, ymax=4600;
  const X=v=>L+v/xmax*(W-L-R), Y=v=>H-B-v/ymax*(H-T-B);
  [0,1000,2000,3000,4000].forEach(v=>{svg.append(el('line',{x1:L,x2:W-R,y1:Y(v),y2:Y(v),class:'ax-grid'}),el('text',{x:L-8,y:Y(v)+4,'text-anchor':'end',class:'ax-lab'},fmt(v)))});
  [0,200,400].forEach(v=>svg.append(el('text',{x:X(v),y:H-14,'text-anchor':'middle',class:'ax-lab'},v)));
  svg.append(el('text',{x:W-R,y:H-14,'text-anchor':'end',class:'ax-lab'},'grid gCO2e per kWh'));
  svg.append(el('text',{x:L,y:6,class:'ax-lab'},'t CO2e per MW a year'));
  const maxmw=Math.max(...D.sites.map(s=>s[3]));
  [...D.sites].sort((a,b)=>b[3]-a[3]).forEach(s=>{
    const us=s[1]==='United States', show=filter==='all'||(filter==='us'?us:!us);
    const c=el('circle',{cx:X(s[5]),cy:Y(s[6]),r:4+Math.sqrt(s[3]/maxmw)*18,class:'ax-dot'+(us?'':' row')+(show?'':' off')});
    c.addEventListener('mousemove',e=>showTip(e,`<b>${s[0]}</b>${s[2]?s[2]+', ':''}${s[1]}<br>${fmt(s[3])} MW, PUE ${s[4].toFixed(2)}<br>Grid: ${fmt(s[5])} g/kWh<br><strong>${fmt(s[6])} t CO2e per MW a year</strong>`));
    c.addEventListener('mouseleave',hideTip); svg.append(c);
  });
}
seg('ax-p2',sites); sites('all');

/* 3. grid load */
function load(level){
  const rows=D.regions.filter(r=>r[0]===level).sort((a,b)=>b[3]-a[3]).slice(0,12), max=rows[0][3];
  $('#ax-load').innerHTML=rows.map(r=>`<li><span>${r[1]}</span><span class="ax-t"><b style="width:${Math.max(r[3]/max*100,1)}%"></b></span><span class="ax-v">${r[3].toFixed(1)}%</span></li>`).join('');
}
seg('ax-p3',load); load('state');

/* 4. build a site */
const sel=$('#ax-loc'), locs=[...D.regions].sort((a,b)=>a[4]-b[4]);
sel.innerHTML=locs.map((r,i)=>`<option value="${i}">${r[1]}${r[0]==='state'?' (US state)':''}: ${fmt(r[4])} g/kWh</option>`).join('');
sel.value=String(locs.findIndex(r=>r[1]==='Malaysia'));
const it=$('#ax-it'), pue=$('#ax-pue');
function calc(){
  const r=locs[+sel.value], mw=+it.value, p=+pue.value;
  $('#ax-it-v').textContent=fmt(mw)+' MW'; $('#ax-pue-v').textContent=p.toFixed(2);
  const mwh=mw*p*8760*0.7, t=mwh*r[4]/1000, best=mwh*locs[0][4]/1000;
  $('#ax-twh').textContent=fmt(mwh/1e6,2)+' TWh';
  $('#ax-t').textContent=fmt(Math.round(t/100)*100)+' t CO2e';
  $('#ax-cmp').textContent= r===locs[0] ? 'This is the cleanest grid in the data.' : `The same site in ${locs[0][1]} would emit about ${fmt(Math.round(best/100)*100)} t, roughly ${fmt(t/best)} times less.`;
}
[sel,it,pue].forEach(x=>x.addEventListener('input',calc)); calc();
})();
