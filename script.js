/* Captured synchronously while this script first runs, so "अपडेटेड फाइल डाउनलोड करें"
   knows exactly which file (js/app.js) to fetch and rebuild. Do not move this line. */
const SELF_SCRIPT_SRC = document.currentScript ? document.currentScript.src : "js/app.js";

const DEFAULT_SERVICES = [
  {num:"01", slug:"Happy-Card", title:"हैप्पी कार्ड", sub:"Happy Card – हरियाणा रोडवेज फ्री यात्रा",
   docs:["परिवार पहचान पत्र (PPP / Family ID) नंबर — अनिवार्य","आधार कार्ड (मोबाइल नंबर से लिंक होना ज़रूरी)","PPP में दर्ज पारिवारिक आय ₹1 लाख से कम / BPL या अंत्योदय परिवार की श्रेणी","पासपोर्ट साइज फोटो","आवेदक की उम्र 18 वर्ष या अधिक","आवेदन शुल्क ₹50 (ऑनलाइन भुगतान)"],
   note:"ध्यान दें: अगर PPP में आय ₹1 लाख से अधिक दिख रही है, तो पहले आय ठीक करवाएं, तभी Happy Card बनेगा।"},

  {num:"02", slug:"Police-Verification", title:"पुलिस वेरिफिकेशन / चरित्र प्रमाण पत्र", sub:"Police Verification / Character Certificate",
   docs:["आधार कार्ड (पहचान प्रमाण)","वर्तमान व स्थायी पते का प्रमाण","पासपोर्ट साइज फोटो","आवेदन का उद्देश्य (नौकरी, पासपोर्ट, किरायेदार, नौकर रखना आदि)","मोबाइल नंबर (OTP व अपडेट हेतु)","आवेदन शुल्क (लगभग ₹100, प्रकार अनुसार अलग हो सकता है)"]},

  {num:"04", slug:"e-Shram-Card", title:"ई-श्रम कार्ड", sub:"e-Shram Card",
   docs:["आधार कार्ड (मोबाइल नंबर से लिंक)","आधार-लिंक मोबाइल नंबर (OTP हेतु अनिवार्य)","बैंक खाता नंबर + IFSC कोड","पेशा/व्यवसाय की जानकारी (स्वघोषित, कोई प्रमाण पत्र नहीं चाहिए)","शैक्षणिक योग्यता (स्वघोषित, वैकल्पिक)"],
   note:"केवल असंगठित क्षेत्र के मजदूरों (16-59 वर्ष) के लिए, जो EPFO/ESIC सदस्य या आयकरदाता न हों।"},

  {num:"05", slug:"PAN-Card", title:"पैन कार्ड", sub:"PAN Card",
   docs:["आधार कार्ड (पहचान व पते के प्रमाण हेतु)","पासपोर्ट साइज फोटो","मोबाइल नंबर व ईमेल आईडी","हस्ताक्षर (स्कैन या फॉर्म पर)","जन्मतिथि प्रमाण (10th या जन्म प्रमाण पत्र)"],
   note:"अगर आप 18 साल से ऊपर हैं तो फोटो और साइन की ज़रूरत नहीं है।"},

  {num:"06", slug:"Aadhaar-Download", title:"आधार कार्ड डाउनलोड", sub:"Aadhaar Download",
   docs:["आधार नंबर","आधार से रजिस्टर्ड मोबाइल नंबर (OTP हेतु)","बायोमेट्रिक (यदि मोबाइल रजिस्टर्ड नहीं है — बायोमेट्रिक आधार से डाउनलोड)"]},

  {num:"07", slug:"Sarkari-Yojanaye", title:"सभी सरकारी योजनाएँ", sub:"सामान्य आवेदन दस्तावेज़",
   docs:["आधार कार्ड","परिवार पहचान पत्र (PPP / Family ID)","बैंक पासबुक (खाता नंबर + IFSC)","पासपोर्ट साइज फोटो","मोबाइल नंबर","योजना अनुसार अतिरिक्त प्रमाण पत्र — आय / जाति / निवास / EWS प्रमाण पत्र (जो योजना मांगे)"],
   note:"हर योजना की पात्रता व दस्तावेज़ अलग होते हैं — ऊपर दी गई सूची सामान्य है, आवेदन से पहले योजना विशेष की शर्तें जरूर जांच लें।"},

  {num:"08", slug:"Sarkari-Naukri-Form", title:"सभी सरकारी नौकरी के फॉर्म", sub:"Government Job Forms",
   docs:["आधार कार्ड","शैक्षणिक योग्यता प्रमाण पत्र (मार्कशीट/डिग्री)","पासपोर्ट साइज फोटो व स्कैन हस्ताक्षर","जाति प्रमाण पत्र (यदि आरक्षण श्रेणी में आवेदन)","आय प्रमाण पत्र / EWS प्रमाण पत्र (यदि लागू)","निवास प्रमाण पत्र (Domicile, यदि पद राज्य-विशेष हो)","मोबाइल नंबर व ईमेल आईडी","अनुभव प्रमाण पत्र (यदि अनुभव आधारित पद हो)"]},

  {num:"09", slug:"Family-ID-PPP", title:"परिवार पहचान पत्र", sub:"Family ID / PPP",
   docs:["परिवार के सभी सदस्यों के आधार कार्ड (आधार में पता हरियाणा का होना ज़रूरी)","आधार से लिंक मोबाइल नंबर","पते का प्रमाण","जन्मतिथि प्रमाण — जन्म प्रमाण पत्र / वोटर कार्ड / SLC / DMC में से कोई एक","बैंक पासबुक (आय दर्ज/सुधार हेतु)"]},

  {num:"11", slug:"Bill-Payment-Recharge", title:"बिल भुगतान और रिचार्ज", sub:"Bill Payment & Recharge",
   docs:["कोई दस्तावेज़ आवश्यक नहीं","बिजली/पानी/गैस बिल का कंज्यूमर नंबर या बिल नंबर","मोबाइल/DTH रिचार्ज हेतु सिर्फ मोबाइल नंबर व ऑपरेटर नाम"]},

  {num:"12", slug:"Ticket-Booking", title:"टिकट बुकिंग", sub:"रेल / बस / हवाई",
   docs:["यात्री का नाम, उम्र, लिंग (टिकट फॉर्म हेतु)","पहचान प्रमाण (आधार/वोटर/DL — यात्रा के दौरान साथ रखने हेतु, कुछ श्रेणियों में अनिवार्य)","मोबाइल नंबर (बुकिंग कन्फर्मेशन हेतु)"]},

  {num:"13", slug:"Birth-Death-Certificate", title:"जन्म प्रमाण पत्र / मृत्यु प्रमाण पत्र", sub:"Birth / Death Certificate",
   docs:["अस्पताल से जारी जन्म/मृत्यु पर्ची (Birth/Death slip)","माता-पिता का आधार कार्ड (जन्म प्रमाण पत्र हेतु)","मृतक व सूचनाकर्ता का आधार कार्ड (मृत्यु प्रमाण पत्र हेतु)","पते का प्रमाण","शपथ पत्र (यदि जन्म/मृत्यु के 21 दिन बाद पंजीकरण हो — देरी से पंजीकरण)","अस्पताल का डिस्चार्ज कार्ड / पंचनामा (मृत्यु घर पर हुई हो तो)"]},

  {num:"14", slug:"Aadhaar-Paise-Nikalna-AEPS", title:"आधार कार्ड से पैसे निकलवाना", sub:"AEPS",
   docs:["आधार नंबर","आधार से लिंक बैंक का नाम","बायोमेट्रिक सत्यापन (फिंगरप्रिंट/आइरिस)","मोबाइल नंबर (वैकल्पिक, OTP कन्फर्मेशन हेतु)"],
   note:"किसी फॉर्म/फोटो की जरूरत नहीं — सिर्फ आधार नंबर, बैंक का नाम और ग्राहक का बायोमेट्रिक चाहिए।"},

  {num:"15", slug:"Voter-Card", title:"वोटर कार्ड", sub:"Voter ID / EPIC",
   docs:["आधार कार्ड","पासपोर्ट साइज फोटो","पते का प्रमाण (बिजली/पानी बिल, राशन कार्ड आदि)","जन्मतिथि प्रमाण पत्र (जन्म प्रमाण पत्र / 10वीं मार्कशीट)","मोबाइल नंबर"]},

  {num:"16", slug:"Caste-Certificate", title:"जाति प्रमाण पत्र", sub:"Caste Certificate",
   docs:["परिवार पहचान पत्र (PPP)","PPP से लिंक मोबाइल नंबर","पासपोर्ट साइज फोटो"]},

  {num:"17", slug:"Income-Certificate", title:"आय प्रमाण पत्र", sub:"Income Certificate",
   docs:["परिवार पहचान पत्र (PPP)","पासपोर्ट साइज फोटो"]},

  {num:"18", slug:"EWS-Certificate", title:"EWS प्रमाण पत्र", sub:"आर्थिक रूप से कमज़ोर वर्ग",
   docs:["परिवार पहचान पत्र (PPP) — अनिवार्य","पारिवारिक आय ₹8 लाख प्रति वर्ष से कम (सभी स्रोतों सहित)","संपत्ति का ब्यौरा (1000 वर्ग फुट से बड़ा फ्लैट / 200 वर्ग गज से बड़ा प्लॉट न होना)","सामान्य वर्ग (SC/ST/OBC में न आने) की स्वघोषणा","पासपोर्ट साइज फोटो"]},

  {num:"19", slug:"Domicile-Certificate", title:"निवास प्रमाण पत्र", sub:"Domicile Certificate",
   docs:["आधार कार्ड","परिवार पहचान पत्र (PPP)","राशन कार्ड / बिजली-पानी बिल (लंबे समय से निवास प्रमाण हेतु)","पासपोर्ट साइज फोटो"]},

  {num:"20", slug:"Vehicle-Insurance", title:"वाहन बीमा", sub:"Vehicle Insurance",
   docs:["वाहन की RC (रजिस्ट्रेशन सर्टिफिकेट)","पिछली बीमा पॉलिसी की कॉपी (नवीनीकरण हेतु)","वाहन मालिक का आधार/पहचान प्रमाण","वाहन मालिक का मोबाइल नंबर"]},

  {num:"21", slug:"Passport", title:"पासपोर्ट", sub:"Passport",
   docs:["आधार कार्ड","जन्म प्रमाण पत्र / 10वीं की मार्कशीट (जन्मतिथि प्रमाण हेतु)","पते का प्रमाण (बिजली बिल/बैंक पासबुक/राशन कार्ड)","पासपोर्ट साइज फोटो (सफेद बैकग्राउंड)","पुराना पासपोर्ट (नवीनीकरण की स्थिति में)","जन्म प्रमाण पत्र में माता-पिता का नाम स्पष्ट होना ज़रूरी"]},

  {num:"22", slug:"Print-Photocopy", title:"प्रिंट / फोटोकॉपी", sub:"Print / Photocopy",
   docs:["कोई विशेष दस्तावेज़ आवश्यक नहीं — केवल वह फाइल/कागज़ जिसका प्रिंट/फोटोकॉपी करवानी है"]},

  {num:"23", slug:"Passport-Photo", title:"पासपोर्ट फोटो", sub:"Passport Photo",
   docs:["कोई दस्तावेज़ आवश्यक नहीं — ग्राहक की लाइव फोटो खींची जाती है"]},

  {num:"24", slug:"Driving-License", title:"ड्राइविंग लाइसेंस", sub:"Driving Licence",
   docs:["आधार कार्ड","आयु प्रमाण (10वीं सर्टिफिकेट / जन्म प्रमाण पत्र)","पते का प्रमाण","पासपोर्ट साइज फोटो","लर्नर लाइसेंस (स्थायी DL हेतु — पहले लर्निंग लाइसेंस अनिवार्य)","मेडिकल सर्टिफिकेट फॉर्म 1A (कमर्शियल वाहन DL या 40+ आयु हेतु)"]},

  {num:"25", slug:"Fasal-Panjikaran", title:"फसल पंजीकरण", sub:"मेरी फसल मेरा ब्यौरा – Haryana",
   docs:["आधार कार्ड","आधार-लिंक/रजिस्टर्ड मोबाइल नंबर","बैंक पासबुक (खाता नंबर + IFSC कोड)","जमीन के कागज़ात (खसरा/खेवट/खतौनी/फर्द)","परिवार पहचान पत्र (PPP)"],
   note:"हर सीजन (खरीफ/रबी) के लिए अलग-अलग नया पंजीकरण करवाना ज़रूरी है, पुराना पंजीकरण आगे कैरी फॉरवर्ड नहीं होता।"},

  {num:"26", slug:"APAAR-ID-Card", title:"APAAR आईडी कार्ड", sub:"One Nation One Student ID",
   docs:["छात्र का आधार कार्ड (सबसे ज़रूरी दस्तावेज़)","छात्र का पूरा नाम, जन्मतिथि व लिंग — आधार में दर्ज विवरण से बिल्कुल मेल खाना चाहिए","आधार से लिंक मोबाइल नंबर (OTP सत्यापन हेतु)","स्कूल/कॉलेज की जानकारी (स्कूल के माध्यम से बनने पर संस्था द्वारा उपलब्ध कराई जाती है)"]},

  {num:"27", slug:"Fasal-Bima-PMFBY", title:"फसल बीमा", sub:"Crop Insurance – PMFBY",
   docs:["आधार कार्ड","बैंक पासबुक (खाता नंबर + IFSC)","जमीन के कागज़ात (फर्द/जमाबंदी) या बटाईदार होने पर शपथ पत्र","बुवाई प्रमाण पत्र (पटवारी/राजस्व विभाग द्वारा जारी)","परिवार पहचान पत्र (PPP)"]},

  {num:"28", slug:"Har-Ghar-Har-Grihini-Yojana", title:"हर घर - हर गृहिणी योजना", sub:"₹500 में गैस सिलेंडर",
   docs:["परिवार पहचान पत्र (PPP) — पारिवारिक आय ₹1.80 लाख से कम दर्ज होनी चाहिए","आधार कार्ड","राशन कार्ड (BPL / अंत्योदय-AAY गुलाबी कार्ड)","LPG गैस कनेक्शन नंबर / उपभोक्ता (कंज्यूमर) नंबर","मोबाइल नंबर"]},

  {num:"30", slug:"First-Aid-Course", title:"FIRST AID COURSE APPLY", sub:"CSC Academy",
   docs:["आधार कार्ड","मोबाइल नंबर","पासपोर्ट साइज फोटो","VLE/डिजिटल सेवा (CSC Skill) पोर्टल से लॉगिन कर रजिस्ट्रेशन","कोर्स फीस का ऑनलाइन भुगतान"],
   note:"ऑनलाइन कोर्स पूरा करने व असेसमेंट पास करने के बाद CSC Academy द्वारा सर्टिफिकेट जारी होता है।"}
];

