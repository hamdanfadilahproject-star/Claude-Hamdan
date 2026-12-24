// Ilustrasi Natal: jalan berkelok melilit pohon, lampu jalan sebagai hiasan. Tanpa salju, latar malam kota.
const acak=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)},f=n=>n.toFixed(1);
export const natal=(H,{cx=730,atas=400,dasar=1130,lebar=340,teks=[0,0,0,0]}={})=>{
 const tinggi=dasar-atas;let s=`<defs><linearGradient id="nl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B2341"/><stop offset=".55" stop-color="#12345B"/><stop offset="1" stop-color="#2C6DB4"/></linearGradient>
 <radialGradient id="nc"><stop offset="0" stop-color="#F7E3A4" stop-opacity=".5"/><stop offset="1" stop-color="#F7E3A4" stop-opacity="0"/></radialGradient>
 <radialGradient id="np"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="${H}" fill="url(#nl)"/>`;
 for(let i=0;i<80;i++){const bx=acak(i)*1080,by=acak(i+99)*(dasar-160);if(bx>teks[0]&&bx<teks[2]&&by>teks[1]&&by<teks[3])continue;s+=`<circle cx="${f(acak(i)*1080)}" cy="${f(acak(i+99)*(dasar-160))}" r="${f(1+acak(i+7)*1.8)}" fill="#fff" opacity="${f(.25+acak(i+3)*.5)}"/>`}
 // kota
 for(const[l,c,o,h0]of[[0,'#1D4E8A',0,120],[1,'#173F70',40,60]]){let x=-20-o,i=l*40;while(x<1090){const w=62+acak(i+11)*58,h=h0+acak(i+23)*120,y=dasar-h;s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h+90)}" fill="${c}"/>`;
  if(l)for(let a=0;a*20+14<w-12;a++)for(let b=0;b*26+16<h;b++)if(acak(i*31+a*7+b*13)>.55)s+=`<rect x="${f(x+12+a*20)}" y="${f(y+14+b*26)}" width="9" height="13" fill="#F2CF72" opacity=".75"/>`;x+=w+4;i++}}
 s+=`<path d="M0 ${dasar-44} Q540 ${dasar-70} 1080 ${dasar-30} V${H} H0Z" fill="#0F2D4F"/>`;
 // pohon
 const n=6,sisi=t=>lebar*(.05+.95*t);
 s+=`<circle cx="${cx}" cy="${atas}" r="230" fill="url(#nc)"/>`;
 for(let i=n;i>=1;i--){const y1=atas+tinggi*Math.max(0,(i-1.55)/n),y2=atas+tinggi*i/n,b=sisi(i/n)+22,a=i===1?0:sisi((i-1.55)/n)*.5,dr=26;
  s+=`<path d="M${f(cx-a)} ${f(y1)} L${f(cx-b)} ${f(y2)} Q${f(cx-b*.5)} ${f(y2+dr)} ${cx} ${f(y2+dr*.7)} V${f(y1)}Z" fill="${i%2?'#2E7A5B':'#2A7053'}"/><path d="M${f(cx+a)} ${f(y1)} L${f(cx+b)} ${f(y2)} Q${f(cx+b*.5)} ${f(y2+dr)} ${cx} ${f(y2+dr*.7)} V${f(y1)}Z" fill="${i%2?'#1F5A43':'#1B513C'}"/>`}
 // jalan: melilit turun, lalu keluar ke kiri depan
 const pt=[],K=5.5,N=900;for(let i=0;i<=N;i++){const u=i/N,t=.1+.86*Math.pow(u,.86),A=sisi(t)*.86;pt.push([cx+A*Math.sin(u*K*Math.PI),atas+tinggi*t,6+34*t])}
 const e=pt.at(-1),q=pt.at(-6),d0=Math.hypot(e[0]-q[0],e[1]-q[1]),ux=(e[0]-q[0])/d0,uy=(e[1]-q[1])/d0;
 const B=[[e[0],e[1]],[e[0]+ux*110,e[1]+uy*110],[e[0]-90,dasar+12],[-80,dasar+4]];
 for(let i=1;i<=200;i++){const t=i/200,m=1-t;pt.push([0,1].map(k=>m*m*m*B[0][k]+3*m*m*t*B[1][k]+3*m*t*t*B[2][k]+t*t*t*B[3][k]).concat(e[2]+8*t))}
 const lintas=(tambah,c)=>{let o='';for(let i=1;i<pt.length;i++)o+=`<path d="M${f(pt[i-1][0])} ${f(pt[i-1][1])}L${f(pt[i][0])} ${f(pt[i][1])}" stroke="${c}" stroke-width="${f(pt[i][2]*tambah)}"/>`;return `<g stroke-linecap="round" fill="none">${o}</g>`};
 s+=lintas(1.28,'#F3F5F7')+lintas(1.04,'#2A3542');
 let j=0,g='',lampu=[],lj=0;for(let i=1;i<pt.length;i++){const[a,b,w]=pt[i-1],[c,d]=pt[i],l=Math.hypot(c-a,d-b)/w;j+=l;lj+=l*w;if(j%1.5<.75)g+=`<path d="M${f(a)} ${f(b)}L${f(c)} ${f(d)}" stroke-width="${f(w*.09)}"/>`;const jarak=62+w*1.5;if(lj>jarak){lj=0;if(i<N&&i>40)lampu.push([c,d,w])}}
 s+=`<g stroke="#F2CF72" fill="none">${g}</g>`;
 for(const[x,y,w]of lampu){const h=w*1.35,k=w*.62,yy=y-w*.62;s+=`<path d="M${f(x)} ${f(yy)}V${f(yy-h)}" stroke="#DCE5EE" stroke-width="${f(Math.max(1.6,w*.08))}"/><circle cx="${f(x)}" cy="${f(yy-h)}" r="${f(k*1.5)}" fill="url(#np)"/><circle cx="${f(x)}" cy="${f(yy-h)}" r="${f(k*.36)}" fill="#FFF1C4"/>`}
 // bintang
 const r1=58,r2=24;let p='';for(let i=0;i<10;i++){const r=i%2?r2:r1,a=-Math.PI/2+i*Math.PI/5;p+=(i?'L':'M')+f(cx+r*Math.cos(a))+' '+f(atas-14+r*Math.sin(a))}
 return s+`<path d="${p}Z" fill="#F2CF72" stroke="#F2CF72" stroke-width="8" stroke-linejoin="round"/>`};
