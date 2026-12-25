'use strict';
const $=id=>document.getElementById(id);
const skills=[
 {code:'SOC',title:'Security Operations & Incident Response',desc:'Practical SIEM monitoring, log analysis, incident response support, endpoint protection and documented escalation.',tags:['Splunk','Wazuh','Antivirus','EDR','Log Analysis','Incident Documentation']},
 {code:'VAPT',title:'Vulnerability Assessment & Penetration Testing',desc:'Black-box web application testing, OWASP Top 10, vulnerability validation and remediation reporting.',tags:['SQL Injection','XSS','CSRF','SSRF','Broken Access Control','Command Injection','Security Misconfigurations']},
 {code:'NET',title:'Networking & Network Security',desc:'Network traffic analysis, perimeter hardening, secure connectivity and networking fundamentals.',tags:['TCP/IP','DNS','DHCP','Routing & Switching','Firewalls','VLAN','ACL','Wireshark']},
 {code:'SYS',title:'Infrastructure & Identity Security',desc:'Active Directory administration, Group Policy, password and access controls, endpoint security and system hardening.',tags:['Active Directory','Group Policy','Windows Hardening','Linux Hardening','SSH','Patch Management','Access Controls']},
 {code:'VM',title:'Vulnerability Management & Reporting',desc:'Vulnerability scanning, manual validation, security impact documentation and risk-based remediation recommendations.',tags:['Nessus','OpenVAS','Risk Assessment','Security Assessment Reports','Remediation']},
 {code:'RE',title:'Malware Analysis & Reverse Engineering',desc:'Additional exposure to reverse engineering and foundational static and dynamic malware analysis.',tags:['Ghidra','IDA Pro','Static Malware Analysis','Dynamic Malware Analysis']}
];
const tools=[
 ['Web Application Security','Resume & Practice',['Burp Suite','OWASP ZAP','SQLmap','cURL']],
 ['Vulnerability Assessment','Resume & Practice',['Nessus','OpenVAS']],
 ['Network Discovery & Analysis','Resume & Practice',['Nmap','Wireshark']],
 ['SIEM & Monitoring','Resume & Practice',['Splunk','Wazuh']],
 ['Security Testing & Password Auditing','Resume & Practice',['Metasploit','Hydra','John the Ripper']],
 ['Reverse Engineering','Resume & Practice',['Ghidra','IDA Pro']],
 ['Operating Systems & Virtualization','Hands-On Lab',['Kali Linux','VirtualBox','Windows','Linux / RHEL']],
 ['Application Security Code & Secret Scanning','Hands-On Lab',['Semgrep','Gitleaks','Firebase Emulator','Firestore Rules']],
 ['Mobile App Testing Environment','Lab Environment',['Android Studio','ADB']],
 ['Threat Detection & Rule Writing','Learning & Exercises',['YARA','Snort','Suricata']],
 ['Systems & Identity Administration','IT Experience',['Active Directory','Group Policy','SSH','RDP','LogMeIn','Endpoint Antivirus / EDR']],
 ['Practical Learning Platforms','Training',['TryHackMe','PortSwigger Web Security Academy']]
];
const cases=[
 {tag:'PROFESSIONAL EXPERIENCE',title:'Web Application VAPT',summary:'Conduct black-box web assessments, identify and validate OWASP Top 10 security issues, and communicate remediation guidance.',scope:'Professional responsibilities at DSR SecureTech. Client application names and target details remain confidential.',method:'Assess web applications with Burp Suite, Nessus and Nmap; examine request and response behavior and manually validate suspected security weaknesses.',result:'Resume-documented experience identifying and validating SQL Injection, XSS, CSRF and application misconfigurations. Findings are documented with security impact and remediation guidance.',remediation:'Recommend context-appropriate fixes, including access-control enforcement, secure session controls and input validation, followed by retesting.'},
 {tag:'PROFESSIONAL EXPERIENCE',title:'Network Security & Incident Response',summary:'Analyze network traffic with Wireshark and assist with network incident isolation, resolution and perimeter hardening.',scope:'Professional responsibilities at DSR SecureTech; no incident identities, client networks or event counts disclosed.',method:'Review packet and network behavior, isolate reported security issues and support resolution and hardening.',result:'Practical experience supporting incident response and network security activities, as documented in the supplied resume.',remediation:'Document observations, recommend hardening measures and escalate unresolved issues through authorized workflows.'},
 {tag:'AUTHORIZED LOCAL LAB',title:'Role-Based Access Control Validation',summary:'Test identity boundaries and Firebase Firestore permissions against unauthorized access and role escalation.',scope:'Local development ZIP and Firebase emulator only; project identity and internal data withheld.',method:'Reviewed Firestore rules and tested anonymous access, unknown collections, role changes and session-record permissions.',result:'Anonymous listing of restricted users/projects and unauthorized role or session changes were denied during tested scenarios. A readable connection check was expected behavior; no confirmed authorization bypass claimed.',remediation:'Maintain deny-by-default rules, server-side role enforcement, negative authorization tests and regression testing.'},
 {tag:'PROFESSIONAL EXPERIENCE',title:'Endpoint & Identity Security',summary:'Administered Active Directory, GPO, patch management, endpoint protection and secure Windows configurations.',scope:'Senior Desktop Support Engineer role at Dev IT Services Pvt. Ltd.',method:'Enforced password and access-control policies, maintained Windows patching and endpoint protection, reviewed system and security logs, and supported incident escalation through tickets.',result:'Resume-documented experience supporting endpoint security compliance, secure remote access and incident documentation.',remediation:'Maintain security baselines, patch compliance, least-privilege access and documented escalation procedures.'},
 {tag:'PRACTICAL LEARNING',title:'SOC Monitoring & Log Analysis',summary:'Practice SIEM monitoring, alert review and traffic analysis using Splunk, Wazuh and Wireshark.',scope:'Training environments and practice logs; no real organizational telemetry disclosed.',method:'Review security events and packet data, distinguish observable indicators, and practice documenting and escalating relevant signals.',result:'Demonstrates foundational monitoring and log-analysis exposure; no unverified detection accuracy or incident count claimed.',remediation:'Validate alerts with contextual evidence, document triage decisions and follow incident escalation workflows.'},
 {tag:'GUIDED SECURITY LABS',title:'OWASP Web Security Labs',summary:'Hands-on web vulnerability practice through PortSwigger Web Security Academy and TryHackMe.',scope:'Authorized training environments only.',method:'Inspect HTTP behavior and practice validation of common injection, cross-site scripting and access-control weaknesses.',result:'Practical OWASP web security learning, distinct from commercial findings. TryHackMe top 2% ranking is reported in the supplied resume.',remediation:'Apply secure coding and server-side authorization principles, then verify mitigations in the lab.'}
];
const commands={
 help:'Available Commands:\nwhoami · skills · tools · projects · career · certs · contact · resume · clear\nThis Shell Does Not Execute Operating-System Commands.',
 whoami:'Akash Vilas Gaikwad\nCybersecurity Analyst | SOC | VAPT | CEH v13\n3 Years 9 Months IT Experience | Nearly 1 Year Cybersecurity\nPune, Maharashtra, India',
 skills:'Security Operations: Splunk, Wazuh, Endpoint Security, Log Analysis\nVAPT: Burp Suite, Nessus, OpenVAS, Metasploit, SQLmap, Hydra, John the Ripper\nNetworking: Nmap, Wireshark, TCP/IP, DNS, DHCP, Firewalls\nInfrastructure: Linux, Active Directory, Group Policy, Windows Hardening\nReverse Engineering: Ghidra, IDA Pro',
 tools:tools.map(([title,status,names])=>title+' ('+status+'): '+names.join(', ')).join('\n'),
 projects:'Explore Professional VAPT, Network Security, RBAC Validation, Endpoint Security, SOC Monitoring, OWASP Security Labs and Cybercrime Investigation Support.',
 career:'Jan 2026–Present: Junior Security Analyst, DSR SecureTech\nApr 2023–Jan 2026: Senior Desktop Support Engineer, Dev IT Services Pvt. Ltd.\nTotal IT Experience: 3 Years 9 Months | Cybersecurity: Nearly 1 Year\nMCA, 2025 | BCA, 2022',
 certs:'CEH v13 | Institute-Level Training: CCNA, MCSA, RHEL/Linux.',
 contact:'Email: akashvgaikwad3172@gmail.com\nLinkedIn: https://www.linkedin.com/in/akash-gaikwad-115b46233/\nGitHub: https://github.com/Akashgaikwad29\nTryHackMe: https://tryhackme.com/p/AkashGaikwad3172',
 resume:'Use View Resume to See the Public Resume PDF or Download Resume to Save It.'
};
function appendLine(value,cls){const p=document.createElement('p');p.textContent=value;if(cls)p.className=cls;$('output').append(p);$('output').scrollTop=$('output').scrollHeight}
function run(value){const cmd=value.trim().toLowerCase();if(!cmd)return;if(cmd==='clear'){ $('output').replaceChildren();return}appendLine('akash@security:~$ '+value,'green');appendLine(Object.hasOwn(commands,cmd)?commands[cmd]:'Unknown command. Type help to see available commands.');}
['help','whoami','skills','tools','projects','certs','contact','resume'].forEach(cmd=>{const button=document.createElement('button');button.className='chip';button.textContent=cmd;button.addEventListener('click',()=>run(cmd));$('commands').append(button)});
$('terminal-form').addEventListener('submit',e=>{e.preventDefault();run($('cmd').value);$('cmd').value='';$('cmd').focus()});$('clear').addEventListener('click',()=>run('clear'));
function renderSkills(filter){$('skill-grid').replaceChildren();skills.filter(s=>filter==='All'||s.code===filter).forEach(s=>{const el=document.createElement('article');el.className='skill';el.innerHTML='<span class="skill-code">'+s.code+' /</span><h3>'+s.title+'</h3><p>'+s.desc+'</p><div class="skill-tags">'+s.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div>';$('skill-grid').append(el)});}
['All',...skills.map(s=>s.code)].forEach(f=>{const el=document.createElement('button');el.className='tab';el.textContent=f;el.setAttribute('aria-pressed',String(f==='All'));el.addEventListener('click',()=>{$('skill-filter').querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));renderSkills(f)});$('skill-filter').append(el)});renderSkills('All');
function renderTools(filter){$('tools-grid').replaceChildren();tools.filter(([,status])=>filter==='All'||(filter==='Resume & IT Experience'?(status==='Resume & Practice'||status==='IT Experience'):status!=='Resume & Practice'&&status!=='IT Experience')).forEach(([title,status,names])=>{const el=document.createElement('article');el.className='tool-group';el.innerHTML='<h3>'+title+'</h3><p class="tool-status">'+status+'</p><div class="tool-list">'+names.map(n=>'<span class="tool-item"><i aria-hidden="true"></i>'+n+'</span>').join('')+'</div>';$('tools-grid').append(el)});}
['All','Resume & IT Experience','Labs & Learning'].forEach(filter=>{const button=document.createElement('button');button.className='tab tool-tab';button.textContent=filter;button.setAttribute('aria-pressed',String(filter==='All'));button.addEventListener('click',()=>{document.querySelectorAll('.tool-tab').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderTools(filter)});$('tools-filter').append(button)});renderTools('All');
cases.forEach((c,i)=>{const article=document.createElement('article');article.className='case';article.innerHTML='<span class="tag">'+c.tag+'</span><h3>'+c.title+'</h3><p>'+c.summary+'</p><button class="button small">View Details</button>';article.querySelector('button').addEventListener('click',()=>{ $('case-content').innerHTML='<h2>'+c.title+'</h2>'+[['Scope',c.scope],['Approach',c.method],['Observation',c.result],['Remediation / Next Steps',c.remediation]].map(([h,p])=>'<h3>'+h+'</h3><p>'+p+'</p>').join('');$('case-dialog').showModal()});$('case-grid').append(article)});
$('close-dialog').addEventListener('click',()=>$('case-dialog').close());$('case-dialog').addEventListener('click',e=>{if(e.target===$('case-dialog'))$('case-dialog').close()});
$('mode').addEventListener('click',()=>{const active=document.body.classList.toggle('recruiter');$('mode').setAttribute('aria-pressed',String(active));$('mode').textContent=active?'Portfolio Mode':'Recruiter Mode'});
$('print').addEventListener('click',()=>window.print());$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('akashvgaikwad3172@gmail.com');$('copy-status').textContent='Email copied.'}catch{$('copy-status').textContent='Please select and copy the email address above.'}});
const resumeDialog=$('resume-dialog');document.querySelectorAll('[data-resume]').forEach(button=>button.addEventListener('click',()=>resumeDialog.showModal()));$('close-resume').addEventListener('click',()=>resumeDialog.close());resumeDialog.addEventListener('click',e=>{if(e.target===resumeDialog)resumeDialog.close()});
const regions=[['North America',.225,.32],['South America',.33,.67],['Europe',.51,.28],['Africa',.54,.57],['South Asia',.69,.44],['East Asia',.78,.32],['Oceania',.86,.76]];
const signals=[['Unusual Login Pattern','Needs Review','#f3bd66'],['Network Scan Signal','Network Signal','#43def5'],['Endpoint Alert Reviewed','Reviewed','#9afa75'],['DNS Anomaly Indicator','Needs Review','#f3bd66'],['Firewall Event Reviewed','Reviewed','#9afa75'],['Authentication Signal','Network Signal','#43def5']];
const shapes=[[[.07,.31],[.12,.17],[.24,.13],[.30,.21],[.35,.29],[.29,.37],[.29,.43],[.25,.46],[.21,.40],[.15,.4],[.12,.32]],[[.28,.46],[.34,.43],[.39,.52],[.38,.64],[.34,.76],[.31,.87],[.28,.70],[.25,.58]],[[.45,.25],[.48,.17],[.56,.18],[.59,.28],[.53,.35],[.48,.33]],[[.47,.37],[.55,.36],[.61,.47],[.59,.65],[.54,.78],[.49,.64],[.44,.49]],[[.55,.19],[.65,.15],[.78,.19],[.9,.24],[.94,.35],[.83,.43],[.77,.48],[.72,.41],[.69,.57],[.66,.50],[.61,.36],[.55,.34]],[[.78,.68],[.84,.64],[.91,.67],[.94,.76],[.89,.82],[.80,.80]],[[.29,.10],[.36,.07],[.4,.15],[.35,.20]]];
let events=[],count=0,paused=false,timer;
function newEvent(){const r=regions[count%regions.length],sig=signals[(count*5+1)%signals.length];count++;events.unshift({r,sig,id:'SIM-'+String(count).padStart(3,'0')});events=events.slice(0,5);$('event-count').textContent=count;$('event-list').replaceChildren();events.forEach(e=>{const row=document.createElement('div');row.className='event';const b=document.createElement('b');b.textContent=e.sig[0];const span=document.createElement('span');span.textContent=e.sig[1];span.style.color=e.sig[2];const small=document.createElement('small');small.textContent=e.id+' · '+e.r[0];row.append(b,span,small);$('event-list').append(row)});draw()}
function draw(){const canvas=$('map');const box=canvas.getBoundingClientRect();if(!box.width||!box.height)return;const dpr=devicePixelRatio||1;canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr);const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);const w=box.width,h=box.height;ctx.fillStyle='#09151d';ctx.fillRect(0,0,w,h);const P=(x,y)=>[x*w,y*h];ctx.strokeStyle='#15303b';ctx.lineWidth=1;for(let i=1;i<12;i++){ctx.beginPath();ctx.moveTo(w*i/12,0);ctx.lineTo(w*i/12,h);ctx.stroke()}for(let i=1;i<7;i++){ctx.beginPath();ctx.moveTo(0,h*i/7);ctx.lineTo(w,h*i/7);ctx.stroke()}shapes.forEach(s=>{ctx.beginPath();s.forEach(([x,y],i)=>i?ctx.lineTo(...P(x,y)):ctx.moveTo(...P(x,y)));ctx.closePath();ctx.fillStyle='#173642';ctx.fill();ctx.strokeStyle='#386170';ctx.stroke()});regions.forEach(([name,x,y])=>{ctx.fillStyle='#7197a2';ctx.beginPath();ctx.arc(...P(x,y),2.5,0,Math.PI*2);ctx.fill()});events.forEach((e,i)=>{const [x,y]=P(e.r[1],e.r[2]);ctx.beginPath();ctx.strokeStyle=e.sig[2];ctx.globalAlpha=.3;ctx.arc(x,y,i===0?13:8,0,2*Math.PI);ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle=e.sig[2];ctx.beginPath();ctx.arc(x,y,4,0,2*Math.PI);ctx.fill()});ctx.font='11px monospace';ctx.fillStyle='#97adb9';ctx.fillText('ILLUSTRATIVE GLOBAL VIEW',10,18);}
for(let i=0;i<5;i++)newEvent();function start(){timer=setInterval(()=>{if(!document.hidden&&!document.body.classList.contains('recruiter'))newEvent()},4500)}start();$('pause').addEventListener('click',()=>{paused=!paused;$('pause').textContent=paused?'Resume':'Pause';if(paused)clearInterval(timer);else start()});window.addEventListener('resize',draw);if('ResizeObserver'in window)new ResizeObserver(draw).observe($('map'));

