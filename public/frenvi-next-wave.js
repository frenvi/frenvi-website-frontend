(function () {
  "use strict";

  var MOUNT_ID = "frenvi-next-wave";
  var SCOPE = "fnw-page";

  var css = `
:root{--red:#FF3B3B;--black:#151515;--grey:#000;--light:#f5f5f5;--border:#eee}
.fnw-page,.fnw-page *{box-sizing:border-box;margin:0;padding:0}
.fnw-page{font-family:Arial,Helvetica,sans-serif;background:#fff;color:#000}
.container{max-width:650px;margin:auto;padding:24px 18px 40px}
.header{margin-bottom:25px}
.brand{font-size:12px;font-weight:800;color:var(--red);letter-spacing:2px;margin-bottom:12px}
.header h1{font-size:34px;font-weight:900;letter-spacing:-1.5px;margin-bottom:9px}
.highlight{color:var(--red)}
.header p{font-size:14px;color:#000;line-height:1.6;font-weight:700}
.tabs{display:flex;gap:8px;overflow-x:auto;padding:15px 0;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tab{flex:1;white-space:nowrap;border:1px solid var(--border);background:white;color:#000;border-radius:30px;padding:11px 16px;font-size:13px;font-weight:900;cursor:pointer}
.tab.active{background:var(--black);color:white;border-color:var(--black)}
.features{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;margin-top:8px}
.feature-card{background:#fff;border-radius:20px;box-shadow:0 5px 14px rgba(0,0,0,.10),0 1px 4px rgba(0,0,0,.06);overflow:hidden;cursor:pointer;transition:transform .15s}
.feature-card:hover{transform:translateY(-2px)}
.fc-media{position:relative;height:140px;display:flex;align-items:center;justify-content:center}
.fc-icon{font-size:34px;font-weight:900}
.fc-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fc-body{padding:14px 14px 14px}
.fc-body h3{font-size:15px;font-weight:800;color:#171717;margin:0 0 4px}
.fc-kicker{font-size:10px;font-weight:800;letter-spacing:1.2px;color:var(--red);text-transform:uppercase;margin-bottom:6px}
.fc-sub{margin:0 0 12px;color:#8a8a8a;font-size:11px;line-height:1.5;min-height:32px}
.fc-actions{display:flex;align-items:center;gap:7px}
.fc-btn{flex:1;height:30px;border:0;border-radius:20px;background:#171717;color:#fff;font-size:11px;font-weight:700;cursor:pointer}
.fc-fav{width:30px;height:30px;border:1px solid #eee;border-radius:50%;background:#fff;color:#d5a0a0;font-size:15px;line-height:1;cursor:pointer;flex-shrink:0}
.fc-fav.liked{color:#e34d65;border-color:#e34d65}
.new{position:absolute;top:8px;right:8px;display:inline-block;background:#000;color:#fff;font-size:8px;font-weight:900;letter-spacing:1px;padding:3px 7px;border-radius:20px}
.tagline{background:var(--black);color:white;border-radius:18px;padding:25px 18px;text-align:center;margin-top:25px}
.tagline h2{font-size:23px;line-height:1.3;font-weight:900}
.tagline span{color:var(--red)}
.tagline p{font-size:12px;color:#fff;margin-top:10px}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;z-index:1000;padding:2rem;backdrop-filter:blur(5px)}
.overlay.show{display:flex}
.modal{background:#fff;border-radius:20px;width:100%;max-width:640px;max-height:90vh;overflow-y:auto;position:relative;animation:slideUp .25s ease}
.close{position:absolute;top:14px;right:14px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:20px;cursor:pointer;z-index:2}
.fm-media{height:160px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.fm-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fm-media span{position:relative;z-index:1}
.fm-media span{font-size:56px;font-weight:900}
.fm-body{padding:1.75rem 2rem 2rem}
.fm-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem}
.fm-cat{background:var(--red);color:#fff;font-size:10px;font-weight:800;letter-spacing:1px;padding:5px 12px;border-radius:20px;text-transform:uppercase}
.fm-tag{color:#999;font-size:10px;font-weight:800;letter-spacing:1.5px}
.modal h2{font-size:1.6rem;font-weight:800;color:#000;margin-bottom:.6rem}
.fm-sub{color:#666;font-size:.95rem;line-height:1.6;margin-bottom:1.1rem}
.fm-text{color:#444;font-size:.95rem;line-height:1.75;margin-bottom:1.25rem}
.modal-info{background:#f7f7f7;border-radius:13px;padding:15px;font-size:13px;line-height:1.6;margin-bottom:20px;color:#000;font-weight:700}
.status{border-top:1px solid var(--border);padding-top:17px;text-align:center}
.status span{display:inline-block;background:#fff0f0;color:var(--red);padding:10px 22px;border-radius:30px;font-size:11px;font-weight:900;letter-spacing:1.5px}
@media(max-width:380px){.header h1{font-size:29px}.tab{padding:10px 13px}.feature{padding:15px 12px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;

  var html = `<div class="container">
  <header class="header">
    <div class="brand">FRENVI / WHAT'S NEXT</div>
    <h1>The Next <span class="highlight">Wave.</span></h1>
    <p>We're rethinking how businesses find people and how people find opportunities. There's more to Frenvi than you think.</p>
  </header>
  <nav class="tabs" aria-label="Feature categories">
    <button class="tab active" data-tab="all" aria-pressed="true">All</button>
    <button class="tab" data-tab="posters" aria-pressed="false">Posters</button>
    <button class="tab" data-tab="doers" aria-pressed="false">Doers</button>
    <button class="tab" data-tab="community" aria-pressed="false">Community</button>
  </nav>
  <main class="features" id="features" aria-live="polite"></main>
  <section class="tagline">
    <h2>Two Sides.<br><span>One Uprising.</span></h2>
    <p>Post a Boon. Pick a Boon. Make things happen.</p>
  </section>
</div>
<div class="overlay" id="overlay" role="presentation">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="close" id="closeModal" aria-label="Close">&times;</button>
    <div class="fm-media" id="modalMedia"><span id="modalIcon"></span></div>
    <div class="fm-body">
      <div class="fm-header"><span class="fm-cat" id="modalCat"></span><span class="fm-tag">NEXT WAVE</span></div>
      <h2 id="modalTitle"></h2>
      <p class="fm-sub" id="modalSub"></p>
      <div class="fm-text" id="modalDescription"></div>
      <div class="modal-info" id="modalInfo"></div>
      <div class="status"><span>COMING SOON</span></div>
    </div>
  </div>
</div>
<div class="overlay" id="overlay" role="presentation">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDescription">
    <button class="close" id="closeModal" aria-label="Close">&times;</button>
    <div class="modal-icon" id="modalIcon"></div>
    <h2 id="modalTitle"></h2>
    <p class="modal-description" id="modalDescription"></p>
    <div class="modal-info" id="modalInfo"></div>
    <div class="status"><span>COMING SOON</span></div>
  </div>
</div>`;

    var initCode = "\nlet fallbackFeatures=[\n{id:1,name:\"Business Crew\",icon:\"🏪\",color:\"#FF3B3B\",isNew:true,category:[\"posters\",\"doers\"],short:\"Your people. Your branches. First call.\",description:\"Run more than one branch? Register your business on Frenvi. People who worked with you before, and new people, can join your Crew on their own by selecting your business in the app. When you post a Boon, your Crew sees it first. If nobody accepts, it opens to regular Doers.\",info:\"Example: Aqua QSR with several branches. For Posters: fill shifts with trusted people first. For Doers: join the businesses you want to work for.\"},\n{id:2,name:\"Captain\",icon:\"🚩\",color:\"#FFB400\",isNew:true,category:[\"doers\",\"posters\"],short:\"Lead your crew. Fill big events.\",description:\"Experienced Doers can become a Captain for a designation or category, for example a Banquet Captain for event catering. Post an event requirement once, and share it with your own verified crew first.\",info:\"For Captains: build a verified crew and lead it. For Posters: book a ready, trusted team for events and large orders. Unfilled spots open to regular verified Doers.\"},\n{id:3,name:\"Frenvi Fellowship\",icon:\"🎓\",color:\"#8A4DFF\",isNew:true,category:[\"doers\",\"community\"],short:\"Earn experience. Build proof.\",description:\"A programme for students and newcomers. Complete real Boons, build your reputation and grow through six stages: Explorer, Contributor, Professional, Specialist, Fellow and Ambassador.\",info:\"Not a certificate. Proof of the work you actually did. Founding Fellows, Season 1.\"},\n{id:4,name:\"Squad Mode\",icon:\"👥\",color:\"#2F6BFF\",category:[\"posters\",\"doers\"],short:\"Build a team. Work together. Grow together.\",description:\"Work doesn’t always have to be a solo journey. Doers can team up and take on opportunities together.\",info:\"For Posters: Request a team for your requirements. For Doers: Build your squad and work together.\"},\n{id:5,name:\"Bulk Boon Posting\",icon:\"📦\",color:\"#12C26A\",category:[\"posters\"],short:\"Multiple requirements. One posting.\",description:\"Why post one task at a time? Verified businesses can post many people, or several shifts, in a single workflow.\",info:\"Designed for restaurants, cafes, bakeries and businesses with recurring workforce requirements.\"},\n{id:6,name:\"Weekly & Monthly Planner\",icon:\"📅\",color:\"#FFB400\",category:[\"posters\",\"doers\"],short:\"Plan ahead. Stay prepared.\",description:\"A smarter way to plan work. Posters can organise upcoming workforce requirements, while Doers can plan their availability.\",info:\"For Posters: Plan upcoming staffing requirements. For Doers: Organise your working schedule.\"},\n{id:7,name:\"Boon Drops\",icon:\"⚡\",color:\"#FF3B3B\",category:[\"posters\",\"doers\"],short:\"Unexpected opportunities. Be ready.\",description:\"Discover time-sensitive opportunities in your locality. When businesses need support, Doers can discover available boons.\",info:\"For Posters: Reach nearby talent for urgent requirements. For Doers: Discover and respond to local opportunities.\"},\n{id:8,name:\"Reputation & Skill Profile\",icon:\"🏆\",color:\"#2F6BFF\",category:[\"doers\",\"posters\"],short:\"Your work speaks for you.\",description:\"Build a recognisable identity through completed work, verified skills and genuine performance.\",info:\"For Doers: Build your professional reputation. For Posters: Discover people based on skills and work history.\"},\n{id:9,name:\"Flexible Work Planner\",icon:\"⏱️\",color:\"#12C26A\",category:[\"doers\"],short:\"Your time. Your choices.\",description:\"Get more control over how you organise your working hours and discover opportunities that fit your schedule.\",info:\"Designed to make flexible hourly work easier to organise.\"},\n{id:10,name:\"Local Leaderboard\",icon:\"🥇\",color:\"#FFB400\",category:[\"community\",\"doers\",\"posters\"],short:\"Your locality. Your recognition.\",description:\"A community recognition system celebrating outstanding Doers and Posters based on genuine platform activity.\",info:\"Recognise top performers, trusted businesses and active community members.\"},\n{id:11,name:\"Frenvi Challenges\",icon:\"🎯\",color:\"#FF3B3B\",category:[\"community\",\"doers\",\"posters\"],short:\"Challenge yourself. Make your mark.\",description:\"Community-driven challenges that encourage participation, skill development and meaningful activity.\",info:\"For Doers and Posters: Participate in challenges and earn recognition through real achievements.\"},\n{id:12,name:\"Founder’s Circle\",icon:\"🔥\",color:\"#8A4DFF\",category:[\"community\",\"doers\",\"posters\"],short:\"Be part of the first wave.\",description:\"An early-member identity for people and businesses helping shape the Frenvi community from the beginning.\",info:\"Founding-member recognition and early-member benefits.\"}\n];\nlet features=[];\nconst featureContainer=document.getElementById(\"features\");\nconst overlay=document.getElementById(\"overlay\");\nconst modal=document.querySelector(\".modal\");\nlet previousFocus=null;\nvar catNames={};\nfunction renderFeatures(tab){\n featureContainer.replaceChildren();\n features.filter(f=>tab===\"all\"||f.category.includes(tab)).forEach(feature=>{\n  const card=document.createElement(\"div\");card.className=\"feature-card\";\n  const media=document.createElement(\"div\");media.className=\"fc-media\";\n  media.style.background=\"linear-gradient(135deg,\"+feature.color+\"2e,\"+feature.color+\"12)\";\n  const ic=document.createElement(\"span\");ic.className=\"fc-icon\";ic.textContent=feature.icon;ic.style.color=feature.color;\n  media.appendChild(ic);if(feature.image){ic.style.display=\"none\";var im=document.createElement(\"img\");im.className=\"fc-img\";im.src=assetUrl(feature.image);im.alt=feature.name;im.loading=\"lazy\";media.appendChild(im);}\n  \n  const body=document.createElement(\"div\");body.className=\"fc-body\";\n  var kicker=document.createElement(\"div\");kicker.className=\"fc-kicker\";kicker.textContent=(feature.category||[]).map(function(c){return catNames[c]||c}).join(\" · \");\n  const title=document.createElement(\"h3\");title.textContent=feature.name;\n  const sub=document.createElement(\"p\");sub.className=\"fc-sub\";sub.textContent=feature.short||\"\";\n  const actions=document.createElement(\"div\");actions.className=\"fc-actions\";\n  const btn=document.createElement(\"button\");btn.type=\"button\";btn.className=\"fc-btn\";btn.textContent=\"Details\";\n  btn.addEventListener(\"click\",e=>{e.stopPropagation();openModal(feature,card)});\n  const fav=document.createElement(\"button\");fav.type=\"button\";fav.className=\"fc-fav\";fav.textContent=\"♡\";fav.setAttribute(\"aria-label\",\"Favorite\");\n  let liked=false;\n  fav.addEventListener(\"click\",e=>{e.stopPropagation();liked=!liked;fav.textContent=liked?\"♥\":\"♡\";fav.classList.toggle(\"liked\",liked)});\n  actions.append(btn,fav);\n  body.append(kicker,title,sub,actions);\n  card.append(media,body);\n  card.addEventListener(\"click\",()=>openModal(feature,card));\n  featureContainer.appendChild(card);\n });\n}\nfunction openModal(feature,trigger){\n previousFocus=trigger;\n var media=document.getElementById(\"modalMedia\");\n media.style.background=\"linear-gradient(135deg,\"+feature.color+\"2e,\"+feature.color+\"12)\";\n var ic=document.getElementById(\"modalIcon\");ic.textContent=feature.icon;ic.style.color=feature.color;var oldImg=document.getElementById(\"modalImg\");if(oldImg)oldImg.remove();if(feature.image){var mi=document.createElement(\"img\");mi.id=\"modalImg\";mi.className=\"fm-img\";mi.src=assetUrl(feature.image);mi.alt=feature.name;media.appendChild(mi);ic.style.display=\"none\";}else{ic.style.display=\"\";}\n document.getElementById(\"modalCat\").textContent=(feature.category||[]).map(function(c){return catNames[c]||c}).join(\" · \");\n document.getElementById(\"modalTitle\").textContent=feature.name;\n document.getElementById(\"modalSub\").textContent=feature.short||\"\";\n document.getElementById(\"modalDescription\").textContent=feature.description;\n document.getElementById(\"modalInfo\").textContent=feature.info;\n overlay.classList.add(\"show\");document.body.style.overflow=\"hidden\";\n document.getElementById(\"closeModal\").focus();\n}\nfunction closeModal(){\n overlay.classList.remove(\"show\");document.body.style.overflow=\"\";\n if(previousFocus)previousFocus.focus();\n}\ndocument.querySelectorAll(\".tab\").forEach(button=>{\n button.addEventListener(\"click\",()=>{\n  document.querySelectorAll(\".tab\").forEach(tab=>{\n   tab.classList.remove(\"active\");tab.setAttribute(\"aria-pressed\",\"false\");\n  });\n  button.classList.add(\"active\");button.setAttribute(\"aria-pressed\",\"true\");\n  renderFeatures(button.dataset.tab);\n });\n});\ndocument.getElementById(\"closeModal\").addEventListener(\"click\",closeModal);\noverlay.addEventListener(\"click\",event=>{if(event.target===overlay)closeModal()});\ndocument.addEventListener(\"keydown\",event=>{\n if(event.key===\"Escape\"&&overlay.classList.contains(\"show\"))closeModal();\n});\nrenderFeatures(\"all\");\n\n;(function(){\nvar API=(window.FRENVI_API_URL||\"http://localhost:5000/api\");var API_ORIGIN=API.replace(/\\/api\\/?$/,\"\");function assetUrl(u){return u&&u.indexOf(\"/uploads\")===0?API_ORIGIN+u:u}\nfunction rebuildTabs(cats){\n function pick(t){document.querySelectorAll(\".tab\").forEach(function(b){var on=b.dataset.tab===t;b.classList.toggle(\"active\",on);b.setAttribute(\"aria-pressed\",String(on));});renderFeatures(t);}\n \n var nav=document.querySelector(\".tabs\");if(!nav)return;\n nav.innerHTML=\"\";\n var all=document.createElement(\"button\");all.className=\"tab active\";all.dataset.tab=\"all\";all.textContent=\"All\";\n all.onclick=function(){pick(\"all\")};nav.appendChild(all);\n cats.forEach(function(c){var b=document.createElement(\"button\");b.className=\"tab\";b.dataset.tab=c.slug;b.textContent=c.name;b.onclick=function(){pick(c.slug)};nav.appendChild(b)});\n var cur=document.querySelector(\".tab.active\");pick(cur?cur.dataset.tab:\"all\");\n}\nfetch(API+\"/features\").then(function(r){return r.json()}).then(function(d){\n if(Array.isArray(d)){features=(d.map(function(f,i){return {id:f._id||i,name:f.name,icon:f.icon||\"◆\",color:[\"#FF3B3B\",\"#FFB400\",\"#8A4DFF\",\"#2F6BFF\",\"#12C26A\"][i%5],isNew:!!f.isNew,category:f.categories&&f.categories.length?f.categories:[\"community\"],short:f.short||\"\",description:f.description||\"\",info:f.info||\"\",image:f.image||\"\"};}));var ct=document.querySelector(\".tab.active\");renderFeatures(ct?ct.dataset.tab:\"all\");}\n}).catch(function(){features=fallbackFeatures.slice();var ct=document.querySelector(\".tab.active\");renderFeatures(ct?ct.dataset.tab:\"all\");});\nfetch(API+\"/categories?type=feature\").then(function(r){return r.json()}).then(function(d){if(Array.isArray(d))d.forEach(function(c){catNames[c.slug]=c.name});rebuildTabs(d)}).catch(function(){});\n})();\n";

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
