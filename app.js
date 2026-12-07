"use strict";
const P=window.PORTFOLIO;
const T={
en:{skip:"Skip to content",navHome:"Home",navResearch:"Research",navCredentials:"Credentials",navExperience:"Experience",eyebrow:"ACADEMIC & PROFESSIONAL PORTFOLIO",affiliation:"Peking University · School of Information Management",intro:"I am an undergraduate student in Big Data Management and Application at Peking University, exploring the reliability and reasoning capabilities of large language models.",explore:"Explore my work",portrait:"HYUNWOO BAE",status:"Undergraduate · Expected graduation July 2027",location:"Beijing, China",educationKicker:"01 / BACKGROUND",educationTitle:"Education",university:"Peking University",department:"School of Information Management",major:"Big Data Management and Application",graduation:"Expected Jul 2027",researchKicker:"02 / FOCUS",researchTitle:"Research & projects",researchNote:"Selected research interests and current directions.",publicationsTitle:"Publications & preprints",credentialsKicker:"03 / QUALIFICATIONS",credentialsTitle:"Credentials & skills",credentialsNote:"Language qualifications and technical interests.",skillsTitle:"Technical areas",experienceKicker:"04 / ACTIVITIES",experienceTitle:"Experience & activities",awardsTitle:"Awards & honors",footer:"Academic & professional portfolio",backTop:"Back to top ↑",openFile:"Open original ↗",proof:"View certificate",cv:"Download CV",email:"Email",more:"View details ↗",close:"Close",pdf:"Open the PDF using the link below if the preview is not available."},
zh:{skip:"跳转至正文",navHome:"首页",navResearch:"科研与项目",navCredentials:"资质与技能",navExperience:"经历",eyebrow:"个人学术与职业主页",affiliation:"北京大学 · 信息管理系",intro:"我目前就读于北京大学信息管理系大数据管理与应用专业，研究兴趣主要集中在大语言模型的可靠性与推理能力。",explore:"查看研究方向",portrait:"裴贤优",status:"本科生 · 预计2027年7月毕业",location:"中国 · 北京",educationKicker:"01 / 教育背景",educationTitle:"教育经历",university:"北京大学",department:"信息管理系",major:"大数据管理与应用",graduation:"预计2027年7月毕业",researchKicker:"02 / 研究方向",researchTitle:"科研与项目",researchNote:"主要研究兴趣与当前研究方向。",publicationsTitle:"学术论文与预印本",credentialsKicker:"03 / 专业能力",credentialsTitle:"资质与技能",credentialsNote:"语言能力与技术方向。",skillsTitle:"技术领域",experienceKicker:"04 / 实践经历",experienceTitle:"经历与活动",awardsTitle:"荣誉与奖项",footer:"个人学术与职业主页",backTop:"返回顶部 ↑",openFile:"打开原件 ↗",proof:"查看证书",cv:"下载简历",email:"电子邮件",more:"查看详情 ↗",close:"关闭",pdf:"如无法预览，请使用下方链接打开PDF。"},
ko:{skip:"본문으로 이동",navHome:"홈",navResearch:"연구·프로젝트",navCredentials:"자격·역량",navExperience:"경험",eyebrow:"학술 및 커리어 포트폴리오",affiliation:"북경대학교 · 정보관리학과",intro:"북경대학교 정보관리학과 빅데이터 관리 및 응용 전공 학부생으로, 대규모 언어 모델의 신뢰성과 추론 능력에 관심을 두고 연구하고 있습니다.",explore:"연구 분야 살펴보기",portrait:"배현우",status:"학부생 · 2027년 7월 졸업 예정",location:"중국 베이징",educationKicker:"01 / 학력",educationTitle:"학력",university:"북경대학교",department:"정보관리학과",major:"빅데이터 관리 및 응용",graduation:"2027년 7월 졸업 예정",researchKicker:"02 / 연구 분야",researchTitle:"연구 및 프로젝트",researchNote:"주요 연구 관심 분야와 현재 연구 방향",publicationsTitle:"논문 및 프리프린트",credentialsKicker:"03 / 자격 및 역량",credentialsTitle:"자격 및 기술 역량",credentialsNote:"어학 성적과 기술 분야",skillsTitle:"기술 분야",experienceKicker:"04 / 활동",experienceTitle:"경험 및 활동",awardsTitle:"수상 및 장학금",footer:"학술 및 커리어 포트폴리오",backTop:"맨 위로 ↑",openFile:"원본 열기 ↗",proof:"증빙 보기",cv:"이력서 다운로드",email:"이메일",more:"자세히 보기 ↗",close:"닫기",pdf:"미리보기가 표시되지 않으면 아래 링크로 PDF를 열어주세요."}
};
let lang="en", activeProof=null;
try{const saved=localStorage.getItem("portfolio-language"); if(T[saved])lang=saved;}catch{}
const $=id=>document.getElementById(id);
const tr=value=>typeof value==="string"?value:(value?.[lang]||value?.en||"");
const node=(tag,cls,value)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;};
function link(label,url,cls){const a=node("a",cls,label);a.href=url;if(/^https?:/i.test(url)){a.target="_blank";a.rel="noopener noreferrer";}return a;}
function tags(values){const div=node("div","tags");(values||[]).forEach(v=>div.append(node("span","tag",tr(v))));return div;}
function fillList(id,items,make){$(id).replaceChildren(...items.map(make));}
function entry(item){const card=node("article","entry");const body=node("div");body.append(node("h3","",tr(item.title)),node("p","",tr(item.description)));card.append(body);if(item.url)card.append(link(T[lang].more,item.url));return card;}
function render(){
 document.documentElement.lang=lang==="zh"?"zh-CN":lang;
 document.title=tr(P.profile.name)+" | "+T[lang].footer;
 document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(T[lang][k])e.textContent=T[lang][k];});
 document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 $("profile-name").textContent=tr(P.profile.name);$("native-name").textContent=P.profile.nativeName;
 $("close-dialog").setAttribute("aria-label",T[lang].close);
 const actions=$("profile-actions");actions.replaceChildren(link(T[lang].explore+" ↗","#research","button primary"));
 const cv=tr(P.profile.cv);if(cv)actions.append(link(T[lang].cv,cv,"button secondary"));
 for(const [k,l] of [["email",T[lang].email],["github","GitHub"],["linkedin","LinkedIn"],["scholar","Google Scholar"],["orcid","ORCID"]])if(P.profile[k])actions.append(link(l,k==="email"?"mailto:"+P.profile[k]:P.profile[k],"button secondary"));
 if(P.profile.photo&&!$("portrait").querySelector("img")){const img=node("img");img.src=P.profile.photo;img.alt=P.profile.name.en;img.onerror=()=>img.remove();$("portrait").append(img);}
 fillList("research-list",P.research,(item,i)=>{const e=node("article","research-card");e.append(node("span","index",String(i+1).padStart(2,"0")),node("h3","",tr(item.title)),node("p","",tr(item.description)),tags(item.tags));if(item.url)e.append(link(T[lang].more,item.url));return e;});
 fillList("credentials-list",P.credentials,item=>{const e=node("article","credential");const main=node("div");main.append(node("h3","",tr(item.title)),node("p","sub",tr(item.subtitle)),node("span","score",item.score),node("p","sub",tr(item.details)));e.append(main);if(item.proof){const b=node("button","proof");b.type="button";if(item.thumbnail){const thumb=node("img","proof-thumb");thumb.src=item.thumbnail;thumb.alt="";thumb.onerror=()=>thumb.remove();b.append(thumb);}b.append(document.createTextNode(T[lang].proof));b.onclick=()=>showProof(item);e.append(b);}return e;});
 $("skills-list").replaceChildren(...P.skills.map(s=>node("span","tag",tr(s))));
 fillList("experience-list",P.experience,entry);
 for(const [id,list] of [["publications",P.publications],["awards",P.awards]]){$(id+"-section").hidden=!list.length;fillList(id+"-list",list,entry);}
 if(activeProof&&$("proof-dialog").open)$("proof-title").textContent=tr(activeProof.title);
}
function showProof(item){activeProof=item;$("proof-title").textContent=tr(item.title);const target=$("proof-content");target.replaceChildren();if(/\.pdf(?:[?#].*)?$/i.test(item.proof)){const frame=node("iframe");frame.title=tr(item.title);frame.src=item.proof;target.append(frame,node("p","muted",T[lang].pdf));}else{const img=node("img");img.src=item.proof;img.alt=tr(item.title);target.append(img);}$("proof-open").href=item.proof;const d=$("proof-dialog");if(typeof d.showModal==="function")d.showModal();else window.open(item.proof,"_blank","noopener");}
$("close-dialog").onclick=()=>$("proof-dialog").close();
$("proof-dialog").addEventListener("click",e=>{if(e.target===$("proof-dialog"))$("proof-dialog").close();});
$("proof-dialog").addEventListener("close",()=>{activeProof=null;$("proof-content").replaceChildren();});
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;try{localStorage.setItem("portfolio-language",lang);}catch{}render();}));
$("year").textContent=new Date().getFullYear();
render();