/* ====== CONFIG ====== */
const ADMIN_PASSWORD = "511201";
const ADMIN_NAME = "ASHISH";
const PDF_BASE = "pdfs/"; // apni website par isi naam ke folder me PDF files daalein
const STORAGE_KEY = "smart_csc_docs_services_v1";
const SESSION_KEY = "smart_csc_docs_admin";

/* ====== STATE ====== */
let SERVICES = loadServices();
let isAdmin = sessionStorage.getItem(SESSION_KEY) === "1";
let activeNum = null;
let editingNum = null; // null = adding new

function loadServices(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return JSON.parse(JSON.stringify(DEFAULT_SERVICES));
}
function saveServices(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SERVICES));
}

/* ====== DOM refs ====== */
const indexcol = document.getElementById("indexcol");
const slipzone = document.getElementById("slipzone");
const searchInput = document.getElementById("search");
const adminBtn = document.getElementById("adminBtn");
const adminStrip = document.getElementById("adminStrip");
const pwOverlay = document.getElementById("pwOverlay");
const pwInput = document.getElementById("pwInput");
const pwError = document.getElementById("pwError");
const contactOverlay = document.getElementById("contactOverlay");
const editOverlay = document.getElementById("editOverlay");

/* ====== List + Slip rendering ====== */
function renderList(filter=""){
  const q = filter.trim().toLowerCase();
  const items = SERVICES.filter(s =>
    !q || s.title.toLowerCase().includes(q) || (s.sub||"").toLowerCase().includes(q) || s.num.includes(q)
  );
  indexcol.innerHTML = "";
  if(items.length === 0){
    const d = document.createElement("div");
    d.className = "no-results";
    d.textContent = "कोई सेवा नहीं मिली — दूसरा शब्द आज़माएं";
    indexcol.appendChild(d);
    return;
  }
  items.forEach(s => {
    const btn = document.createElement("button");
    btn.className = "service-row" + (s.num === activeNum ? " active" : "");
    btn.innerHTML = `<span class="num-badge">${s.num}</span><span class="row-title">${s.title}</span>`;
    btn.addEventListener("click", () => selectService(s.num));
    indexcol.appendChild(btn);
  });
}

