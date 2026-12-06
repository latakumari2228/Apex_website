// Client onboarding page logic (from the original page). Answers autosave in this browser and are sent to the Google Form on submit.
{
const FORM="https://docs.google.com/forms/d/e/1FAIpQLSfcJTBXyLqFZfkfXG9ZwysYeSUvAkw0DXtrbYDYRuDKoXrJQw/formResponse";
const KEY="apex-onboard-v2";

const CH=[
 {n:"The company",t:"First, the paperwork.",s:"Who you are, how to reach you, and who signs off.",c:"The boring bit. It's short. We timed it."},
 {n:"The product",t:"Now tell us what you sell.",s:"Products, margins, offers and the operational stuff that keeps you up at night.",c:"The more honest this is, the less of your money we spend finding out."},
 {n:"The customer",t:"Who buys from you, and why?",s:"Your ideal customer, the problem you solve, and who else wants their attention.",c:"Most of our best ads start on this page."},
 {n:"The goals",t:"Where are we taking this?",s:"Goals, targets, budget, and what success looks like to you.",c:"The part where you dream a little. Out loud."},
 {n:"Marketing to date",t:"What's been tried already?",s:"Channels, wins, flops, and the tools that measure them.",c:"No judgement. We've seen worse. Probably."},
 {n:"Website & tracking",t:"Where traffic turns into money.",s:"Or quietly doesn't. Tracking, checkout and the links we should study.",c:"Three questions. Usually the most expensive three."},
 {n:"Creative",t:"The thumb-stopping department.",s:"What you're making now, what you already have, and what's off-limits.",c:"Our creative team is reading over your shoulder."},
 {n:"Retention",t:"Bringing customers back.",s:"Email, WhatsApp, flows, and who handles the humans.",c:"The cheapest sale is always the second one."},
 {n:"Access & process",t:"Last chapter. The keys.",s:"Who grants access, where your assets live, and the dates that matter.",c:"Almost done. The good kind of almost."}
];

const Q=[
 {k:"brand",s:0,id:314104256,t:"text",req:1,q:"What's the brand called?",ph:"e.g. Kaavya Living",help:"The name on the box, not the one on the GST certificate."},
 {k:"site",s:0,id:486022067,t:"url",req:1,q:"Where does {brand} live online?",ph:"yourbrand.com",help:"Website or store URL. We'll be studying it properly after this."},
 {k:"name",s:0,id:1112549290,t:"text",req:1,q:"And who are we talking to?",ph:"Your full name",help:"So the team knows who to thank."},
 {k:"role",s:0,id:1860948721,t:"text",req:1,q:"What's your role at {brand}, {first}?",ph:"Type it, or tap one below",chips:["Founder","Co-founder","Marketing head","Growth manager","Brand manager"]},
 {k:"email",s:0,id:1083929318,t:"email",req:1,q:"Best business email for you?",ph:"you@yourbrand.com",help:"Where the kick-off invite, reports and good news will land."},
 {k:"phone",s:0,id:1652645020,t:"tel",req:1,q:"Phone or WhatsApp, with country code.",ph:"+91 98765 43210",help:"Your WhatsApp group with the team gets made on day one."},
 {k:"gst",s:0,id:1880968740,t:"gst",req:1,q:"Your GSTIN, please.",ph:"24ABCDE1234F1Z5",help:"15 characters. We check it as you type, so you don't have to."},
 {k:"dm",s:0,id:380924849,t:"text",req:1,q:"Who has the final say on marketing and budget approvals?",ph:"Name and role",chips:["Me","My co-founder","Our CEO"]},
 {k:"where",s:0,id:871184620,t:"multi",req:1,other:1,q:"Where do you sell?",opts:["India","International","Both"],help:"Pick all that apply."},
 {k:"cat",s:0,id:69740999,t:"single",req:1,other:1,q:"Which best describes the business?",opts:["D2C / E-commerce","Retail","Services"]},

 {k:"prod",s:1,id:91352419,t:"long",req:1,q:"What do you sell?",ph:"e.g. Handmade cotton kurtas and co-ord sets, plus a small home-linen range.",help:"Your main products or services. Explain it like we're a new customer."},
 {k:"sku",s:1,id:1511051794,t:"list",n:5,req:1,q:"Which 3 to 5 products should we push first?",ph:"Product name or link",help:"Hero SKUs get the budget first. Links help a lot. (80/20, remember?)"},
 {k:"aov",s:1,id:55084186,t:"money",req:0,q:"What does a typical order come to?",help:"Your average order value. A rough number is fine."},
 {k:"margin",s:1,id:770491184,t:"pct",req:0,q:"Roughly what are your gross or contribution margins?",help:"Drag it. Nobody's auditing you. Yet."},
 {k:"rev",s:1,id:555921462,t:"single",req:0,q:"Where's monthly revenue right now?",opts:["Pre-revenue","Below ₹5L","₹5L–₹10L","₹10L–₹25L","₹25L–₹50L","₹50L–₹1Cr","Above ₹1Cr","Prefer to discuss"]},
 {k:"usp",s:1,id:1296042013,t:"long",req:1,q:"What makes {brand} different from everything else in the feed?",ph:"The thing only you can say…",help:"Your USP. Fair warning: “premium quality” doesn't count. Everyone says that."},
 {k:"offers",s:1,id:1414974017,t:"long",req:0,q:"Any offers, bundles, discounts or launches running or planned?",ph:"e.g. Buy 2 get 1 on co-ords till the 15th; festive line in October."},
 {k:"ops",s:1,id:1494712634,t:"long",req:1,q:"Anything operational that could slow us down?",ph:"e.g. COD is 70% of orders, RTO around 25%, restock takes 3 weeks.",help:"Stock, fulfilment, shipping, COD, RTO, cancellations, returns. Better now than at 2x spend.",chips:["None that we know of"]},

 {k:"icp",s:2,id:1277640078,t:"long",req:1,q:"Describe your ideal customer.",ph:"e.g. Women, 25–38, metro cities, buys on Instagram, cares about fabric more than price.",help:"Age, location, interests, how they shop. Paint us a picture."},
 {k:"pain",s:2,id:397642181,t:"long",req:1,q:"What problem does your product solve for them?",ph:"Before {brand}, they had to…",help:"The pain, not the feature."},
 {k:"why",s:2,id:534006866,t:"long",req:1,q:"Why do customers pick you over the alternatives?",help:"In their words, if you have them. Reviews count."},
 {k:"comp",s:2,id:384403435,t:"list",n:5,req:0,q:"Who are your top 5 competitors?",ph:"Brand + website or Instagram link",help:"Brands at your level, not the giants who outspend everyone."},
 {k:"obj",s:2,id:1324012695,t:"long",req:0,q:"What do people say when they don't buy?",ph:"“Too expensive.” “Not sure about the size.” “Never heard of you.”",help:"Every objection is a future ad."},
 {k:"assets",s:2,id:1939596792,t:"long",req:0,q:"Got brand guidelines, logos or a catalogue? Drop the links.",ph:"Google Drive, Dropbox or any folder we can open",help:"So our designers don't have to guess your hex codes."},

 {k:"goals",s:3,id:1000163706,t:"list",n:3,req:1,q:"Your top 3 goals for the next 3 to 6 months.",ph:"A goal you'd celebrate",help:"Specific beats inspiring. “₹25L/month by March” beats “grow a lot”."},
 {k:"prio",s:3,id:219293773,t:"single",req:1,other:1,q:"If you could only pick one priority, which is it?",opts:["Revenue growth","Profitable customer acquisition","Lower CAC","Improve ROAS","Increase repeat purchases / retention","Launch a product","Improve conversion rate"]},
 {k:"target",s:3,id:999107229,t:"money",req:0,q:"What monthly revenue are you working towards?",help:"The number on the sticky note on your monitor."},
 {k:"budget",s:3,id:1676596170,t:"money",req:1,q:"And your monthly marketing and ad budget?",help:"Ad spend you're planning, not our fee."},
 {k:"bench",s:3,id:1136662373,t:"long",req:0,q:"Any target numbers for ROAS, CAC, CPL or conversion rate?",ph:"e.g. ROAS 3x+, CAC under ₹600, CVR around 2%",help:"“We just want it to be profitable” is also an answer."},
 {k:"win",s:3,id:1597006785,t:"long",req:1,q:"Six months from now, what makes you say “hiring Apex was the right call”?",help:"How you'll measure us. We'll hold ourselves to it."},

 {k:"chan",s:4,id:434407208,t:"multi",req:1,other:1,q:"Which channels are live right now?",opts:["Meta Ads","Google Ads","TikTok","Influencer / UGC","Organic Social","SEO","Email","WhatsApp","Affiliate"],help:"Pick all that apply."},
 {k:"worked",s:4,id:730443739,t:"long",req:0,q:"What's worked best so far?",ph:"Campaigns, audiences, offers, creatives…",help:"A Google Drive link to your winners is pure gold."},
 {k:"flop",s:4,id:1009125667,t:"long",req:1,q:"And what hasn't? What are your biggest marketing headaches?",help:"Vent freely. This is a safe space."},
 {k:"reports",s:4,id:128916424,t:"url",req:0,q:"Links to recent campaign reports or dashboards?",ph:"Paste a link",help:"Recommended. Saves us a week of guessing."},
 {k:"tools",s:4,id:1459772622,t:"multi",req:0,other:1,q:"Which analytics or attribution tools are you using?",opts:["GA4","Meta Pixel / CAPI","Google Tag Manager","Shopify Analytics","CRM","Not sure"]},

 {k:"track",s:5,id:2110812058,t:"single",req:1,q:"Is conversion tracking set up and tested?",opts:["Yes","Partially","No","Not sure"]},
 {k:"issues",s:5,id:1124250237,t:"long",req:0,q:"Any known website or checkout issues hurting conversion?",ph:"e.g. Slow on mobile, COD option hidden, coupon field breaks sometimes."},
 {k:"links",s:5,id:323214763,t:"long",req:0,q:"Any website, analytics or store links the team should look at?",ph:"Paste links, one per line"},

 {k:"formats",s:6,id:1817340441,t:"multi",req:1,other:1,q:"Which creative formats are you using right now?",opts:["Static images","Carousels","Reels / short videos","UGC","Founder videos","Product demos","Testimonials"]},
 {k:"lib",s:6,id:1777810722,t:"single",req:1,q:"Do you have product photos, videos, UGC or testimonials already?",opts:["Yes, organised library","Yes, but scattered","Limited","No"]},
 {k:"avoid",s:6,id:459818158,t:"long",req:1,q:"Any rules, claims, words, visuals or competitor mentions we should avoid?",ph:"e.g. Never say “cheap”. No health claims. Don't name Brand X.",help:"Legal says no, founder says never, that kind of thing.",chips:["None, we're relaxed"]},

 {k:"crmuse",s:7,id:541339490,t:"single",req:1,q:"Do you use email or WhatsApp marketing today?",opts:["Both","Email only","WhatsApp only","Neither"]},
 {k:"crm",s:7,id:571275422,t:"text",req:0,q:"Which CRM, email or WhatsApp tools?",ph:"Type, or tap to add",chips:["Klaviyo","Shopify Email","Interakt","WATI","Gallabox","Mailchimp"],add:1},
 {k:"flows",s:7,id:1548778433,t:"long",req:0,q:"Any repeat-purchase, loyalty, abandoned-cart or win-back flows running?",ph:"What's live, and roughly how it performs",help:"If it's “one abandoned-cart email from 2022”, that's fine."},
 {k:"ret",s:7,id:630827504,t:"long",req:0,q:"What are your biggest retention or customer support challenges?"},
 {k:"support",s:7,id:1533298751,t:"text",req:1,q:"Who handles customer support, fulfilment and returns?",ph:"e.g. In-house team of 2 + Shiprocket"},

 {k:"plat",s:8,id:1296914866,t:"multi",req:1,other:1,q:"Which platforms will we need access to?",opts:["Meta Business Manager / Ads","Google Ads","GA4","GTM","Shopify / Website","CRM","Email / WhatsApp platform","Social accounts"],help:"For the scope we've agreed. Pick all that apply."},
 {k:"granter",s:8,id:1898186699,t:"text",req:1,q:"Who can grant us that access?",ph:"Name, role and phone",chips:["Me"]},
 {k:"drive",s:8,id:1608769074,t:"url",req:0,q:"Link to your content folder on Google Drive.",ph:"https://drive.google.com/…",help:"Ideally two folders: Photos (product shots, creatives, by category) and Videos (shoots, influencer content, ads), each in subfolders."},
 {k:"access",s:8,id:1528839300,t:"url",req:0,q:"Link to your access document.",ph:"https://docs.google.com/…",help:"A doc with logins and access details, shared only with the Apex team. Please don't type passwords here. Where a platform allows it, we'll ask for partner access instead."},
 {k:"approver",s:8,id:1530140044,t:"text",req:1,q:"Who approves strategy, budgets and campaign changes?",ph:"Name and role",chips:["Me","Same as above"]},
 {k:"dates",s:8,id:430981836,t:"long",req:0,q:"Any launches, sales or seasonal dates coming up?",ph:"e.g. New collection on 10 Jan, EOSS in Feb, Valentine's bundle",help:"Diwali, EOSS, a product drop, your brand's birthday sale…"},
 {k:"else",s:8,id:1261025989,t:"long",req:0,q:"Last one. Anything else we should know before kick-off?",help:"Pet peeves, past agency trauma, favourite chai order. All useful."}
];

const GST_STATES={"01":"Jammu & Kashmir","02":"Himachal Pradesh","03":"Punjab","04":"Chandigarh","05":"Uttarakhand","06":"Haryana","07":"Delhi","08":"Rajasthan","09":"Uttar Pradesh","10":"Bihar","11":"Sikkim","12":"Arunachal Pradesh","13":"Nagaland","14":"Manipur","15":"Mizoram","16":"Tripura","17":"Meghalaya","18":"Assam","19":"West Bengal","20":"Jharkhand","21":"Odisha","22":"Chhattisgarh","23":"Madhya Pradesh","24":"Gujarat","26":"Dadra & Nagar Haveli and Daman & Diu","27":"Maharashtra","29":"Karnataka","30":"Goa","31":"Lakshadweep","32":"Kerala","33":"Tamil Nadu","34":"Puducherry","35":"Andaman & Nicobar","36":"Telangana","37":"Andhra Pradesh","38":"Ladakh"};
const REV_MID={"Below ₹5L":250000,"₹5L–₹10L":750000,"₹10L–₹25L":1750000,"₹25L–₹50L":3750000,"₹50L–₹1Cr":7500000,"Above ₹1Cr":12000000};
const PHASE=v=>({"Pre-revenue":1,"Below ₹5L":1,"₹5L–₹10L":1,"₹10L–₹25L":2,"₹25L–₹50L":2,"₹50L–₹1Cr":3,"Above ₹1Cr":3})[v];
const PHASE_TXT=["","Phase 1. The “fight or die trying” phase.","Phase 2. The “it works, now why is everything breaking?” phase.","Phase 3. The “customers love you, now don't mess it up” phase."];

const STEPS=[{kind:"intro"}];
CH.forEach((c,ci)=>{STEPS.push({kind:"chapter",s:ci});Q.forEach((q,qi)=>{if(q.s===ci)STEPS.push({kind:"q",qi})})});
STEPS.push({kind:"review"},{kind:"done"});
const REVIEW=STEPS.length-2;

let st={i:0,a:{},o:{},sent:false,ok:true};
let toReview=false;
try{const p=JSON.parse(localStorage.getItem(KEY)||"null");if(p){st.a=p.a||{};st.o=p.o||{};st.last=p.i||0;st.sent=!!p.sent}}catch(e){}
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({a:st.a,o:st.o,i:st.i,sent:st.sent}));$("savedTxt").textContent="saved "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch(e){}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const first=()=>(st.a.name||"").trim().split(/\s+/)[0]||"";
const brand=()=>(st.a.brand||"").trim();
const fill=s=>s.replace("{brand}",brand()||"your brand").replace(", {first}",first()?", "+first():"").replace("{first}",first());
const val=q=>st.a[q.k]??"";
const filled=q=>{const v=val(q);if(Array.isArray(v))return v.some(x=>String(x).trim())&&(!v.includes("__other")||(st.o[q.k]||"").trim()!=="");if(v==="__other")return (st.o[q.k]||"").trim()!=="";return String(v).trim()!==""};
const inr=n=>{if(!isFinite(n)||n<=0)return"";if(n>=1e7)return+(n/1e7).toFixed(2)+" Cr";if(n>=1e5)return+(n/1e5).toFixed(2)+"L";return n.toLocaleString("en-IN")};
const amt=v=>parseFloat(String(v||"").replace(/[^\d.]/g,""))||0;
const cur=v=>(String(v||"").match(/^[^\d\s]+/)||["₹"])[0];
const okGST=v=>/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v);
const answerText=q=>{const v=val(q),o=st.o[q.k]||"";if(Array.isArray(v))return v.filter(x=>String(x).trim()).map(x=>x==="__other"?"Other: "+o:x).join(q.t==="list"?"\n":", ");if(v==="__other")return"Other: "+o;return String(v)};
const done=()=>Q.filter(filled).length;
const pct=()=>Math.round(done()/Q.length*100);

