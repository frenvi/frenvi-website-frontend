(function () {
  "use strict";

  var MOUNT_ID = "frenvi-tutorials";
  var SCOPE = "ftut-page";

  var css = `
:root{--red:#FF3B3B;--ink:#151515;--muted:#737373;--line:#ececec;--soft:#fff1f1;--bg:#fff}
.ftut-page,.ftut-page *{box-sizing:border-box;margin:0;padding:0}
.ftut-page{font-family:Arial,Helvetica,sans-serif;background:var(--bg);color:var(--ink)}
button,a{font:inherit}
.wrap{max-width:760px;margin:auto;padding:25px 18px 48px}
.eyebrow{font-size:11px;font-weight:800;letter-spacing:2px;color:var(--red);margin-bottom:12px}
h1{font-size:clamp(30px,7vw,42px);letter-spacing:-1.7px;line-height:1.05;font-weight:900;margin-bottom:11px}
h1 em{font-style:normal;color:var(--red)}
.intro{font-size:14px;line-height:1.65;color:var(--muted);max-width:560px}
.hero-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px}
.pill-link{display:inline-flex;align-items:center;gap:7px;padding:10px 14px;border-radius:30px;background:var(--ink);color:white;text-decoration:none;font-size:12px;font-weight:700}
.pill-link.secondary{background:white;color:var(--ink);border:1px solid var(--line)}
.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:27px 0 12px}
.section-head h2{font-size:19px;font-weight:900}
.section-head p{font-size:11px;color:var(--muted)}
.tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 0 14px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tab{flex:0 0 auto;border:1px solid var(--line);background:white;color:#555;border-radius:30px;padding:10px 15px;font-size:12px;font-weight:700;cursor:pointer}
.tab.active{background:var(--ink);border-color:var(--ink);color:white}
.toolbar{display:flex;gap:9px;align-items:center;margin:2px 0 15px}
.search{width:100%;border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-size:13px;outline:none}
.search:focus{border-color:var(--red)}
.count{white-space:nowrap;font-size:11px;color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.card{border:1px solid var(--line);border-radius:17px;overflow:hidden;background:white;display:flex;flex-direction:column;min-width:0}
.thumb{height:126px;background:#f7f7f7;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.thumb-label{position:absolute;left:13px;bottom:11px;font-size:9px;letter-spacing:1.5px;font-weight:800;color:#bbb;z-index:1}
.video-frame{position:relative;width:100%;aspect-ratio:16/9;background:#000;flex-shrink:0}
.video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.card-.ftut-page{padding:14px;display:flex;flex-direction:column;gap:8px;flex:1}
.kicker{font-size:9px;letter-spacing:1.2px;color:var(--red);font-weight:800;text-transform:uppercase}
.card h3{font-size:15px;line-height:1.3;font-weight:850}
.card p{font-size:11px;color:var(--muted);line-height:1.55;flex:1}
.card-actions{display:flex;gap:7px;margin-top:5px}
.action{flex:1;text-align:center;text-decoration:none;border-radius:9px;padding:10px 7px;font-size:10px;font-weight:800;border:1px solid var(--line);color:var(--ink);background:white}
.action.primary{background:var(--red);border-color:var(--red);color:white}
.empty{grid-column:1/-1;border:1px dashed var(--line);border-radius:15px;padding:25px;text-align:center;color:var(--muted);font-size:13px}
.feature-panel{margin-top:25px;background:var(--ink);color:white;border-radius:19px;padding:22px}
.feature-panel h2{font-size:22px;line-height:1.2;margin-bottom:8px}
.feature-panel h2 span{color:var(--red)}
.feature-panel p{font-size:12px;color:#ccc;line-height:1.6}
.quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:16px}
.quick{border:1px solid #383838;border-radius:12px;padding:13px;color:white;text-decoration:none;display:block}
.quick strong{display:block;font-size:12px;margin-bottom:5px}
.quick small{color:#bbb;font-size:10px;line-height:1.45;display:block}
.info-list{display:grid;gap:10px;margin-top:13px}
.info-item{border:1px solid var(--line);border-radius:13px;padding:14px}
.info-item h3{font-size:13px;margin-bottom:5px}
.info-item p{font-size:12px;line-height:1.55;color:var(--muted)}
.faq details{border-bottom:1px solid var(--line);padding:14px 2px}
.faq summary{font-size:13px;font-weight:800;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:10px}
.faq summary:after{content:"+";color:var(--red);font-size:18px}
.faq details[open] summary:after{content:"−"}
.faq details p{font-size:12px;color:var(--muted);line-height:1.6;padding:10px 18px 0 0}
.footer{margin-top:25px;text-align:center;padding:21px 12px;border-top:1px solid var(--line)}
.footer strong{font-size:17px}
.footer strong span{color:var(--red)}
.footer p{font-size:11px;color:var(--muted);margin-top:7px}
@media(max-width:420px){.grid{grid-template-columns:1fr}.thumb{height:145px}.quick-grid{grid-template-columns:1fr 1fr}}
`;

  var html = `<div class="wrap">
  <header>
    <div class="eyebrow">FRENVI / LEARN & EXPLORE</div>
    <h1>Learn Frenvi.<br><em>Master Your Move.</em></h1>
    <p class="intro">New to Frenvi or looking to get more out of it? Find simple walkthroughs for Doers and Posters, plus answers to common questions.</p>
    <div class="hero-actions">
      <a class="pill-link" href="https://youtube.com/@frenvico?si=mc1xKs3h9KdA2NQS" target="_blank" rel="noopener">▶ Visit Frenvi on YouTube</a>
    </div>
  </header>

  <div class="section-head" id="tutorials">
    <h2>Explore the Help Centre</h2>
    <p>Choose a topic</p>
  </div>
  <nav class="tabs" aria-label="Help centre categories" id="tabs">
    <button class="tab active" data-tab="all">All</button>
    <button class="tab" data-tab="doers">Doers</button>
    <button class="tab" data-tab="posters">Posters</button>
    <button class="tab" data-tab="getting-started">Getting Started</button>
  </nav>

  <div class="toolbar">
    <input class="search" id="search" type="search" placeholder="Search tutorials and help topics..." aria-label="Search tutorials">
    <span class="count" id="count"></span>
  </div>
  <main class="grid" id="cards" aria-live="polite"></main>

  <section class="feature-panel">
    <div class="eyebrow">THE FRENVI COMMUNITY</div>
    <h2>One platform.<br><span>Two sides. One uprising.</span></h2>
    <p>Posters create opportunities. Doers make them happen. Learn how to make every boon count.</p>
    <div class="quick-grid">
      <a class="quick" href="https://youtube.com/@frenvico?si=mc1xKs3h9KdA2NQS" target="_blank" rel="noopener"><strong>▶ Video tutorials</strong><small>Visit the official Frenvi YouTube channel.</small></a>
      <a class="quick" href="#tutorials" onclick="selectTab('faqs')"><strong>Frequently asked</strong><small>Find quick answers about using Frenvi.</small></a>
    </div>
  </section>

  <section class="faq" id="faqBlock">
    <div class="section-head"><h2>Quick answers</h2><p>Help at a glance</p></div>
    <details><summary>What is a Boon?</summary><p>A Boon is an hourly task or shift posted by a business (Poster) for a Doer to discover and accept.</p></details>
    <details><summary>Who are Posters and Doers?</summary><p>Posters are businesses or people who publish hourly work requirements. Doers are people who discover and accept those opportunities.</p></details>
    <details><summary>How do I learn the app?</summary><p>Choose the Doers or Posters tab above to find the relevant walkthroughs. Visit the official Frenvi YouTube channel for published videos.</p></details>
    <details><summary>Where can I find official video updates?</summary><p>Use the Visit Frenvi on YouTube link on this page. It opens the official channel supplied for this page.</p></details>
  </section>

  <footer class="footer">
    <strong>FRENVI <span>—</span> FREQUENCY. ENERGY. VIBRATION.</strong>
    <p>Learn. Participate. Make things happen.</p>
  </footer>
</div>`;

    var initCode = "\nconst CHANNEL=\"https://youtube.com/@frenvico?si=mc1xKs3h9KdA2NQS\";\nlet fallbackItems=[\n{id:\"d1\",tab:\"doers\",label:\"DOERS • GETTING STARTED\",title:\"How Frenvi Works\",desc:\"Understand the Doer journey, from discovering local hourly work to completing a Boon.\",icon:\"▶\",video:true,videoId:\"uciiEuPnJI0\"},\n{id:\"d2\",tab:\"doers\",label:\"DOERS • BOON BASICS\",title:\"How to Accept a Boon\",desc:\"Learn how to explore available Boons, review the details and accept an opportunity.\",icon:\"✓\",video:true,videoId:\"4ON8YSIsUtI\"},\n{id:\"d3\",tab:\"doers\",label:\"DOERS • SKILLS\",title:\"How to Give Your Skill Test\",desc:\"A walkthrough of the Doer assessment and how to demonstrate your current skills.\",icon:\"◎\",video:true,videoId:\"AdCZdGNoZoQ\"},\n{id:\"p1\",tab:\"posters\",label:\"POSTERS • POST A BOON\",title:\"How to Post a Boon\",desc:\"Learn how to create an hourly task or shift, add the requirement details and publish it for Doers.\",icon:\"＋\",video:true,videoId:\"ChMsIG-KDEc\"},\n];\nlet items=[];\nconst cards=document.getElementById(\"cards\"),search=document.getElementById(\"search\"),count=document.getElementById(\"count\");\nlet active=\"all\";\nfunction selectTab(tab){\n active=tab;\n document.querySelectorAll(\".tab\").forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle(\"active\",on);b.setAttribute(\"aria-pressed\",String(on));});\n render();\n}\nwindow.selectTab=selectTab;\nfunction makeCard(item){\n const card=document.createElement(\"article\");card.className=\"card\";\n const thumb=document.createElement(\"div\");\n if(item.videoId){\n  thumb.className=\"video-frame\";\n  const frame=document.createElement(\"iframe\");\n  frame.src=\"https://www.youtube.com/embed/\"+item.videoId;\n  frame.title=item.title;\n  frame.loading=\"lazy\";\n  frame.allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\";\n  frame.allowFullscreen=true;\n  thumb.appendChild(frame);\n }else{\n  thumb.className=\"thumb\";\n  const label=document.createElement(\"span\");label.className=\"thumb-label\";label.textContent=\"HELP CENTRE GUIDE\";\n  thumb.appendChild(label);\n }\n const body=document.createElement(\"div\");body.className=\"card-body\";\n const kicker=document.createElement(\"div\");kicker.className=\"kicker\";kicker.textContent=item.label;\n const title=document.createElement(\"h3\");title.textContent=item.title;\n const desc=document.createElement(\"p\");desc.textContent=item.desc;\n const actions=document.createElement(\"div\");actions.className=\"card-actions\";\n const preview=document.createElement(\"a\");preview.className=\"action primary\";preview.href=item.videoId?(\"https://youtu.be/\"+item.videoId):CHANNEL;preview.target=\"_blank\";preview.rel=\"noopener\";preview.textContent=\"Watch video\";\n actions.append(preview);body.append(kicker,title,desc,actions);card.append(thumb,body);return card;\n}\nfunction render(){\n const q=search.value.trim().toLowerCase();\n const filtered=items.filter(x=>(active===\"all\"||x.tab===active)&&(!q||(x.title+\" \"+x.desc+\" \"+x.label).toLowerCase().includes(q)));\n cards.replaceChildren();\n filtered.forEach(x=>cards.appendChild(makeCard(x)));\n count.textContent=filtered.length+\" topics\";\n if(!filtered.length){const e=document.createElement(\"div\");e.className=\"empty\";e.textContent=\"No matching topics. Try another search or choose a different tab.\";cards.appendChild(e);}\n document.getElementById(\"faqBlock\").style.display=(active===\"all\"||active===\"faqs\")?\"block\":\"none\";\n}\ndocument.querySelectorAll(\".tab\").forEach(b=>b.addEventListener(\"click\",()=>selectTab(b.dataset.tab)));\nsearch.addEventListener(\"input\",render);\nrender();\n\n;(function(){\nvar API=(window.FRENVI_API_URL||\"http://localhost:5000/api\");\nfunction rebuildTabs(cats){\n var nav=document.querySelector(\".tabs\");if(!nav)return;\n nav.innerHTML=\"\";\n var all=document.createElement(\"button\");all.className=\"tab active\";all.dataset.tab=\"all\";all.textContent=\"All\";\n all.onclick=function(){selectTab(\"all\")};nav.appendChild(all);\n cats.forEach(function(c){var b=document.createElement(\"button\");b.className=\"tab\";b.dataset.tab=c.slug;b.textContent=c.name;b.onclick=function(){selectTab(c.slug)};nav.appendChild(b)});\n var cur=document.querySelector(\".tab.active\");selectTab(cur?cur.dataset.tab:\"all\");\n}\nfetch(API+\"/tutorials\").then(function(r){return r.json()}).then(function(d){\n if(Array.isArray(d)){items=(d.map(function(t){return {id:String(t._id||t.id),tab:t.tab||\"all\",label:t.label||\"\",title:t.title,desc:t.desc||\"\",videoId:t.videoId||\"\",video:!!t.videoId};}));render();}\n}).catch(function(){items=fallbackItems.slice();render();});\nfetch(API+\"/categories?type=tutorial\").then(function(r){return r.json()}).then(function(d){if(Array.isArray(d))rebuildTabs(d)}).catch(function(){});\n})();\n";

  function mount() {
    if (document.getElementById(MOUNT_ID + "-root")) return;

    var style = document.getElementById(MOUNT_ID + "-styles");
    if (!style) {
      style = document.createElement("style");
      style.id = MOUNT_ID + "-styles";
      style.textContent = css;
      document.head.appendChild(style);
    }

    var target = document.getElementById(MOUNT_ID) || document.body;
    var root = document.createElement("div");
    root.id = MOUNT_ID + "-root";
    root.className = SCOPE;
    root.innerHTML = html;
    target.appendChild(root);

    var run = new Function(initCode);
    run();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