function selectService(num){
  activeNum = num;
  const s = SERVICES.find(x => x.num === num);
  renderList(searchInput.value);
  if(!s) return;

  const noteHTML = s.note ? `<div class="note">नोट: ${s.note}</div>` : "";
  const pdfHref = PDF_BASE + s.num + "-" + s.slug + ".pdf";
  const adminButtonsHTML = isAdmin ? `
        <button class="btn btn-edit" onclick="openEditModal('${s.num}')">✎ एडिट करें</button>
  ` : "";

  slipzone.innerHTML = `
    <article class="slip">
      <div class="slip-head">
        <h2 class="slip-title">${s.title}<span class="n">#${s.num}</span></h2>
        <div class="seal">CSC</div>
      </div>
      <p class="doclabel">आवश्यक दस्तावेज़ —</p>
      <ul class="doclist">
        ${s.docs.map(d => `<li>${d}</li>`).join("")}
      </ul>
      ${noteHTML}
      <div class="slip-actions">
        <a class="btn btn-primary" href="${pdfHref}" target="_blank" rel="noopener">PDF डाउनलोड करें</a>
        <button class="btn btn-ghost" onclick="window.print()">प्रिंट करें</button>
        ${adminButtonsHTML}
      </div>
    </article>
  `;
}

searchInput.addEventListener("input", (e) => renderList(e.target.value));