const STAMP=(top,mid)=>`<svg class="stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="sc${top.length}" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" stroke-width="1"/><text font-family="Inter Tight, sans-serif" font-size="10.2" font-weight="700" letter-spacing="1.5" fill="currentColor"><textPath href="#sc${top.length}">${top}</textPath></text><text x="60" y="68" text-anchor="middle" font-family="Instrument Serif, serif" font-style="italic" font-size="24" fill="currentColor">${mid}</text></svg>`;

/* ---------- handwritten reactions ---------- */
function react(q){
 const v=val(q), s=typeof v==="string"?v.trim():v;
 if(q.t==="gst"){if(!s)return"";if(s==="Not applicable")return"No problem. We'll sort the paperwork on the call.";if(s.length<15)return(15-s.length)+" to go…";if(!okGST(s))return["Hmm, that doesn't look like a valid GSTIN. Double-check?",1];const n=GST_STATES[s.slice(0,2)];return"Checks out. "+(n?"Registered in "+n+". ":"")+"Proper business. Love that."}
 if(Array.isArray(s)&&!s.some(x=>String(x).trim()))return"";
 if(!s)return"";
 switch(q.k){
  case"brand":return s+". Already sounds like a ₹1 Cr/month brand.";
  case"site":return/\./.test(s)?"Noted. We'll be poking around "+s.replace(/^https?:\/\//,"").replace(/\/$/,"")+" very soon.":["That doesn't look like a URL yet.",1];
  case"name":return first()?"Nice to meet you, "+first()+".":"";
  case"role":return/founder/i.test(s)?"Founder to founder, then. Our favourite kind of call.":"Noted.";
  case"email":return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?(/@(gmail|yahoo|hotmail|outlook)\./i.test(s)?"Works. A brand-domain email looks fancier on invoices, though.":"Perfect."):["That email looks a bit off.",1];
  case"phone":{const d=s.replace(/\D/g,"");return d.length<10?["A few digits short?",1]:(s.startsWith("+")?"WhatsApp group: pending. You've been warned.":["Add the country code, like +91.",1])}
  case"dm":return s==="Me"?"Love a short approval chain.":"Noted. We'll make sure they're on the kick-off call.";
  case"where":return s.includes("International")||s.includes("Both")?"Global ambitions. The time zones will be fun.":"India first. Plenty of runway here.";
  case"cat":return s==="D2C / E-commerce"?"Home turf. This is literally what we do all day.":"Good to know. We'll adjust the playbook.";
  case"sku":{const n=s.filter(x=>x.trim()).length;return n>=3?n+" heroes picked. The budget knows where to go.":n+" so far. 3 to 5 is the sweet spot."}
  case"aov":{const n=amt(s);return n?cur(s)+inr(n)+" per order. "+(n>=2000?"Healthy. Room to spend on acquisition.":"We'll be thinking about bundles."):""}
  case"margin":{if(s==="Not sure")return"Honest. Working this out is week-one stuff.";const n=parseInt(s);return n<30?"Tight. We'll be careful with CAC.":n<60?"Healthy. Room to scale.":"Ooh. Plenty of room to play."}
  case"rev":{const p=PHASE(s);return p?PHASE_TXT[p]:"Fair. We'll talk numbers on the call."}
  case"usp":return/premium quality/i.test(s)?["We said “premium quality” doesn't count. Keep digging.",1]:(s.length>60?"Now that's a hook. Writing it down.":"Good start. One more sentence?");
  case"goals":{const n=s.filter(x=>x.trim()).length;return n===3?"Three goals. We like a client who can count.":n+" of 3."}
  case"target":{const t=amt(s),r=REV_MID[st.a.rev];if(!t)return"";return r?"That's about "+(+Math.max(1,t/r).toFixed(1))+"x where you are now. Ambitious. We like you.":cur(s)+inr(t)+" a month. Noted, and circled.";}
  case"budget":{const b=amt(s),t=amt(st.a.target);if(!b)return"";return t?"To hit "+cur(s)+inr(t)+" on "+cur(s)+inr(b)+", that's a blended ROAS of about "+(t/b).toFixed(1)+"x. Noted.":cur(s)+inr(b)+" a month to work with. Noted.";}
  case"chan":return s.length>=5?s.length+" channels. Busy. We'll find which ones actually pay.":s.length+" live. Focus is underrated.";
  case"track":return({"Yes":"Music to our ears. We'll still test it. Trust, but verify.","Partially":"The most common answer. We'll close the gaps in week one.","No":"Honest. Fixing this comes before spending a rupee.","Not sure":"That's a “no” wearing a hat. We'll check."})[s];
  case"lib":return({"Yes, organised library":"A client with folders. Rare. Treasured.","Yes, but scattered":"Like most of us. We'll organise it.","Limited":"That's what Hook House is for.","No":"Clean slate. Our creative team just got excited."})[s];
  case"crmuse":return s==="Neither"?"That's money on the table. Good news: easy money.":"Good. We'll see how hard it's working.";
  case"plat":return s.length+" platform"+(s.length>1?"s":"")+". We'll send a step-by-step access guide.";
  case"else":return"Thank you. Genuinely.";
 }
 if(q.t==="long"){const w=s.split(/\s+/).length;return w<6?"Keep going, the good stuff is usually in sentence two.":w<40?w+" words. This is helpful.":w+" words. The team will love you."}
 return"";
}

/* ---------- cover ---------- */
function rCover(){
 const back=done()>0&&!st.sent;
 const toc=CH.map((c,i)=>{const n=Q.filter(q=>q.s===i).length;return`<div class="tr"><span class="n">0${i+1}</span><span>${c.n}</span><span class="d"></span><span class="p">${n} q</span></div>`}).join("");
 return`<nav class="hnav"><svg class="apx hlogo" viewBox="0 0 168 70" role="img" aria-label="Apex Consulting"><path class="l1" d="M14.3886 52.0988H0.000976562V20.83H31.7791L43.0614 52.0988H28.695L26.8205 46.8113H16.2631L14.3886 52.0988ZM10.477 39.4371H24.2032L21.5436 31.6703L10.4805 39.4371H10.477Z"/><path class="l2" d="M35.0674 20.83H66.0886C70.2443 20.83 73.438 21.8451 75.6662 23.8716C77.8944 25.9018 79.0085 28.4093 79.0085 31.4015C79.0085 34.3936 77.951 36.8092 75.836 38.8606C73.721 40.9084 71.1745 41.934 68.1965 41.934C65.7137 41.934 63.2379 41.0251 60.7693 39.2072L71.4291 52.0952H46.4028L35.0674 20.83ZM50.7071 27.5923L57.0379 34.5598C57.4624 34.6695 61.5898 34.5598 61.9612 34.5598C63.0399 34.5598 63.9135 34.2309 64.5784 33.5766C65.2433 32.9223 65.5793 32.0593 65.5793 30.9947C65.5793 29.9302 65.2963 29.1132 64.7269 28.5048C64.1575 27.8965 63.3511 27.5923 62.3007 27.5923H50.7071Z"/><path class="l3" d="M121.435 37.1415L109.597 52.1022L74.9189 51.9925L82.6291 20.7485L109.597 20.8334L121.435 35.4333L96.9956 28.6815V32.5543H105.763V40.4024H96.9956V44.254L121.435 37.1415Z"/><path class="lx" d="M123.856 36.2822L111.17 20.8335H126.877L131.666 26.5914L136.242 20.8335L167.939 0.691507L139.563 36.1974L166.581 69.0683L136.904 52.0988L131.754 45.8917L126.795 52.0988H111.173L123.86 36.2787L123.856 36.2822Z"/></svg><span class="vol">Client onboarding · Vol. 07</span><span class="sp"></span><div class="site-nav"><ul class="site-links"><li><a href="/">Apex home</a></li><li><a href="/pages-that-sell/">Pages That Sell</a></li></ul><button class="site-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path class="b-open" d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="b-close" d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><div class="site-menu" id="site-menu"><a href="/">Annual report<span aria-hidden="true">→</span></a><a href="/pages-that-sell/">Pages That Sell<span aria-hidden="true">→</span></a><a href="#" aria-current="page" data-close>Client onboarding<span aria-hidden="true">•</span></a></div></div></nav>
 <div class="cw">
  <div>
   <p class="prep"><i></i>Prepared for: <b>${esc(brand()||"our newest brand")}</b></p>
   <h1>${back?`Welcome back${first()?", "+esc(first()):""}. Your brief is right where you left it.`:"Welcome to Apex. Let's write your brand's next chapter."}</h1>
   <p class="punch">${back?`${done()} of ${Q.length} answered. <span class="pm">${pct()>60?"Nearly there.":"Good start."}</span>`:`Fifteen minutes. <span class="pm">Nine short chapters.</span>`}</p>
   <p class="lede">${back?"Pick up from the next unanswered question, or look over everything first. Nothing's been lost, it all saved as you went.":`Most agencies send a 55-question Google Form at this point. We'd rather you enjoyed it. One question at a time, it <span class="k">saves as you go,</span> and by the last page your team knows ${esc(brand()||"your brand")} almost as well as you do.`}</p>
   <p class="c">${back?"We kept your seat warm.":"It's also the fastest way to your first ad. No pressure."}</p>
   <div class="cta">
    <button class="btn big" type="button" data-go="${back?Math.max(1,st.last||1):1}">${back?"Continue the brief":"Start the brief"} <span class="ar">→</span></button>
    ${back?`<button class="btn ghost" type="button" data-go="${REVIEW}">Review my answers</button><button class="link" type="button" data-reset="1">Start fresh</button>`:`<small>Press <b>Enter ↵</b> to begin.</small>`}
   </div>
  </div>
  <div class="toc" aria-label="Contents">
   <div class="lh"><svg class="apx" style="--ape:#1C5DC9;--xm:#0B0D12"><use href="#apex"/></svg><span>Onboarding brief<br>Vol. 07</span></div>
   <h3>Contents</h3>${toc}
   <p class="c">Chapter 4 is the fun one.</p>
   ${STAMP("ONBOARDING · APEX · VOL 07 · ","day 1")}
  </div>
 </div>`;
}

/* ---------- workspace parts ---------- */
const curCh=()=>{const s=STEPS[st.i];return s.kind==="q"?Q[s.qi].s:s.kind==="chapter"?s.s:9};
function rail(){
 const c=curCh();
 $("toc").innerHTML=CH.map((ch,i)=>{const qs=Q.filter(q=>q.s===i),d=qs.filter(filled).length,all=d===qs.length;return`<button type="button" class="ch ${i===c?"on":""} ${all?"done":""}" data-ch="${i}"><span class="n">${i===c?'<svg class="xmk" aria-hidden="true"><use href="#xmk"/></svg>':"0"+(i+1)}</span><span class="t">${ch.n}</span><span class="p">${all?"✓":d+"/"+qs.length}</span></button>`}).join("")+`<button type="button" class="ch fin ${c===9?"on":""}" data-ch="9"><span class="n">10</span><span class="t">Review & send</span><span class="p"></span></button>`;
 const p=pct();$("meter").style.width=p+"%";$("mpct").textContent=p+"%";$("fpct").textContent=p+"%";
 $("prog").style.width=(st.i/(STEPS.length-1)*100)+"%";
 const cc=c>8?null:CH[c];
 $("strip").innerHTML=`<div class="sl"><span>${cc?`<span class="num">0${c+1}</span> <b>${cc.n}</b>`:"<b>Review & send</b>"}</span><span>${p}% complete</span></div><div class="segs">${CH.map((x,i)=>{const qs=Q.filter(q=>q.s===i);return`<i class="${i===c?"on":""}"><b style="width:${qs.filter(filled).length/qs.length*100}%"></b></i>`}).join("")}</div>`;
}
function file(){
 const a=st.a,b=brand(),p=PHASE(a.rev),t=amt(a.target),bu=amt(a.budget);
 const row=(k,v,n)=>v?`<div class="fr"><span>${k}</span><span class="${n?"num":""}">${esc(v)}</span></div>`:"";
 const one=k=>a[k]==="__other"?st.o[k]:a[k];
 const rows=[row("Contact",[a.name,a.role].filter(Boolean).join(", ")),row("Category",one("cat")),row("Sells in",Array.isArray(a.where)?a.where.filter(x=>x!=="__other").join(", "):""),row("Revenue now",a.rev),row("Avg. order",amt(a.aov)?cur(a.aov)+inr(amt(a.aov)):"",1),row("Margin",a.margin,1),row("Target",t?cur(a.target)+inr(t)+"/mo":"",1),row("Ad budget",bu?cur(a.budget)+inr(bu)+"/mo":"",1),row("ROAS needed",t&&bu?(t/bu).toFixed(1)+"x":"",1),row("Priority",one("prio")),row("Tracking",a.track)].join("");
 const ch=Array.isArray(a.chan)&&a.chan.length?`<div class="ftags">${a.chan.map(x=>`<span>${esc(x==="__other"?(st.o.chan||"Other"):x)}</span>`).join("")}</div>`:"";
 $("fbody").innerHTML=`${STAMP("APEX · BRAND FILE · VOL 07 · ",p?"Phase "+p:"—").replace('class="stamp"',`class="stamp ${p?"on":""}"`)}
 <div class="fname ${b?"":"empty"}">${esc(b||"Your brand here")}</div>
 ${a.site?`<div class="fsite">${esc(a.site)}</div>`:""}
 ${rows?`<div class="frows">${rows}</div>${ch}`:`<p class="fempty">This page fills in as you answer. It's what your Apex team reads before kick-off.</p>`}
 <p class="c">${pct()===100?"Complete. Chef's kiss.":pct()>50?"Over halfway. The team's already curious.":"Filling in nicely."}</p>`;
 $("fdate").textContent=new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}

function rChapter(s){
 const c=CH[s],qs=Q.filter(q=>q.s===s),req=qs.filter(q=>q.req).length;
 return`<div class="open enter">
 <div class="bign">0${s+1}</div>
 <div class="lab"><b><svg class="xmk" aria-hidden="true"><use href="#xmk"/></svg>Chapter 0${s+1} of 09</b><i></i>${c.n}</div>
 <h2>${c.t}</h2>
 <p class="ld">${c.s}</p>
 <p class="c">${c.c}</p>
 <div class="meta"><span><b>${qs.length}</b> questions</span><span><b>${req}</b> required</span><span>about <b>${Math.max(1,Math.round(qs.length*.3))}</b> min</span></div>
 <div class="nav"><button class="btn" type="button" data-next="1">Begin chapter 0${s+1} <span class="ar">→</span></button><span class="hint">or press <kbd>Enter ↵</kbd></span></div>
 </div>`;
}

function rQ(qi){
 const q=Q[qi],v=val(q),qs=Q.filter(x=>x.s===q.s),num=qs.indexOf(q)+1,L="ABCDEFGHIJ";
 let f="";
 if(q.t==="single"||q.t==="multi"){
  const sel=x=>q.t==="multi"?(Array.isArray(v)&&v.includes(x)):v===x;
  const all=q.opts.concat(q.other?["__other"]:[]);
  f=`<div class="opts" role="group" aria-label="Options">${all.map((o,i)=>`<button type="button" class="opt" data-opt="${esc(o)}" aria-pressed="${sel(o)}"><span class="key">${L[i]}</span><span>${o==="__other"?"Other…":esc(o)}</span></button>`).join("")}</div>${q.other?`<input class="inp" id="other" placeholder="Tell us more" value="${esc(st.o[q.k]||"")}" style="${sel("__other")?"":"display:none"}" aria-label="Other">`:""}`;
 }else if(q.t==="long"){
  f=`<textarea class="inp ta" id="f" rows="4" placeholder="${esc(fill(q.ph||"Type here…"))}" aria-label="${esc(fill(q.q))}">${esc(v)}</textarea>`;
 }else if(q.t==="list"){
  const arr=Array.isArray(v)?v:[];
  f=`<div class="list">${Array.from({length:q.n},(_,i)=>`<div class="li"><b>0${i+1}</b><input class="inp" data-li="${i}" placeholder="${esc(q.ph)}" value="${esc(arr[i]||"")}" aria-label="Item ${i+1}"></div>`).join("")}</div>`;
 }else if(q.t==="money"){
  const c=cur(v),n=amt(v);
  f=`<div class="money"><select id="cur" aria-label="Currency">${["₹","$","€","£","AED "].map(x=>`<option ${x.trim()===c.trim()?"selected":""}>${x}</option>`).join("")}</select><input class="inp" id="f" inputmode="numeric" placeholder="4,50,000" value="${n?n.toLocaleString("en-IN"):""}" aria-label="Amount"></div>`;
 }else if(q.t==="pct"){
  const ns=v==="Not sure",n=parseInt(v)||40;
  f=`<div class="pct"><div class="rd"><span style="color:var(--slate)">Margin</span><output id="po">${ns?"?":(v?n+"%":"—")}</output></div><input type="range" id="f" min="0" max="90" step="5" value="${n}" style="--p:${n/90*100}%" aria-label="Margin percent"><div class="ticks"><span>0%</span><span>30%</span><span>60%</span><span>90%</span></div></div><div class="chips"><button type="button" class="chip" id="ns" aria-pressed="${ns}">Not sure</button></div>`;
 }else{
  const type={email:"email",tel:"tel",url:"url"}[q.t]||"text";
  f=`<input class="inp" id="f" type="${type}" ${q.t==="gst"?'maxlength="15" style="font-family:var(--mono);letter-spacing:.06em;text-transform:uppercase"':""} placeholder="${esc(q.ph||"")}" value="${esc(v||(q.t==="tel"?"+91 ":""))}" autocomplete="${({name:"name",email:"email",phone:"tel",site:"url",brand:"organization",role:"organization-title"})[q.k]||"off"}" aria-label="${esc(fill(q.q))}">`;
 }
 const chips=q.chips?`<div class="chips">${q.chips.map(c=>`<button type="button" class="chip" data-chip="${esc(c)}">${q.add?"+ ":""}${esc(c)}</button>`).join("")}</div>`:"";
 const n=q.opts?q.opts.length+(q.other?1:0):0;
 const hint=q.t==="long"?`<kbd>Ctrl</kbd> + <kbd>Enter ↵</kbd> to continue`:q.t==="single"?`press <kbd>A</kbd>–<kbd>${L[n-1]}</kbd> to choose`:q.t==="multi"?`letters to toggle, <kbd>Enter ↵</kbd> to continue`:`press <kbd>Enter ↵</kbd>`;
 return`<button class="back" type="button" data-prev="1">← Back</button>
 <div class="enter">
 <div class="lab"><b><svg class="xmk" aria-hidden="true"><use href="#xmk"/></svg>0${q.s+1}.${String(num).padStart(2,"0")}</b><i></i>${CH[q.s].n} · ${num} of ${qs.length}<em>${q.req?"required":"optional"}</em></div>
 <h2 class="qh">${esc(fill(q.q))}${q.req?' <span class="rq">*</span>':""}</h2>
 ${q.help?`<p class="help c">${esc(fill(q.help))}</p>`:""}
 <div class="field">${f}${chips}${q.t==="gst"?`<div><button class="skip" type="button" data-na="1">Not registered for GST?</button></div>`:""}<div class="react" id="react"></div></div>
 <div class="nav"><button class="btn" type="button" data-next="1">${toReview?"Back to review":"Next"} <span class="ar">→</span></button>${q.req?"":`<button class="skip" type="button" data-skip="1">Skip this one</button>`}<span class="hint">${hint}</span></div>
 </div>`;
}

function rReview(){
 const miss=Q.filter(q=>q.req&&!filled(q));
 return`<button class="back" type="button" data-prev="1">← Back</button><div class="enter">
 <div class="lab"><b><svg class="xmk" aria-hidden="true"><use href="#xmk"/></svg>10</b><i></i>Review & send</div>
 <h2 class="qh">${miss.length?`Nearly there. <span class="k">${miss.length} to go.</span>`:`That's the whole brief. <span class="k">Look it over.</span>`}</h2>
 <p class="help c">${miss.length?"Tap anything in red to fill it in. You'll come straight back here.":"Fix anything that looks off, then send it to your team."}</p>
 <div style="margin-top:28px;display:flex;flex-direction:column;gap:16px">
 ${CH.map((c,ci)=>`<section style="background:#fff;border:1px solid var(--line);border-radius:22px;padding:8px 22px 4px">
 <div class="lab" style="margin:14px 0 6px"><b>0${ci+1}</b><i></i>${c.n}</div>
 ${Q.filter(q=>q.s===ci).map(q=>{const ok=filled(q),bad=q.req&&!ok;return`<button type="button" data-edit="${Q.indexOf(q)}" style="width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:13px 0;cursor:pointer;min-height:44px"><span><span style="display:block;font-size:14px;color:${bad?"var(--red)":"var(--slate)"}">${esc(fill(q.q))}${q.req?" *":""}</span><span style="display:block;font-size:16px;font-weight:500;white-space:pre-line;overflow-wrap:anywhere;color:${ok?"var(--ink)":"#A9B0C2"}">${ok?esc(answerText(q)):(bad?"Needs an answer":"Skipped")}</span></span><span style="font-size:13px;color:var(--blue);font-weight:600">Edit</span></button>`}).join("")}</section>`).join("")}
 </div>
 <div class="nav"><button class="btn big" type="button" id="send" ${miss.length?"disabled":""}>Send my brief to Apex <span class="ar">→</span></button><span class="c" style="font-size:1.3em">${miss.length?"Fill in the red ones first.":"No take-backs. (There are take-backs. Just message us.)"}</span></div>
 </div>`;
}

function rDone(){
 const ok=st.ok;
 return`<div class="enter">
 <div class="open" style="padding-bottom:clamp(28px,5vw,48px)">
 ${STAMP("APEX · RECEIVED · VOL 07 · ","filed").replace('class="stamp"','class="stamp" style="right:28px;top:28px;color:var(--lime);width:120px;height:120px;animation:stampin .55s cubic-bezier(.3,1.6,.5,1) .5s both"')}
 <div class="lab"><b><svg class="xmk" aria-hidden="true"><use href="#xmk"/></svg>Filed</b><i></i>${done()} answers, ${pct()}% complete</div>
 <h2 style="padding-right:120px">${esc(brand()||"Your brand")}'s brief is <span class="k" style="color:var(--sky)">with the team.</span></h2>
 <p class="ld">${ok?`Thank you${first()?", "+esc(first()):""}. That was the hard part, and you did it properly. From here, the heavy lifting is ours.`:`Thank you${first()?", "+esc(first()):""}. One thing: this preview couldn't reach our inbox, so please copy your answers and send them to your Apex point of contact. They're saved in this browser too.`}</p>
 ${ok?`<p class="c">Welcome to Apex. Let's build something worth bragging about.</p>`:`<div class="nav"><button class="btn" type="button" id="copy">Copy my answers</button><span class="c" id="copyMsg" style="font-size:1.2em"></span></div>`}
 </div>
 <div style="margin-top:22px;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px">
 ${[["01","Your team reads every answer","Strategist, media buyer and creative lead go through your file before anyone books a meeting."],["02","Access, sorted","We send a step-by-step guide for each platform you ticked. No passwords over WhatsApp, please."],["03","Kick-off call","We walk you through what we found and the plan for your first 30 days."]].map(x=>`<div style="background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px;display:flex;flex-direction:column;gap:6px"><span class="num" style="color:var(--blue);font-size:13px">${x[0]}</span><b style="font-size:19px;font-weight:600;letter-spacing:-.02em">${x[1]}</b><span style="color:var(--slate);font-size:15.5px">${x[2]}</span></div>`).join("")}
 </div>
 <div class="nav" style="position:static;background:none;margin-left:0;margin-right:0;padding:0"><button class="skip" type="button" data-go="${REVIEW}">Look over my answers</button></div>
 </div>`;
}

/* ---------- render & behaviour ---------- */
function render(){
 const s=STEPS[st.i];
 document.body.dataset.view=s.kind==="intro"?"intro":s.kind;
 if(s.kind==="intro"){$("cover").innerHTML=rCover();window.scrollTo(0,0);return}
 $("stage").innerHTML=s.kind==="chapter"?rChapter(s.s):s.kind==="q"?rQ(s.qi):s.kind==="review"?rReview():rDone();
 rail();file();
 if(s.kind==="q")bindQ(Q[s.qi]);
 const f=$("stage").querySelector("#f,[data-li='0'],.opt");if(f&&matchMedia("(min-width:861px)").matches){f.focus({preventScroll:true});if(f.setSelectionRange&&f.type!=="range"&&f.value){try{f.setSelectionRange(f.value.length,f.value.length)}catch(e){}}}
 window.scrollTo({top:0,behavior:"smooth"});
}
function setReact(q){const r=react(q),el=$("react");if(!el)return;const[t,bad]=Array.isArray(r)?r:[r||"",0];if(el.textContent!==t){el.textContent=t;el.className="react pop"+(bad?" bad":"")}}
function changed(q){setReact(q);file();rail();clearTimeout(changed.t);changed.t=setTimeout(save,400)}

function bindQ(q){
 const S=$("stage"),f=$("f");
 if(q.t==="single"||q.t==="multi"){
  S.querySelectorAll(".opt").forEach(b=>b.onclick=()=>pick(q,b.dataset.opt));
  const o=$("other");if(o)o.oninput=()=>{st.o[q.k]=o.value;changed(q)};
 }else if(q.t==="list"){
  S.querySelectorAll("[data-li]").forEach(inp=>inp.oninput=()=>{const arr=Array.isArray(st.a[q.k])?st.a[q.k].slice():[];arr[+inp.dataset.li]=inp.value;st.a[q.k]=arr;changed(q)});
 }else if(q.t==="money"){
  const upd=()=>{const n=amt(f.value);f.value=n?n.toLocaleString("en-IN"):"";st.a[q.k]=n?$("cur").value.trim()+n.toLocaleString("en-IN"):"";changed(q)};
  f.oninput=upd;$("cur").onchange=upd;
 }else if(q.t==="pct"){
  f.oninput=()=>{st.a[q.k]=f.value+"%";f.style.setProperty("--p",f.value/90*100+"%");$("po").textContent=f.value+"%";$("ns").setAttribute("aria-pressed","false");changed(q)};
  $("ns").onclick=()=>{const on=st.a[q.k]!=="Not sure";st.a[q.k]=on?"Not sure":f.value+"%";$("ns").setAttribute("aria-pressed",on);$("po").textContent=on?"?":f.value+"%";changed(q)};
 }else{
  f.oninput=()=>{if(q.t==="gst"){const p=f.selectionStart;f.value=f.value.toUpperCase().replace(/\s/g,"");f.setSelectionRange(p,p)}st.a[q.k]=f.value;changed(q)};
 }
 S.querySelectorAll("[data-chip]").forEach(c=>c.onclick=()=>{
  const t=c.dataset.chip,el=$("f");
  if(q.add){const list=(el.value||"").split(",").map(x=>x.trim()).filter(Boolean);if(!list.includes(t))list.push(t);el.value=list.join(", ")}else el.value=t;
  st.a[q.k]=el.value;changed(q);el.focus();
 });
 const na=S.querySelector("[data-na]");if(na)na.onclick=()=>{f.value="Not applicable";st.a[q.k]="Not applicable";changed(q)};
 setReact(q);
}
function pick(q,o){
 if(q.t==="single")st.a[q.k]=o;else{const arr=Array.isArray(st.a[q.k])?st.a[q.k].slice():[];const i=arr.indexOf(o);i<0?arr.push(o):arr.splice(i,1);st.a[q.k]=arr}
 $("stage").querySelectorAll(".opt").forEach(b=>{const x=b.dataset.opt;b.setAttribute("aria-pressed",String(q.t==="single"?st.a[q.k]===x:st.a[q.k].includes(x)))});
 const oth=$("other"),show=q.t==="single"?st.a[q.k]==="__other":st.a[q.k].includes("__other");
 if(oth){oth.style.display=show?"":"none";if(show)oth.focus()}
 changed(q);
 if(q.t==="single"&&o!=="__other"){clearTimeout(pick.t);pick.t=setTimeout(next,600)}
}
function go(i){st.i=Math.max(0,Math.min(STEPS.length-1,i));if(STEPS[st.i].kind!=="done")save();$("file").classList.remove("show");render()}
function next(skip){
 const s=STEPS[st.i];
 if(s.kind==="q"&&skip!==true){
  const q=Q[s.qi],r=react(q);
  if(q.req&&!filled(q)){const el=$("react");el.textContent=["This one's required. We'll wait.","Required, sorry. It's a good question though.","Can't skip this one. We tried."][Math.floor(Math.random()*3)];el.className="react pop bad";return}
  if(Array.isArray(r)&&r[1]&&!next.warned){next.warned=1;setReact(q);return}
 }
 next.warned=0;
 if(toReview){toReview=false;go(REVIEW);return}
 go(st.i+1);
}

document.addEventListener("click",e=>{
 const t=e.target.closest("button,a");if(!t)return;
 const d=t.dataset;
 if(d.next)next();
 else if(d.skip)next(true);
 else if(d.prev){toReview=false;go(st.i-1)}
 else if(d.go)go(+d.go);
 else if(d.reset){st.a={};st.o={};st.sent=false;st.last=0;save();go(0)}
 else if(d.edit){toReview=true;go(STEPS.findIndex(x=>x.kind==="q"&&x.qi===+d.edit))}
 else if(d.ch){toReview=false;const c=+d.ch;go(c===9?REVIEW:STEPS.findIndex(x=>x.kind==="chapter"&&x.s===c))}
 else if(t.id==="send")send(t);
 else if(t.id==="copy")copy();
 else if(t.id==="home"){e.preventDefault();st.last=st.i;go(0)}
 else if(t.id==="fbtn")$("file").classList.toggle("show");
 else if(t.id==="fx")$("file").classList.remove("show");
});
document.addEventListener("keydown",e=>{
 const s=STEPS[st.i],tag=(e.target.tagName||"").toLowerCase();
 if(e.key==="Escape"){$("file").classList.remove("show");return}
 if(e.key==="Enter"){
  if(tag==="button"||tag==="select")return;
  if(s.kind==="intro"){e.preventDefault();$("cover").querySelector("[data-go]").click();return}
  if(s.kind==="chapter"){e.preventDefault();next();return}
  if(s.kind!=="q")return;
  if(tag==="textarea"&&!(e.metaKey||e.ctrlKey))return;
  e.preventDefault();next();return;
 }
 if(s.kind==="q"&&tag!=="input"&&tag!=="textarea"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&/^[a-j]$/i.test(e.key)){
  const q=Q[s.qi];if(q.t!=="single"&&q.t!=="multi")return;
  const all=q.opts.concat(q.other?["__other"]:[]),i=e.key.toUpperCase().charCodeAt(0)-65;
  if(all[i]!==undefined){e.preventDefault();pick(q,all[i])}
 }
});

/* send straight into the existing Google Form, so answers land in the same response sheet */
async function send(btn){
 btn.disabled=true;btn.innerHTML="Sending…";
 const body=new URLSearchParams();
 Q.forEach(q=>{
  const v=val(q),e="entry."+q.id;
  const put=x=>{if(x==="__other"){body.append(e,"__other_option__");body.append(e+".other_option_response",st.o[q.k]||"")}else body.append(e,x)};
  if(q.t==="multi")(Array.isArray(v)?v:[]).forEach(put);
  else if(q.t==="single"){if(v)put(v)}
  else{const t=answerText(q);if(t.trim())body.append(e,t)}
 });
 body.append("pageHistory","0,1,2,3,4,5,6,7,8");
 let ok=true;
 try{await fetch(FORM,{method:"POST",mode:"no-cors",body})}catch(err){ok=false}
 st.ok=ok;st.sent=ok;save();
 go(STEPS.length-1);
 if(ok)confetti();
}
function copy(){
 const txt=["APEX ONBOARDING BRIEF · "+(brand()||"")].concat(CH.map((c,ci)=>"\n== "+c.n.toUpperCase()+" ==\n"+Q.filter(q=>q.s===ci).map(q=>fill(q.q)+"\n→ "+(answerText(q)||"–")).join("\n\n"))).join("\n");
 const m=$("copyMsg");
 navigator.clipboard.writeText(txt).then(()=>m.textContent="Copied. Paste it into an email or WhatsApp to your Apex contact.",()=>m.textContent="Copying was blocked here. Use “Look over my answers” and screenshot instead.");
}
function confetti(){
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const c=$("fxc"),x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,cols=["#255DC8","#8FB0FF","#C6FF3D","#0B0D12"];
 const ps=Array.from({length:150},()=>({x:W/2,y:H*.3,vx:(Math.random()-.5)*16,vy:Math.random()*-14-4,r:Math.random()*7+4,c:cols[Math.floor(Math.random()*4)],a:Math.random()*6}));
 let n=0;(function tick(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++n<170)requestAnimationFrame(tick);else x.clearRect(0,0,W,H)})();
}

render();
}

// ===== Site navigation: phone menu on the cover =====
// The cover is re-drawn by render(), so the clicks are handled on the document.
document.addEventListener('click', (e) => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const set = (on) => {
    nav.classList.toggle('on', on);
    const btn = nav.querySelector('.site-burger');
    btn.setAttribute('aria-expanded', String(on));
    btn.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  };
  if (e.target.closest('.site-burger')) return set(!nav.classList.contains('on'));
  if (e.target.closest('[data-close]')) {
    e.preventDefault();
    return set(false);
  }
  if (!nav.contains(e.target)) set(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelector('.site-nav')?.classList.remove('on');
});

