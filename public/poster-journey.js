
/* Frenvi journey section — self-contained vanilla JS.
   Add <div id="frenvi-doer-journey"></div> (or poster target) to your page,
   then include this script with <script src="..."></script>.
*/
(function () {
  const STYLE_ID = "frenvi-journey-styles";
  const css = `
  .fv-journey{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#14243d;padding:34px 20px;background:transparent}
  .fv-journey *{box-sizing:border-box}
  .fv-card{max-width:1240px;margin:0 auto;background:rgba(255,255,255,.97);border-radius:42px;padding:54px 6.5% 50px;box-shadow:0 22px 55px rgba(0,0,0,.12);overflow:hidden}
  .fv-head{text-align:center;margin:0 auto 42px}
  .fv-title{font-size:clamp(34px,4.5vw,58px);line-height:1.08;letter-spacing:-.04em;font-weight:800;margin:0;color:#14243d}
  .fv-title span{color:#ff3b3b}
  .fv-subtitle{font-size:clamp(17px,2vw,25px);line-height:1.35;color:#4b5260;margin:13px 0 0}
  .fv-steps{max-width:1050px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
  .fv-step{display:grid;grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr);align-items:center;min-height:122px;position:relative}
  .fv-step:before{display:none}
  .fv-copy{padding:22px 28px;border-top:1px solid #ffd9d9;border-bottom:1px solid #ffd9d9;min-height:102px;display:flex;flex-direction:column;justify-content:center}
  .fv-copy h3{font-size:20px;line-height:1.2;margin:0 0 8px;font-weight:750;color:#17243a}
  .fv-copy p{font-size:16px;line-height:1.45;margin:0;color:#4d5360}
  .fv-copy.left{text-align:right;border-left:1px solid transparent;border-radius:0 0 0 0}
  .fv-copy.right{text-align:left}
  .fv-icon{width:104px;height:104px;border:1.5px solid #ffb3b3;border-radius:50%;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.08);display:grid;place-items:center;z-index:1;margin:auto;color:#ff3b3b}
  .fv-icon svg{width:42px;height:42px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .fv-step:nth-child(odd) .fv-copy.left{grid-column:1;grid-row:1}
  .fv-step:nth-child(odd) .fv-icon{grid-column:2;grid-row:1}
  .fv-step:nth-child(odd) .fv-copy.right{grid-column:3;grid-row:1}
  .fv-step:nth-child(even) .fv-copy.left{grid-column:1;grid-row:1}
  .fv-step:nth-child(even) .fv-icon{grid-column:2;grid-row:1}
  .fv-step:nth-child(even) .fv-copy.right{grid-column:3;grid-row:1}
  .fv-step .fv-copy.left:empty,.fv-step .fv-copy.right:empty{border-color:transparent}
  .fv-step .fv-copy.left:empty:after,.fv-step .fv-copy.right:empty:after{content:"";display:block}
  .fv-step[data-side="right"] .fv-copy.left{visibility:hidden}
  .fv-step[data-side="left"] .fv-copy.right{visibility:hidden}.fv-step[data-side="left"] .fv-icon{grid-column:3;grid-row:1;justify-self:start;margin-left:0;margin-right:auto}.fv-step[data-side="right"] .fv-icon{grid-column:1;grid-row:1;justify-self:end;margin-right:0;margin-left:auto}
  @media(max-width:700px){
    .fv-journey{padding:18px 10px}
    .fv-card{padding:34px 18px;border-radius:26px}
    .fv-head{margin-bottom:26px}
    .fv-steps{gap:10px}
    .fv-step{grid-template-columns:64px minmax(0,1fr);min-height:unset;gap:12px}
    .fv-step:before{left:31px;top:0;bottom:0}
    .fv-icon{width:62px;height:62px;grid-column:1!important;grid-row:1!important}
    .fv-icon svg{width:28px;height:28px}
    .fv-copy,.fv-copy.left,.fv-copy.right{grid-column:2!important;grid-row:1!important;text-align:left!important;min-height:unset;padding:15px 4px;border-top:1px solid #ffd9d9;border-bottom:1px solid #ffd9d9}
    .fv-step[data-side="right"] .fv-copy.left,.fv-step[data-side="left"] .fv-copy.right{display:none}
    .fv-copy h3{font-size:17px}
    .fv-copy p{font-size:14px}
  }`;
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  const icons = {
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.1 3.5-6 8-6 2.2 0 4 .5 5.3 1.6"/><path d="m17 19 2 2 4-5"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    wallet: '<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M3 9V5a2 2 0 0 1 2-2h13M16 13h5v4h-5a2 2 0 0 1 0-4Z"/>',
    post: '<path d="M3 11 21 3l-8 18-2-8-8-2Z"/><path d="m11 13 5-5"/>',
    people: '<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.2a4 4 0 0 1 0 7.6"/>',
    track: '<path d="M4 19V9M10 19V5M16 19v-7M22 19V2"/>',
    check: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8 12 3 3 5-6"/>'
  };

  function step(title, desc, icon, side) {
    const copy = `<div class="fv-copy ${side === "left" ? "left" : "right"}"><h3>${title}</h3><p>${desc}</p></div>`;
    const blank = `<div class="fv-copy ${side === "left" ? "right" : "left"}"></div>`;
    return `<article class="fv-step" data-side="${side}">${side === "left" ? copy + blank : blank + copy}<div class="fv-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[icon]}</svg></div></article>`;
  }

  window.FrenviJourney = window.FrenviJourney || {};
  window.FrenviJourney.mount = function (targetId, config) {
    const target = typeof targetId === "string" ? document.getElementById(targetId) : targetId;
    if (!target) return;
    const steps = config.steps.map((s, i) => step(s.title, s.description, s.icon, i % 2 === 0 ? "right" : "left")).join("");
    target.innerHTML = `<section class="fv-journey"><div class="fv-card"><header class="fv-head"><h2 class="fv-title">${config.title}<span> ${config.highlight}</span></h2><p class="fv-subtitle">${config.subtitle}</p></header><div class="fv-steps">${steps}</div></div></section>`;
  };
})();

window.FrenviJourney.posterConfig = {
    title: "Poster", highlight: "Journey",
    subtitle: "Post work. Get it done easily.",
    steps: [
      { title: "Post a Boon", description: "Share your work requirement, designation, workplace, date, time and hourly pay.", icon: "post" },
      { title: "Get Matched with Doers", description: "Frenvi verifies the requirement and makes your boon visible to suitable nearby doers.", icon: "people" },
      { title: "Track the Work", description: "Connect with the accepted doer, follow the work status and confirm completion.", icon: "track" },
      { title: "Complete Payment", description: "Pay for the hours worked through the available payment option and close the boon.", icon: "check" }
    ]
  };