/* ====== Admin: login ====== */
function refreshAdminUI(){
  adminStrip.classList.toggle("show", isAdmin);
  adminBtn.classList.toggle("on", isAdmin);
  adminBtn.textContent = isAdmin ? "🔓 Admin" : "🔒 Admin";
  if(activeNum) selectService(activeNum); // re-render slip to show/hide edit button
}

adminBtn.addEventListener("click", () => {
  if(isAdmin){ return; } // already admin, use strip's logout instead
  pwInput.value = "";
  pwError.classList.remove("show");
  pwOverlay.classList.add("show");
  pwInput.focus();
});
document.getElementById("pwCancel").addEventListener("click", () => pwOverlay.classList.remove("show"));
document.getElementById("pwSubmit").addEventListener("click", submitPassword);
pwInput.addEventListener("keydown", (e) => { if(e.key === "Enter") submitPassword(); });

function submitPassword(){
  if(pwInput.value === ADMIN_PASSWORD){
    isAdmin = true;
    sessionStorage.setItem(SESSION_KEY, "1");
    pwOverlay.classList.remove("show");
    refreshAdminUI();
  } else {
    pwOverlay.classList.remove("show");
    contactOverlay.classList.add("show");
  }
}
document.getElementById("contactClose").addEventListener("click", () => contactOverlay.classList.remove("show"));

