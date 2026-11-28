document.documentElement.classList.add("js");
const IMG={logo:"images/logo.webp",logolight:"images/logolight.webp",ekusher:"images/ekusher.webp",noholi:"images/noholi.webp",pd1:"images/pd1.webp",nlf23:"images/nlf23.webp",ifll24:"images/ifll24.webp",agm24:"images/agm24.webp",german:"images/german.webp",nlf24:"images/nlf24.webp",ifll25:"images/ifll25.webp",a7:"images/a7.webp",alo:"images/alo.webp",nlf25:"images/nlf25.webp",a8:"images/a8.webp",pd2:"images/pd2.webp",contact:"images/contact.webp"};
const TL=[
["ekusher","2021","Ekusher ’21","A February celebration of the mother language (1–20 February) with four divisions: একুশের দ্রুতি, বর্ণমেলা, মোদের বাংলা and বাকযুদ্ধ."],
["noholi","Event","Noholi","A language celebration on stage, shared with university guests and members."],
["pd1","Event","First Presentation Day","Students present on varied topics in English, the start of one of the club’s signature programs."],
["nlf23","2023","National Language Fest 2023","1–2 December at BAU, Mymensingh. Competition on day one, session and prize giving on day two, with segments in Bangla, English, Nepali, Japanese and French."],
["ifll24","2024","Inter-Faculty Language League 2024","Faculties of the university compete across language segments, as individuals or teams."],
["agm24","2024","Annual General Meeting and Iftaar Mahfil","21 March 2024, Gallery, Faculty of Agricultural Economics & Rural Sociology."],
["german","Course","German language course","Beyond English, members also work with German and Japanese."],
["nlf24","2024","National Language Fest 2024","Competition, session and combo registrations. Over 280 students from 15 universities took part, as reported by Prothom Alo."],
["ifll25","2025","Inter-Faculty Language League 2025","The league returns with individual and team registration."],
["a7","2025","7 years anniversary","Exploring the world of language since 2018."],
["alo","2025","Featured in Prothom Alo","On 21 September 2025 the national daily covered the club and its festival."],
["nlf25","2025","National Language Fest 2025","5–6 December on campus: 10 competition segments, 25 distinct winners, 40K prize money, a speakers session and a language arts cultural fair."],
["pd2","2026","Presentation Day, once again","7 September 2026: “Who decides what BAU students eat? Choice, budget or environment?”"],
["a8","2026","8th anniversary","Eight years of festivals, leagues and sessions, celebrated together."]];
const EV=[
["nlf25","National Language Fest","Our flagship, open to students nationwide: competitions, a session with speakers, a cultural fair and a prize giving ceremony."],
["ifll25","Inter-Faculty Language League","Faculties of BAU compete as teams or individuals across language segments."],
["pd1","Presentation Day","Students take the floor to present on a topic in English. The best go on to a final presentation."],
["german","Online and offline sessions","Hands-on sessions through the year, on campus and online, including a daily Word of the Day group."]];
const card=(k,tag,t,d)=>`<article class="card"><img loading="lazy" src="${IMG[k]}" alt="${t}"><div class="b">${tag?`<span class="tag">${tag}</span>`:""}<h3>${t}</h3><p>${d}</p></div></article>`;
document.getElementById("tl").innerHTML=TL.map(([k,g,t,d])=>`<li class="rv">${card(k,g,t,d)}</li>`).join("");
document.getElementById("ev").innerHTML=EV.map(([k,t,d],i)=>`<li class="rv" style="--d:${i*.1}s">${card(k,"",t,d)}</li>`).join("");
document.querySelectorAll("img[data-img]").forEach(i=>i.src=IMG[i.dataset.img]);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
const b=document.querySelector(".burger"),m=document.getElementById("menu");
b.onclick=()=>{const o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)};
m.onclick=e=>{if(e.target.closest("a")){m.classList.remove("open");b.setAttribute("aria-expanded","false")}};