// Real-time perspective-projected 3D security network. Decorative only.
(()=>{
 const bg=$('network-bg'), ctx=bg.getContext('2d'), toggle=$('motion-toggle');
 if(!ctx||!toggle)return;
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 let active=!pref.matches,frame=0,W=0,H=0,ratio=1,px=0,py=0,targetX=0,targetY=0,points=[],links=[],last=0;
 function setup(){
   W=innerWidth;H=innerHeight;ratio=Math.min(devicePixelRatio||1,1.65);
   bg.width=Math.round(W*ratio);bg.height=Math.round(H*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);
   const n=W<640?36:80;points=[];links=[];
   // Fibonacci sphere (deterministic 3D distribution) and connectivity by distance.
   for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));points.push({x:r*Math.cos(a),y,z:r*Math.sin(a),green:i%7===0})}
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=points[i],b=points[j];if((a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2<.25)links.push([i,j])}
 }
 function project(p,t){
   const yAngle=t*.00013+px*.24, xAngle=-.15+py*.17, cy=Math.cos(yAngle),sy=Math.sin(yAngle),cx=Math.cos(xAngle),sx=Math.sin(xAngle);
   const x=p.x*cy-p.z*sy,z=p.x*sy+p.z*cy,y=p.y*cx-z*sx,d=p.y*sx+z*cx;
   const radius=Math.min(W*.38,H*.50),perspective=2.8/(3.15-d);
   return {x:W*(W<640?.66:.79)+x*radius*perspective,y:H*.46+y*radius*perspective,d,s:perspective}
 }
 function draw(t){
   if(!active||document.hidden||document.body.classList.contains('recruiter')){frame=0;return}
   frame=requestAnimationFrame(draw);if(t-last<30)return;last=t;
   px+=(targetX-px)*.025;py+=(targetY-py)*.025;
   ctx.clearRect(0,0,W,H);
   const mapped=points.map(p=>project(p,t));
   links.forEach(([a,b])=>{let p=mapped[a],q=mapped[b],alpha=.045+Math.max(0,(p.d+q.d)/2)*.12;ctx.strokeStyle='rgba(67,222,245,'+alpha+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()});
   mapped.forEach((p,i)=>{const glow=.16+Math.max(0,p.d)*.48;ctx.fillStyle=points[i].green?'rgba(154,250,117,'+glow+')':'rgba(67,222,245,'+glow+')';ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1,2*p.s),0,Math.PI*2);ctx.fill()});
   // Depth-graded floor grid, with an animated scanning wave.
   const horizon=H*.69,step=W<640?70:100;
   for(let i=-12;i<=12;i++){ctx.strokeStyle='rgba(67,222,245,0.045)';ctx.beginPath();ctx.moveTo(W*.57+i*24,horizon);ctx.lineTo(W*.57+i*step,H);ctx.stroke()}
   for(let i=1;i<=8;i++){const f=(i/8)**2,y=horizon+(H-horizon)*f;ctx.strokeStyle='rgba(67,222,245,'+(.025+f*.035)+')';ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 }
 function sync(){
   document.body.classList.toggle('motion-off',!active);
   toggle.setAttribute('aria-pressed',String(active));toggle.textContent=active?'Motion: On':'Motion: Off';
   if(active&&!document.hidden&&!document.body.classList.contains('recruiter')){if(!frame)frame=requestAnimationFrame(draw)}
   else{cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,W,H)}
 }
 toggle.addEventListener('click',()=>{active=!active;sync()});
 pref.addEventListener?.('change',e=>{active=!e.matches;sync()});
 addEventListener('resize',()=>{setup();sync()},{passive:true});
 addEventListener('pointermove',e=>{targetX=(e.clientX/W-.5)*2;targetY=(e.clientY/H-.5)*2},{passive:true});
 document.addEventListener('visibilitychange',sync);
 $('mode').addEventListener('click',sync);
 setup();sync();
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){if(active&&!document.body.classList.contains('recruiter'))e.target.classList.add('enter-view');observer.unobserve(e.target)}})},{threshold:.08});document.querySelectorAll('.section:not(.hero)').forEach(el=>observer.observe(el))}
})();