document.getElementById("logoutBtn").addEventListener("click", () => {
  isAdmin = false;
  sessionStorage.removeItem(SESSION_KEY);
  refreshAdminUI();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if(!confirm("क्या आप सारे बदलाव हटाकर डिफ़ॉल्ट लिस्ट पर वापस जाना चाहते हैं?")) return;
  localStorage.removeItem(STORAGE_KEY);
  SERVICES = JSON.parse(JSON.stringify(DEFAULT_SERVICES));
  activeNum = null;
  renderList(searchInput.value);
  slipzone.innerHTML = `<div class="empty-state"><div><span class="big">कोई सेवा चुनें</span>बाईं तरफ की सूची में से टैप करके देखें</div></div>`;
});

/* ====== Admin: export updated file ======
   This app's data lives in this very file (js/app.js). To make an edit visible
   to every visitor (not just this browser), export a new app.js with today's
   data baked in, then re-upload it to js/app.js on the server, replacing the old one. */
document.getElementById("exportBtn").addEventListener("click", async () => {
  try{
    const src = SELF_SCRIPT_SRC;
    const res = await fetch(src, { cache: "no-store" });
    if(!res.ok) throw new Error("fetch failed");
    const text = await res.text();
    const newLiteral = "const DEFAULT_SERVICES = " + JSON.stringify(SERVICES, null, 2) + ";";
    const updated = text.replace(/const DEFAULT_SERVICES = \[[\s\S]*?\];/, newLiteral);
    const blob = new Blob([updated], {type:"text/javascript"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "app.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }catch(e){
    alert("फाइल डाउनलोड नहीं हो पाई। यह फीचर सिर्फ असली वेबसाइट (http/https) पर काम करता है, सीधे कंप्यूटर पर फाइल खोलने पर (file://) नहीं।");
  }
});

/* ====== Admin: add/edit/delete service ====== */
document.getElementById("addServiceBtn").addEventListener("click", () => openEditModal(null));

function openEditModal(num){
  editingNum = num;
  const isEdit = num !== null;
  document.getElementById("editModalTitle").textContent = isEdit ? "सेवा एडिट करें" : "नई सेवा जोड़ें";
  document.getElementById("deleteBtn").style.display = isEdit ? "inline-flex" : "none";
  document.getElementById("editError").classList.remove("show");

  const s = isEdit ? SERVICES.find(x => x.num === num) : null;
  document.getElementById("f_num").value = s ? s.num : "";
  document.getElementById("f_title").value = s ? s.title : "";
  document.getElementById("f_sub").value = s ? (s.sub||"") : "";
  document.getElementById("f_slug").value = s ? s.slug : "";
  document.getElementById("f_docs").value = s ? s.docs.join("\n") : "";
  document.getElementById("f_note").value = s ? (s.note||"") : "";

  editOverlay.classList.add("show");
}
document.getElementById("editCancel").addEventListener("click", () => editOverlay.classList.remove("show"));

document.getElementById("editSave").addEventListener("click", () => {
  const num = document.getElementById("f_num").value.trim();
  const title = document.getElementById("f_title").value.trim();
  const sub = document.getElementById("f_sub").value.trim();
  const slug = document.getElementById("f_slug").value.trim().replace(/\s+/g,"-");
  const docs = document.getElementById("f_docs").value.split("\n").map(x=>x.trim()).filter(Boolean);
  const note = document.getElementById("f_note").value.trim();
  const errEl = document.getElementById("editError");

  if(!num || !title || !slug || docs.length === 0){
    errEl.textContent = "सेवा नंबर, शीर्षक, slug और कम-से-कम एक दस्तावेज़ भरना ज़रूरी है।";
    errEl.classList.add("show");
    return;
  }
  const dup = SERVICES.find(x => x.num === num && x.num !== editingNum);
  if(dup){
    errEl.textContent = "यह सेवा नंबर पहले से मौजूद है — दूसरा नंबर चुनें।";
    errEl.classList.add("show");
    return;
  }

  const newEntry = { num, title, sub, slug, docs, note: note || undefined };

  if(editingNum !== null){
    const idx = SERVICES.findIndex(x => x.num === editingNum);
    SERVICES[idx] = newEntry;
  } else {
    SERVICES.push(newEntry);
  }
  saveServices();
  editOverlay.classList.remove("show");
  activeNum = num;
  renderList(searchInput.value);
  selectService(num);
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  if(!confirm("क्या आप वाकई इस सेवा को हटाना चाहते हैं?")) return;
  SERVICES = SERVICES.filter(x => x.num !== editingNum);
  saveServices();
  editOverlay.classList.remove("show");
  activeNum = null;
  renderList(searchInput.value);
  slipzone.innerHTML = `<div class="empty-state"><div><span class="big">कोई सेवा चुनें</span>बाईं तरफ की सूची में से टैप करके देखें</div></div>`;
});

/* ====== Init ====== */
refreshAdminUI();
renderList();