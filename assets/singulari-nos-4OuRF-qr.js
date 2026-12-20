var e=`<!DOCTYPE html>
<html lang="en">
<head><meta name="google-site-verification" content="iU1Cjy7JnMzmdxXjgf_K-RDpeQPUsJp5BEoS_rc3tpo" />
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/><script>if(navigator.userAgent.match(/MSIE|Internet Explorer/i)||navigator.userAgent.match(/Trident\\/7\\..*?rv:11/i)){var href=document.location.href;if(!href.match(/[?&]nowprocket/)){if(href.indexOf("?")==-1){if(href.indexOf("#")==-1){document.location.href=href+"?nowprocket=1"}else{document.location.href=href.replace("#","?nowprocket=1#")}}else{if(href.indexOf("#")==-1){document.location.href=href+"&nowprocket=1"}else{document.location.href=href.replace("#","&nowprocket=1#")}}}}<\/script><script>(()=>{class RocketLazyLoadScripts{constructor(){this.v="2.0.5",this.userEvents=["keydown","keyup","mousedown","mouseup","mousemove","mouseover","mouseout","touchmove","touchstart","touchend","touchcancel","wheel","click","dblclick","input"],this.attributeEvents=["onblur","onclick","oncontextmenu","ondblclick","onfocus","onmousedown","onmouseenter","onmouseleave","onmousemove","onmouseout","onmouseover","onmouseup","onmousewheel","onscroll","onsubmit"]}async t(){this.i(),this.o(),/iP(ad|hone)/.test(navigator.userAgent)&&this.h(),this.u(),this.l(this),this.m(),this.k(this),this.p(this),this._(),await Promise.all([this.R(),this.L()]),this.lastBreath=Date.now(),this.S(this),this.P(),this.D(),this.O(),this.M(),await this.C(this.delayedScripts.normal),await this.C(this.delayedScripts.defer),await this.C(this.delayedScripts.async),await this.T(),await this.F(),await this.j(),await this.A(),window.dispatchEvent(new Event("rocket-allScriptsLoaded")),this.everythingLoaded=!0,this.lastTouchEnd&&await new Promise(t=>setTimeout(t,500-Date.now()+this.lastTouchEnd)),this.I(),this.H(),this.U(),this.W()}i(){this.CSPIssue=sessionStorage.getItem("rocketCSPIssue"),document.addEventListener("securitypolicyviolation",t=>{this.CSPIssue||"script-src-elem"!==t.violatedDirective||"data"!==t.blockedURI||(this.CSPIssue=!0,sessionStorage.setItem("rocketCSPIssue",!0))},{isRocket:!0})}o(){window.addEventListener("pageshow",t=>{this.persisted=t.persisted,this.realWindowLoadedFired=!0},{isRocket:!0}),window.addEventListener("pagehide",()=>{this.onFirstUserAction=null},{isRocket:!0})}h(){let t;function e(e){t=e}window.addEventListener("touchstart",e,{isRocket:!0}),window.addEventListener("touchend",function i(o){o.changedTouches[0]&&t.changedTouches[0]&&Math.abs(o.changedTouches[0].pageX-t.changedTouches[0].pageX)<10&&Math.abs(o.changedTouches[0].pageY-t.changedTouches[0].pageY)<10&&o.timeStamp-t.timeStamp<200&&(window.removeEventListener("touchstart",e,{isRocket:!0}),window.removeEventListener("touchend",i,{isRocket:!0}),"INPUT"===o.target.tagName&&"text"===o.target.type||(o.target.dispatchEvent(new TouchEvent("touchend",{target:o.target,bubbles:!0})),o.target.dispatchEvent(new MouseEvent("mouseover",{target:o.target,bubbles:!0})),o.target.dispatchEvent(new PointerEvent("click",{target:o.target,bubbles:!0,cancelable:!0,detail:1,clientX:o.changedTouches[0].clientX,clientY:o.changedTouches[0].clientY})),event.preventDefault()))},{isRocket:!0})}q(t){this.userActionTriggered||("mousemove"!==t.type||this.firstMousemoveIgnored?"keyup"===t.type||"mouseover"===t.type||"mouseout"===t.type||(this.userActionTriggered=!0,this.onFirstUserAction&&this.onFirstUserAction()):this.firstMousemoveIgnored=!0),"click"===t.type&&t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation(),"touchstart"===this.lastEvent&&"touchend"===t.type&&(this.lastTouchEnd=Date.now()),"click"===t.type&&(this.lastTouchEnd=0),this.lastEvent=t.type,t.composedPath&&t.composedPath()[0].getRootNode()instanceof ShadowRoot&&(t.rocketTarget=t.composedPath()[0]),this.savedUserEvents.push(t)}u(){this.savedUserEvents=[],this.userEventHandler=this.q.bind(this),this.userEvents.forEach(t=>window.addEventListener(t,this.userEventHandler,{passive:!1,isRocket:!0})),document.addEventListener("visibilitychange",this.userEventHandler,{isRocket:!0})}U(){this.userEvents.forEach(t=>window.removeEventListener(t,this.userEventHandler,{passive:!1,isRocket:!0})),document.removeEventListener("visibilitychange",this.userEventHandler,{isRocket:!0}),this.savedUserEvents.forEach(t=>{(t.rocketTarget||t.target).dispatchEvent(new window[t.constructor.name](t.type,t))})}m(){const t="return false",e=Array.from(this.attributeEvents,t=>"data-rocket-"+t),i="["+this.attributeEvents.join("],[")+"]",o="[data-rocket-"+this.attributeEvents.join("],[data-rocket-")+"]",s=(e,i,o)=>{o&&o!==t&&(e.setAttribute("data-rocket-"+i,o),e["rocket"+i]=new Function("event",o),e.setAttribute(i,t))};new MutationObserver(t=>{for(const n of t)"attributes"===n.type&&(n.attributeName.startsWith("data-rocket-")||this.everythingLoaded?n.attributeName.startsWith("data-rocket-")&&this.everythingLoaded&&this.N(n.target,n.attributeName.substring(12)):s(n.target,n.attributeName,n.target.getAttribute(n.attributeName))),"childList"===n.type&&n.addedNodes.forEach(t=>{if(t.nodeType===Node.ELEMENT_NODE)if(this.everythingLoaded)for(const i of[t,...t.querySelectorAll(o)])for(const t of i.getAttributeNames())e.includes(t)&&this.N(i,t.substring(12));else for(const e of[t,...t.querySelectorAll(i)])for(const t of e.getAttributeNames())this.attributeEvents.includes(t)&&s(e,t,e.getAttribute(t))})}).observe(document,{subtree:!0,childList:!0,attributeFilter:[...this.attributeEvents,...e]})}I(){this.attributeEvents.forEach(t=>{document.querySelectorAll("[data-rocket-"+t+"]").forEach(e=>{this.N(e,t)})})}N(t,e){const i=t.getAttribute("data-rocket-"+e);i&&(t.setAttribute(e,i),t.removeAttribute("data-rocket-"+e))}k(t){Object.defineProperty(HTMLElement.prototype,"onclick",{get(){return this.rocketonclick||null},set(e){this.rocketonclick=e,this.setAttribute(t.everythingLoaded?"onclick":"data-rocket-onclick","this.rocketonclick(event)")}})}S(t){function e(e,i){let o=e[i];e[i]=null,Object.defineProperty(e,i,{get:()=>o,set(s){t.everythingLoaded?o=s:e["rocket"+i]=o=s}})}e(document,"onreadystatechange"),e(window,"onload"),e(window,"onpageshow");try{Object.defineProperty(document,"readyState",{get:()=>t.rocketReadyState,set(e){t.rocketReadyState=e},configurable:!0}),document.readyState="loading"}catch(t){console.log("WPRocket DJE readyState conflict, bypassing")}}l(t){this.originalAddEventListener=EventTarget.prototype.addEventListener,this.originalRemoveEventListener=EventTarget.prototype.removeEventListener,this.savedEventListeners=[],EventTarget.prototype.addEventListener=function(e,i,o){o&&o.isRocket||!t.B(e,this)&&!t.userEvents.includes(e)||t.B(e,this)&&!t.userActionTriggered||e.startsWith("rocket-")||t.everythingLoaded?t.originalAddEventListener.call(this,e,i,o):(t.savedEventListeners.push({target:this,remove:!1,type:e,func:i,options:o}),"mouseenter"!==e&&"mouseleave"!==e||t.originalAddEventListener.call(this,e,t.savedUserEvents.push,o))},EventTarget.prototype.removeEventListener=function(e,i,o){o&&o.isRocket||!t.B(e,this)&&!t.userEvents.includes(e)||t.B(e,this)&&!t.userActionTriggered||e.startsWith("rocket-")||t.everythingLoaded?t.originalRemoveEventListener.call(this,e,i,o):t.savedEventListeners.push({target:this,remove:!0,type:e,func:i,options:o})}}J(t,e){this.savedEventListeners=this.savedEventListeners.filter(i=>{let o=i.type,s=i.target||window;return e!==o||t!==s||(this.B(o,s)&&(i.type="rocket-"+o),this.$(i),!1)})}H(){EventTarget.prototype.addEventListener=this.originalAddEventListener,EventTarget.prototype.removeEventListener=this.originalRemoveEventListener,this.savedEventListeners.forEach(t=>this.$(t))}$(t){t.remove?this.originalRemoveEventListener.call(t.target,t.type,t.func,t.options):this.originalAddEventListener.call(t.target,t.type,t.func,t.options)}p(t){let e;function i(e){return t.everythingLoaded?e:e.split(" ").map(t=>"load"===t||t.startsWith("load.")?"rocket-jquery-load":t).join(" ")}function o(o){function s(e){const s=o.fn[e];o.fn[e]=o.fn.init.prototype[e]=function(){return this[0]===window&&t.userActionTriggered&&("string"==typeof arguments[0]||arguments[0]instanceof String?arguments[0]=i(arguments[0]):"object"==typeof arguments[0]&&Object.keys(arguments[0]).forEach(t=>{const e=arguments[0][t];delete arguments[0][t],arguments[0][i(t)]=e})),s.apply(this,arguments),this}}if(o&&o.fn&&!t.allJQueries.includes(o)){const e={DOMContentLoaded:[],"rocket-DOMContentLoaded":[]};for(const t in e)document.addEventListener(t,()=>{e[t].forEach(t=>t())},{isRocket:!0});o.fn.ready=o.fn.init.prototype.ready=function(i){function s(){parseInt(o.fn.jquery)>2?setTimeout(()=>i.bind(document)(o)):i.bind(document)(o)}return"function"==typeof i&&(t.realDomReadyFired?!t.userActionTriggered||t.fauxDomReadyFired?s():e["rocket-DOMContentLoaded"].push(s):e.DOMContentLoaded.push(s)),this},s("on"),s("one"),s("off"),t.allJQueries.push(o)}e=o}t.allJQueries=[],o(window.jQuery),Object.defineProperty(window,"jQuery",{get:()=>e,set(t){o(t)}})}P(){const t=new Map;document.write=document.writeln=function(e){const i=document.currentScript,o=document.createRange(),s=i.parentElement;let n=t.get(i);void 0===n&&(n=i.nextSibling,t.set(i,n));const c=document.createDocumentFragment();o.setStart(c,0),c.appendChild(o.createContextualFragment(e)),s.insertBefore(c,n)}}async R(){return new Promise(t=>{this.userActionTriggered?t():this.onFirstUserAction=t})}async L(){return new Promise(t=>{document.addEventListener("DOMContentLoaded",()=>{this.realDomReadyFired=!0,t()},{isRocket:!0})})}async j(){return this.realWindowLoadedFired?Promise.resolve():new Promise(t=>{window.addEventListener("load",t,{isRocket:!0})})}M(){this.pendingScripts=[];this.scriptsMutationObserver=new MutationObserver(t=>{for(const e of t)e.addedNodes.forEach(t=>{"SCRIPT"!==t.tagName||!t.src||t.noModule||t.isWPRocket||this.pendingScripts.push({script:t,promise:new Promise(e=>{const i=()=>{const i=this.pendingScripts.findIndex(e=>e.script===t);i>=0&&this.pendingScripts.splice(i,1),e()};t.addEventListener("load",i,{isRocket:!0}),t.addEventListener("error",i,{isRocket:!0}),setTimeout(i,1e3)})})})}),this.scriptsMutationObserver.observe(document,{childList:!0,subtree:!0})}async F(){await this.X(),this.pendingScripts.length?(await this.pendingScripts[0].promise,await this.F()):this.scriptsMutationObserver.disconnect()}D(){this.delayedScripts={normal:[],async:[],defer:[]},document.querySelectorAll("script[type$=rocketlazyloadscript]").forEach(t=>{t.hasAttribute("data-rocket-src")?t.hasAttribute("async")&&!1!==t.async?this.delayedScripts.async.push(t):t.hasAttribute("defer")&&!1!==t.defer||"module"===t.getAttribute("data-rocket-type")?this.delayedScripts.defer.push(t):this.delayedScripts.normal.push(t):this.delayedScripts.normal.push(t)})}async _(){await this.L();let t=[];document.querySelectorAll("script[type$=rocketlazyloadscript][data-rocket-src]").forEach(e=>{let i=e.getAttribute("data-rocket-src");if(i&&!i.startsWith("data:")){i.startsWith("//")&&(i=location.protocol+i);try{const o=new URL(i).origin;o!==location.origin&&t.push({src:o,crossOrigin:e.crossOrigin||"module"===e.getAttribute("data-rocket-type")})}catch(t){}}}),t=[...new Map(t.map(t=>[JSON.stringify(t),t])).values()],this.Y(t,"preconnect")}async G(t){if(await this.K(),!0!==t.noModule||!("noModule"in HTMLScriptElement.prototype))return new Promise(e=>{let i;function o(){(i||t).setAttribute("data-rocket-status","executed"),e()}try{if(navigator.userAgent.includes("Firefox/")||""===navigator.vendor||this.CSPIssue)i=document.createElement("script"),[...t.attributes].forEach(t=>{let e=t.nodeName;"type"!==e&&("data-rocket-type"===e&&(e="type"),"data-rocket-src"===e&&(e="src"),i.setAttribute(e,t.nodeValue))}),t.text&&(i.text=t.text),t.nonce&&(i.nonce=t.nonce),i.hasAttribute("src")?(i.addEventListener("load",o,{isRocket:!0}),i.addEventListener("error",()=>{i.setAttribute("data-rocket-status","failed-network"),e()},{isRocket:!0}),setTimeout(()=>{i.isConnected||e()},1)):(i.text=t.text,o()),i.isWPRocket=!0,t.parentNode.replaceChild(i,t);else{const i=t.getAttribute("data-rocket-type"),s=t.getAttribute("data-rocket-src");i?(t.type=i,t.removeAttribute("data-rocket-type")):t.removeAttribute("type"),t.addEventListener("load",o,{isRocket:!0}),t.addEventListener("error",i=>{this.CSPIssue&&i.target.src.startsWith("data:")?(console.log("WPRocket: CSP fallback activated"),t.removeAttribute("src"),this.G(t).then(e)):(t.setAttribute("data-rocket-status","failed-network"),e())},{isRocket:!0}),s?(t.fetchPriority="high",t.removeAttribute("data-rocket-src"),t.src=s):t.src="data:text/javascript;base64,"+window.btoa(unescape(encodeURIComponent(t.text)))}}catch(i){t.setAttribute("data-rocket-status","failed-transform"),e()}});t.setAttribute("data-rocket-status","skipped")}async C(t){const e=t.shift();return e?(e.isConnected&&await this.G(e),this.C(t)):Promise.resolve()}O(){this.Y([...this.delayedScripts.normal,...this.delayedScripts.defer,...this.delayedScripts.async],"preload")}Y(t,e){this.trash=this.trash||[];let i=!0;var o=document.createDocumentFragment();t.forEach(t=>{const s=t.getAttribute&&t.getAttribute("data-rocket-src")||t.src;if(s&&!s.startsWith("data:")){const n=document.createElement("link");n.href=s,n.rel=e,"preconnect"!==e&&(n.as="script",n.fetchPriority=i?"high":"low"),t.getAttribute&&"module"===t.getAttribute("data-rocket-type")&&(n.crossOrigin=!0),t.crossOrigin&&(n.crossOrigin=t.crossOrigin),t.integrity&&(n.integrity=t.integrity),t.nonce&&(n.nonce=t.nonce),o.appendChild(n),this.trash.push(n),i=!1}}),document.head.appendChild(o)}W(){this.trash.forEach(t=>t.remove())}async T(){try{document.readyState="interactive"}catch(t){}this.fauxDomReadyFired=!0;try{await this.K(),this.J(document,"readystatechange"),document.dispatchEvent(new Event("rocket-readystatechange")),await this.K(),document.rocketonreadystatechange&&document.rocketonreadystatechange(),await this.K(),this.J(document,"DOMContentLoaded"),document.dispatchEvent(new Event("rocket-DOMContentLoaded")),await this.K(),this.J(window,"DOMContentLoaded"),window.dispatchEvent(new Event("rocket-DOMContentLoaded"))}catch(t){console.error(t)}}async A(){try{document.readyState="complete"}catch(t){}try{await this.K(),this.J(document,"readystatechange"),document.dispatchEvent(new Event("rocket-readystatechange")),await this.K(),document.rocketonreadystatechange&&document.rocketonreadystatechange(),await this.K(),this.J(window,"load"),window.dispatchEvent(new Event("rocket-load")),await this.K(),window.rocketonload&&window.rocketonload(),await this.K(),this.allJQueries.forEach(t=>t(window).trigger("rocket-jquery-load")),await this.K(),this.J(window,"pageshow");const t=new Event("rocket-pageshow");t.persisted=this.persisted,window.dispatchEvent(t),await this.K(),window.rocketonpageshow&&window.rocketonpageshow({persisted:this.persisted})}catch(t){console.error(t)}}async K(){Date.now()-this.lastBreath>45&&(await this.X(),this.lastBreath=Date.now())}async X(){return document.hidden?new Promise(t=>setTimeout(t)):new Promise(t=>requestAnimationFrame(t))}B(t,e=window){return e===document&&"readystatechange"===t||(e===document&&"DOMContentLoaded"===t||(e===window&&"DOMContentLoaded"===t||(e===window&&"load"===t||e===window&&"pageshow"===t)))}static run(){(new RocketLazyLoadScripts).t()}}RocketLazyLoadScripts.run()})();
<\/script>
    <!-- Global site tag (gtag.js) - Google Analytics -->
<script type="text/rocketlazyloadscript" async data-rocket-src="https://www.googletagmanager.com/gtag/js?id=UA-102054370-1"><\/script>
<script type="text/rocketlazyloadscript">
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'UA-102054370-1');
<\/script>
<!-- Google Tag Manager -->
<script type="text/rocketlazyloadscript">(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TP5RM8M');<\/script>
<!-- End Google Tag Manager -->
<script type="text/rocketlazyloadscript">
  (function(d) {
    var config = {
      kitId: 'acd7kas',
      scriptTimeout: 3000,
      async: false
    },
    h=d.documentElement,t=setTimeout(function(){h.className=h.className.replace(/\\bwf-loading\\b/g,"")+" wf-inactive";},config.scriptTimeout),tk=d.createElement("script"),f=false,s=d.getElementsByTagName("script")[0],a;h.className+=" wf-loading";tk.src='https://use.typekit.net/'+config.kitId+'.js';tk.async=true;tk.onload=tk.onreadystatechange=function(){a=this.readyState;if(f||a&&a!="complete"&&a!="loaded")return;f=true;clearTimeout(t);try{Typekit.load(config)}catch(e){}};s.parentNode.insertBefore(tk,s)
  })(document);
<\/script>
    
    
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1.0"/>

  <!-- CSS  -->
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
  <link data-minify="1" href="https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/themes/papalencyclicals/sass/materialize.css?ver=1787588790" type="text/css" rel="stylesheet" media="screen,projection"/>
  <link data-minify="1" href="https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/themes/papalencyclicals/css/custom.css?ver=1787588790" type="text/css" rel="stylesheet" media="screen,projection"/>

<script type="text/rocketlazyloadscript">
  (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

  ga('create', 'UA-553293-1', 'auto');
  ga('send', 'pageview');

<\/script>

	

	

<!-- Search Engine Optimization by Rank Math PRO - https://rankmath.com/ -->
<title>Singulari Nos - Papal Encyclicals</title>
<link data-rocket-prefetch href="https://fonts.googleapis.com" rel="dns-prefetch">
<link data-rocket-prefetch href="https://www.statcounter.com" rel="dns-prefetch"><link rel="preload" data-rocket-preload as="image" href="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/images/header_background.png" fetchpriority="high">
<meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
<link rel="canonical" href="https://www.papalencyclicals.net/greg16/g16singu.htm" />
<meta property="og:locale" content="en_US" />
<meta property="og:type" content="article" />
<meta property="og:title" content="Singulari Nos - Papal Encyclicals" />
<meta property="og:description" content="ON THE ERRORS OF LAMMENAIS To All the Patriarchs, Primates, Archbishops, and Bishops. Venerable Brothers, Greetings and Apostolic Blessing. The illustrious examples of faith, obedience, and devotion conveyed by the enthusiastic reception given everywhere to Our encyclical letter of August &hellip; &lt;a href=&quot;https://www.papalencyclicals.net/greg16/g16singu.htm&quot;&gt;Continue reading &lt;span class=&quot;meta-nav&quot;&gt;&rarr;&lt;/span&gt;&lt;/a&gt;" />
<meta property="og:url" content="https://www.papalencyclicals.net/greg16/g16singu.htm" />
<meta property="article:publisher" content="https://www.facebook.com/Papal-Encyclicals-Online-251044674639/" />
<meta property="article:section" content="Pope Gregory XVI (February 2, 1831 - June 1, 1846)" />
<meta property="og:updated_time" content="2024-01-31T19:04:34-05:00" />
<meta property="article:published_time" content="1834-06-25T05:40:47-04:56" />
<meta property="article:modified_time" content="2024-01-31T19:04:34-05:00" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Singulari Nos - Papal Encyclicals" />
<meta name="twitter:description" content="ON THE ERRORS OF LAMMENAIS To All the Patriarchs, Primates, Archbishops, and Bishops. Venerable Brothers, Greetings and Apostolic Blessing. The illustrious examples of faith, obedience, and devotion conveyed by the enthusiastic reception given everywhere to Our encyclical letter of August &hellip; &lt;a href=&quot;https://www.papalencyclicals.net/greg16/g16singu.htm&quot;&gt;Continue reading &lt;span class=&quot;meta-nav&quot;&gt;&rarr;&lt;/span&gt;&lt;/a&gt;" />
<meta name="twitter:label1" content="Written by" />
<meta name="twitter:data1" content="Pope Gregory XVI" />
<meta name="twitter:label2" content="Time to read" />
<meta name="twitter:data2" content="8 minutes" />
<script type="application/ld+json" class="rank-math-schema-pro">{"@context":"https://schema.org","@graph":[{"@type":["Person","Organization"],"@id":"https://www.papalencyclicals.net/#person","name":"Papal Encyclicals","sameAs":["https://www.facebook.com/Papal-Encyclicals-Online-251044674639/"]},{"@type":"WebSite","@id":"https://www.papalencyclicals.net/#website","url":"https://www.papalencyclicals.net","publisher":{"@id":"https://www.papalencyclicals.net/#person"},"inLanguage":"en-US"},{"@type":"WebPage","@id":"https://www.papalencyclicals.net/greg16/g16singu.htm#webpage","url":"https://www.papalencyclicals.net/greg16/g16singu.htm","name":"Singulari Nos - Papal Encyclicals","datePublished":"1834-06-25T05:40:47-04:56","dateModified":"2024-01-31T19:04:34-05:00","isPartOf":{"@id":"https://www.papalencyclicals.net/#website"},"inLanguage":"en-US"},{"@type":"Person","@id":"https://www.papalencyclicals.net/author/popegregoryxvi","name":"Pope Gregory XVI","url":"https://www.papalencyclicals.net/author/popegregoryxvi","image":{"@type":"ImageObject","@id":"https://secure.gravatar.com/avatar/bcf76addaa85c702da9f26b8cb0c8aae6d2a782312afd8f8b5cfe20605bbb7c3?s=96&amp;d=mm&amp;r=g","url":"https://secure.gravatar.com/avatar/bcf76addaa85c702da9f26b8cb0c8aae6d2a782312afd8f8b5cfe20605bbb7c3?s=96&amp;d=mm&amp;r=g","caption":"Pope Gregory XVI","inLanguage":"en-US"}},{"@type":"BlogPosting","headline":"Singulari Nos - Papal Encyclicals","datePublished":"1834-06-25T05:40:47-04:56","dateModified":"2024-01-31T19:04:34-05:00","author":{"@id":"https://www.papalencyclicals.net/author/popegregoryxvi","name":"Pope Gregory XVI"},"publisher":{"@id":"https://www.papalencyclicals.net/#person"},"description":"To All the Patriarchs, Primates, Archbishops, and Bishops.","name":"Singulari Nos - Papal Encyclicals","@id":"https://www.papalencyclicals.net/greg16/g16singu.htm#richSnippet","isPartOf":{"@id":"https://www.papalencyclicals.net/greg16/g16singu.htm#webpage"},"inLanguage":"en-US","mainEntityOfPage":{"@id":"https://www.papalencyclicals.net/greg16/g16singu.htm#webpage"}}]}<\/script>
<!-- /Rank Math WordPress SEO plugin -->

<link rel='dns-prefetch' href='//www.statcounter.com' />
<link rel='dns-prefetch' href='//a.omappapi.com' />
<link rel='dns-prefetch' href='//maps.googleapis.com' />

<link rel="alternate" type="application/rss+xml" title="Papal Encyclicals &raquo; Feed" href="https://www.papalencyclicals.net/feed" />
<link rel="alternate" type="application/rss+xml" title="Papal Encyclicals &raquo; Comments Feed" href="https://www.papalencyclicals.net/comments/feed" />
<link rel="alternate" title="oEmbed (JSON)" type="application/json+oembed" href="https://www.papalencyclicals.net/wp-json/oembed/1.0/embed?url=https%3A%2F%2Fwww.papalencyclicals.net%2Fgreg16%2Fg16singu.htm" />
<link rel="alternate" title="oEmbed (XML)" type="text/xml+oembed" href="https://www.papalencyclicals.net/wp-json/oembed/1.0/embed?url=https%3A%2F%2Fwww.papalencyclicals.net%2Fgreg16%2Fg16singu.htm&#038;format=xml" />
<style id="wp-img-auto-sizes-contain-inline-css">
img:is([sizes=auto i],[sizes^="auto," i]){contain-intrinsic-size:3000px 1500px}
/*# sourceURL=wp-img-auto-sizes-contain-inline-css */
</style>
<style id="wp-emoji-styles-inline-css">

	img.wp-smiley, img.emoji {
		display: inline !important;
		border: none !important;
		box-shadow: none !important;
		height: 1em !important;
		width: 1em !important;
		margin: 0 0.07em !important;
		vertical-align: -0.1em !important;
		background: none !important;
		padding: 0 !important;
	}
/*# sourceURL=wp-emoji-styles-inline-css */
</style>


<link data-minify="1" rel='stylesheet' id='categories-images-styles-css' href='https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/categories-images/assets/css/zci-styles.css?ver=1787588790' media='all' />
<link data-minify="1" rel='stylesheet' id='hero-animations-lib-css' href='https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/css-hero-animator/assets/lib/animations.css?ver=1787588790' media='all' />
<link rel='stylesheet' id='ubermenu-css' href='https://www.papalencyclicals.net/wp-content/plugins/ubermenu/pro/assets/css/ubermenu.min.css?ver=3.2.7' media='all' />
<link data-minify="1" rel='stylesheet' id='ubermenu-black-white-2-css' href='https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/ubermenu/assets/css/skins/blackwhite2.css?ver=1787588790' media='all' />
<link data-minify="1" rel='stylesheet' id='ubermenu-font-awesome-css' href='https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/ubermenu/assets/css/fontawesome/css/font-awesome.min.css?ver=1787588790' media='all' />
<style id="rocket-lazyload-inline-css">
.rll-youtube-player{position:relative;padding-bottom:56.23%;height:0;overflow:hidden;max-width:100%;}.rll-youtube-player:focus-within{outline: 2px solid currentColor;outline-offset: 5px;}.rll-youtube-player iframe{position:absolute;top:0;left:0;width:100%;height:100%;z-index:100;background:0 0}.rll-youtube-player img{bottom:0;display:block;left:0;margin:auto;max-width:100%;width:100%;position:absolute;right:0;top:0;border:none;height:auto;-webkit-transition:.4s all;-moz-transition:.4s all;transition:.4s all}.rll-youtube-player img:hover{-webkit-filter:brightness(75%)}.rll-youtube-player .play{height:100%;width:100%;left:0;top:0;position:absolute;background:url(https://www.papalencyclicals.net/wp-content/plugins/wp-rocket/assets/img/youtube.png) no-repeat center;background-color: transparent !important;cursor:pointer;border:none;}
/*# sourceURL=rocket-lazyload-inline-css */
</style>
<link data-minify="1" rel='stylesheet' id='csshero-main-stylesheet-css' href='https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/uploads/2020/02/csshero-static-style-papal-encyclicals-online.css?ver=1787588790' media='all' />
<script type="text/rocketlazyloadscript" id="jquery-core-js" data-rocket-src="https://www.papalencyclicals.net/wp-includes/js/jquery/jquery.min.js?ver=3.7.1" data-rocket-defer defer><\/script>
<script type="text/rocketlazyloadscript" id="jquery-migrate-js" data-rocket-src="https://www.papalencyclicals.net/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1" data-rocket-defer defer><\/script>
<link rel="https://api.w.org/" href="https://www.papalencyclicals.net/wp-json/" /><link rel="alternate" title="JSON" type="application/json" href="https://www.papalencyclicals.net/wp-json/wp/v2/posts/806" /><link rel="EditURI" type="application/rsd+xml" title="RSD" href="https://www.papalencyclicals.net/xmlrpc.php?rsd" />
<link rel='shortlink' href='https://www.papalencyclicals.net/?p=806' />
		<script type="text/rocketlazyloadscript" data-rocket-type="text/javascript">
			var _statcounter = _statcounter || [];
			_statcounter.push({"tags": {"author": "popegregoryXVI"}});
		<\/script>
		<style id="ubermenu-custom-generated-css">
/** UberMenu Custom Menu Styles (Customizer) **/
/* main */
.ubermenu.ubermenu-main { background:none; border:none; box-shadow:none; }
.ubermenu.ubermenu-main .ubermenu-item-level-0 > .ubermenu-target { border:none; box-shadow:none; }
.ubermenu.ubermenu-main.ubermenu-horizontal .ubermenu-submenu-drop.ubermenu-submenu-align-left_edge_bar, .ubermenu.ubermenu-main.ubermenu-horizontal .ubermenu-submenu-drop.ubermenu-submenu-align-full_width { left:0; }
.ubermenu.ubermenu-main.ubermenu-horizontal .ubermenu-item-level-0.ubermenu-active > .ubermenu-submenu-drop, .ubermenu.ubermenu-main.ubermenu-horizontal:not(.ubermenu-transition-shift) .ubermenu-item-level-0 > .ubermenu-submenu-drop { margin-top:0; }
.ubermenu-main .ubermenu-item-level-0 > .ubermenu-target { font-size:17px; text-transform:none; color:#ffffff; }
.ubermenu-main .ubermenu-item-level-0.ubermenu-current-menu-item > .ubermenu-target, .ubermenu-main .ubermenu-item-level-0.ubermenu-current-menu-parent > .ubermenu-target, .ubermenu-main .ubermenu-item-level-0.ubermenu-current-menu-ancestor > .ubermenu-target { color:#ffffff; background-color:#878787; background:-webkit-gradient(linear,left top,left bottom,from(#878787),to(#828282)); background:-webkit-linear-gradient(top,#878787,#828282); background:-moz-linear-gradient(top,#878787,#828282); background:-ms-linear-gradient(top,#878787,#828282); background:-o-linear-gradient(top,#878787,#828282); background:linear-gradient(top,#878787,#828282); }
.ubermenu.ubermenu-main .ubermenu-item-level-0:hover > .ubermenu-target, .ubermenu-main .ubermenu-item-level-0.ubermenu-active > .ubermenu-target { background-color:#878787; background:-webkit-gradient(linear,left top,left bottom,from(#878787),to(#828282)); background:-webkit-linear-gradient(top,#878787,#828282); background:-moz-linear-gradient(top,#878787,#828282); background:-ms-linear-gradient(top,#878787,#828282); background:-o-linear-gradient(top,#878787,#828282); background:linear-gradient(top,#878787,#828282); }
.ubermenu-main .ubermenu-submenu.ubermenu-submenu-drop { background-color:#ffffff; }
.ubermenu-main .ubermenu-item-normal > .ubermenu-target { color:#0a0a0a; font-size:14px; }
.ubermenu.ubermenu-main .ubermenu-item-normal > .ubermenu-target:hover, .ubermenu.ubermenu-main .ubermenu-item-normal.ubermenu-active > .ubermenu-target { color:#ffffff; background-color:#5a5a5a; }
.ubermenu-main .ubermenu-item-normal.ubermenu-current-menu-item > .ubermenu-target { color:#424242; }
/* trent */
.ubermenu-trent { background:#d6d6d6; }
.ubermenu.ubermenu-trent .ubermenu-item-level-0 > .ubermenu-target { background:#b2b2b2; }


/* Status: Loaded from Transient */

</style><meta name="generator" content="Powered by WPBakery Page Builder - drag and drop page builder for WordPress."/>
<link rel="icon" href="https://www.papalencyclicals.net/wp-content/uploads/2017/12/cropped-favicon-32x32.png" sizes="32x32" />
<link rel="icon" href="https://www.papalencyclicals.net/wp-content/uploads/2017/12/cropped-favicon-192x192.png" sizes="192x192" />
<link rel="apple-touch-icon" href="https://www.papalencyclicals.net/wp-content/uploads/2017/12/cropped-favicon-180x180.png" />
<meta name="msapplication-TileImage" content="https://www.papalencyclicals.net/wp-content/uploads/2017/12/cropped-favicon-270x270.png" />
<style id="wp-custom-css">
.postid-2748 .entry-meta {
	display:none
}

.gform_wrapper .gform_footer input.button, .gform_wrapper .gform_footer input[type="submit"], .gform_wrapper .gform_page_footer input.button, .gform_wrapper .gform_page_footer input[type="submit"]{
	border: none;
padding: 10px 20px;
color: #ffffff;
background: #000;
font-size: 16px;
width: auto;
margin: 0 16px 0 0;
}
.gform_wrapper input:not([type="radio"]):not([type="checkbox"]):not([type="submit"]):not([type="button"]):not([type="image"]):not([type="file"]){
	background-image:none !important;
	border: 1px solid #cccccc !important;
}

.pum-theme-4035, .pum-theme-default-theme {
	background-color: rgba(0, 0, 0, 0.76)!important;
}

#input_1_2 {
	width:100%;
}

.gform_wrapper .gform_footer {
	text-align:center;
}

.pum-theme-4035 .pum-content + .pum-close, .pum-theme-default-theme .pum-content + .pum-close {position:absolute!important;
	background-color:#999999!important;
	right: 0px!important;
	top: 0px!important;
	font-size: 24px!important;
	line-height: 0.8em!important;
}

.pum-theme-4035 .pum-content+.pum-close:hover {
position:absolute!important;
	right: 0px!important;
	top: 0px!important;
	font-size: 24px!important;
	line-height: 0.8em!important;
}

.gform_wrapper ul.gform_fields li.gfield {
	padding-right:0px;
}
.pum-theme-4035 .pum-container, .pum-theme-default-theme .pum-container {
	padding: 35px;
}
.vc_custom_1564529017507 .wpb_content_element {
	margin-bottom: 0px !important;
}
</style>
<noscript><style> .wpb_animate_when_almost_visible { opacity: 1; }</style></noscript><noscript><style id="rocket-lazyload-nojs-css">.rll-youtube-player, [data-lazy-src]{display:none !important;}</style></noscript>
<meta name="generator" content="WP Rocket 3.23.2.2" data-wpr-features="wpr_delay_js wpr_defer_js wpr_minify_js wpr_lazyload_images wpr_lazyload_iframes wpr_preconnect_external_domains wpr_oci wpr_image_dimensions wpr_cache_webp wpr_minify_css wpr_cdn wpr_desktop" /></head>

<body data-rsssl=1 class="wp-singular post-template-default single single-post postid-806 single-format-standard wp-theme-papalencyclicals singular wpb-js-composer js-comp-ver-6.13.0 vc_responsive">
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TP5RM8M"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->

<div  class="masthead">
    <div  class="container">
        <div  class="row" style="margin-bottom: 0;">
            <div class="col s12 hide-on-large-only">
                       		<a href="https://www.papalencyclicals.net" class="brand-logo"><img width="506" height="209" class="site_logo aligncenter" style="margin-bottom: 0;" src="https://www.papalencyclicals.net/wp-content/uploads/2017/04/site_logo.png.webp"  alt="Papal Encyclicals Online"/></a>

            </div><!--col-->
            <div class="col s6 m6 l3 stpeter">

				<form name="AutoListBox">\r
            <select name="ListBoxURL" size="1" language="javascript" onchange="gotoLink(this.form);">\r
            <option selected="">Select Pope</option>\r
            <option value="https://www.papalencyclicals.net/document-directory">List all \r
            available</option>\r
            <option value="https://www.papalencyclicals.net/leo14">\r
       Leo XIV - 2025 to present</option>            \r
            <option value="https://www.papalencyclicals.net/franc">\r
	    Francis - 2013 - 2025</option>\r
            <option value="https://www.papalencyclicals.net/ben16">\r
	    Benedict XVI - 2005 - 2013</option>\r
            <option value="https://www.papalencyclicals.net/jp02">\r
	    John Paul - II 1978 - 2005</option>\r
            <option value="https://www.papalencyclicals.net/paul06">\r
            Paul VI 1963 - 1978</option>\r
            <option value="https://www.papalencyclicals.net/john23">\r
	    John XXIII - 1958-1963</option>\r
            <option value="https://www.papalencyclicals.net/category/pius12">\r
            Pius XII 1939 - 1958</option>\r
            <option value="https://www.papalencyclicals.net/category/pius11">\r
            Pius XI 1922 - 1939</option>\r
            <option value="https://www.papalencyclicals.net/category/ben15">\r
            Benedict XV - 1914-1922</option>\r
            <option value="https://www.papalencyclicals.net/category/pius10">\r
            Pius X - 1903-1914</option>\r
            <option value="https://www.papalencyclicals.net/category/leo13">\r
	    Leo XIII - 1878-1903</option>\r
            <option value="https://www.papalencyclicals.net/category/pius09">\r
            Pius IX - 1846-1878</option>\r
            <option value="https://www.papalencyclicals.net/category/greg16">\r
            Gregory XVI - 1831-1846</option>\r
            <option value="https://www.papalencyclicals.net/category/pius08">\r
            Pius VIII - 1829-1830</option>\r
            <option value="https://www.papalencyclicals.net/category/leo12">\r
	    Leo XII - 1823-1829</option>\r
            <option value="https://www.papalencyclicals.net/category/pius07">\r
            Pius VII - 1800-1823</option>\r
            <option value="https://www.papalencyclicals.net/category/pius06">\r
            Pius VI - 1775-1799</option>\r
            <option value="https://www.papalencyclicals.net/category/clem14">\r
            Clement XIV - 1769-1774</option>\r
            <option value="https://www.papalencyclicals.net/category/clem13">\r
            Clement XIII - 1758-1769</option>\r
            <option value="https://www.papalencyclicals.net/category/ben14">\r
            Benedict XIV - 1740-1758</option>\r
            <option value="https://www.papalencyclicals.net/category/clem12">\r
            Clement XII - 1730-1740</option>\r
            <option value="https://www.papalencyclicals.net/category/clem11">\r
            Clement XI - 1700-1721</option>\r
            <option value="https://www.papalencyclicals.net/category/innoc11">\r
            Innocent XI - 1676-1689</option>\r
            <option value="https://www.papalencyclicals.net/category/alex07">\r
            Alexander VII - 1655-1667</option>\r
            <option value="https://www.papalencyclicals.net/category/clem08">\r
            Clement VIII - 1592-1605</option>\r
            <option value="https://www.papalencyclicals.net/category/sixtus05">\r
            Sixtus V - 1585-1590</option>\r
            <option value="https://www.papalencyclicals.net/category/greg13">\r
            Gregory XIII - 1572-1585</option>\r
            <option value="https://www.papalencyclicals.net/category/pius05">\r
            Pius V - 1566-1572</option>\r
            <option value="https://www.papalencyclicals.net/category/paul03">\r
            Paul III - 1534-1549</option>\r
            <option value="https://www.papalencyclicals.net/category/leo10">\r
	    Leo X - 1513-1521</option>\r
            <option value="https://www.papalencyclicals.net/category/alex06">\r
            Alexander VI - 1492-1503</option>\r
            <option value="https://www.papalencyclicals.net/sixtus04">\r
            Sixtus IV - 1471-1484</option>\r
            <option value="https://www.papalencyclicals.net/nichol05">\r
            Nicholas V - 1447-1455</option>\r
            <option value="https://www.papalencyclicals.net/category/eugene04">\r
            Eugene IV - 1431-1447</option>\r
            <option value="https://www.papalencyclicals.net/category/ben12">\r
            Benedict XII - 1334-1342</option>\r
            <option value="https://www.papalencyclicals.net/category/john22">\r
            John XXII - 1316-1334</option>\r
            <option value="https://www.papalencyclicals.net/category/clem05">\r
            Clement V - 1305-1314</option>\r
            <option value="https://www.papalencyclicals.net/category/bon08">\r
            Boniface VIII - 1294-1303</option>\r
            <option value="https://www.papalencyclicals.net/nichol04">\r
            Nicholas IV - 1288-1292</option>\r
            <option value="https://www.papalencyclicals.net/category/greg10">\r
            Gregory X - 1271-1276</option>\r
            <option value="https://www.papalencyclicals.net/category/innoc04">\r
            Innocent IV - 1243-1254</option>\r
            <option value="https://www.papalencyclicals.net/category/nichol03">\r
            Nicholas III - 1277-1280</option>\r
            <option value="https://www.papalencyclicals.net/category/alex04">\r
            Alexander IV - 1254-1261</option>\r
            <option value="https://www.papalencyclicals.net/category/greg09">\r
            Gregory IX - 1227-1241</option>\r
            <option value="https://www.papalencyclicals.net/category/hon03">\r
            Honorius III - 1216-1227</option>\r
            </select>\r
            <script type="text/rocketlazyloadscript" language="JavaScript">\r
		  <!--\r
function gotoLink(form) {\r
   var OptionIndex=form.ListBoxURL.selectedIndex;\r
   parent.location = form.ListBoxURL.options[OptionIndex].value;}\r
//-->\r
		    <\/script>\r
          </form>
            </div><!--col-->
            <div class="col l6 hide-on-med-and-down">
                       		<a href="https://www.papalencyclicals.net" class="brand-logo"><img width="506" height="209" class="site_logo aligncenter" src="https://www.papalencyclicals.net/wp-content/uploads/2017/04/site_logo.png.webp"  alt="Papal Encyclicals Online"/></a>

            </div><!--col-->
            <div class="col s6 m6 l3 vatican">

								<form action="https://search.freefind.com/find.html" method="GET" accept-charset="utf-8" target="_self"><input type="HIDDEN" name="id" value="2823052">
					<input type="HIDDEN" name="pid" value="r">
					<input type="HIDDEN" name="mode" value="ALL">
					<input type="HIDDEN" name="n" value="0">
					<input type="HIDDEN" name="_charset_" value="">
					<input type="HIDDEN" name="bcd" value="÷">
					<input type="TEXT" name="query" placeholder="Search" >
				<input class="submit_search" type="SUBMIT" value="GO"><!--<input type="SUBMIT" name="sitemap" value="Site Map">-->
				</form>
				<div class="searchlinks">
					<p style="float: left; margin: 0; text-align: left; width: 50%;"><a class="search-page-links" target="FreeFindSearchTips" onclick="somewin=window.open('http://www.freefind.com/searchtipspop.html', 'FreeFindSearchTips','resizable=yes,scrollbars=yes,width=508,height=508')" href="http://www.freefind.com/searchtipspop.html">
						Search Tips</a></p> 
					<p style="float:left; margin: 0; text-align: right; width: 50%;"><a href="http://search.freefind.com/find.html?id=2823052&pid=r&mode=ALL&n=0&_charset_=UTF-8&bcd=%C3%B7&query=&sitemap=Site+Map">Sitemap</a></p>
				</div><!--searchlinks-->            
            </div><!--col-->
        </div><!--row-->
    </div><!--container-->
</div><!--primarycolor-->
<div  class="clearfix"></div>
<div  class="primarycolor lighten-2 navcontainer">
    <div  class="container">
        <div  class="row" style="margin-bottom: 0;">
            <div class="col s12">
            	
<!-- UberMenu [Configuration:main] [Theme Loc:primary] [Integration:auto] -->
<a class="ubermenu-responsive-toggle ubermenu-responsive-toggle-main ubermenu-skin-black-white-2 ubermenu-loc-primary ubermenu-responsive-toggle-content-align-left ubermenu-responsive-toggle-align-full " data-ubermenu-target="ubermenu-main-47-primary"><i class="fa fa-bars"></i>Menu</a><nav id="ubermenu-main-47-primary" class="ubermenu ubermenu-nojs ubermenu-main ubermenu-menu-47 ubermenu-loc-primary ubermenu-responsive ubermenu-responsive-default ubermenu-responsive-collapse ubermenu-horizontal ubermenu-transition-shift ubermenu-trigger-hover_intent ubermenu-skin-black-white-2 ubermenu-has-border ubermenu-bar-align-full ubermenu-items-align-center ubermenu-bound ubermenu-disable-submenu-scroll ubermenu-sub-indicators ubermenu-retractors-responsive"><ul id="ubermenu-nav-main-47-primary" class="ubermenu-nav"><li id="menu-item-1150" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-home ubermenu-item-1150 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Home</span></a></li><li id="menu-item-1151" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1151 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/about" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">About this site</span></a></li><li id="menu-item-1152" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-has-children ubermenu-item-1152 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto ubermenu-has-submenu-drop ubermenu-has-submenu-mega" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Church Councils</span></a><ul class="ubermenu-submenu ubermenu-submenu-id-1152 ubermenu-submenu-type-auto ubermenu-submenu-type-mega ubermenu-submenu-drop ubermenu-submenu-align-full_width" ><li class=" ubermenu-autocolumn menu-item-1152-col-0 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-0"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-0 ubermenu-submenu-type-stack" ><li id="menu-item-2081" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2081 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum01.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Nicaea – 325 AD</span></a></li><li id="menu-item-2082" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2082 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum02.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Constantinople – 381</span></a></li><li id="menu-item-2084" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2084 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum03.htm"><span class="ubermenu-target-title ubermenu-target-text">The Council Of Ephesus – 431 A.D.</span></a></li><li id="menu-item-2083" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2083 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum04.htm"><span class="ubermenu-target-title ubermenu-target-text">The Council of Chalcedon – 451 A.D.</span></a></li><li id="menu-item-2085" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2085 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum05.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Constantinople – 553 A.D.</span></a></li><li id="menu-item-2086" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2086 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum06.htm"><span class="ubermenu-target-title ubermenu-target-text">Third Council of Constantinople : 680-681 A. D.</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-1 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-1"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-1 ubermenu-submenu-type-stack" ><li id="menu-item-2087" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2087 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum07.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Nicaea – 787 A.D.</span></a></li><li id="menu-item-2089" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2089 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum08.htm"><span class="ubermenu-target-title ubermenu-target-text">Fourth Council of Constantinople : 869-870</span></a></li><li id="menu-item-2088" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2088 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum09.htm"><span class="ubermenu-target-title ubermenu-target-text">First Lateran Council 1123 A.D.</span></a></li><li id="menu-item-2092" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2092 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum10.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Lateran Council – 1139 A.D.</span></a></li><li id="menu-item-2093" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2093 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum11.htm"><span class="ubermenu-target-title ubermenu-target-text">Third Lateran Council – 1179 A.D.</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-2 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-2"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-2 ubermenu-submenu-type-stack" ><li id="menu-item-2090" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2090 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum12-2.htm"><span class="ubermenu-target-title ubermenu-target-text">Fourth Lateran Council : 1215</span></a></li><li id="menu-item-2091" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2091 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum13.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Lyons – 1245 A.D.</span></a></li><li id="menu-item-2101" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2101 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum14.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Lyons – 1274</span></a></li><li id="menu-item-2095" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2095 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum15.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Vienne 1311-1312 A.D.</span></a></li><li id="menu-item-2094" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2094 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum16.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Constance 1414-18</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-3 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-3"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-3 ubermenu-submenu-type-stack" ><li id="menu-item-2098" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2098 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum17.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Basel-Ferrara-Florence, 1431-45 A.D.</span></a></li><li id="menu-item-2099" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2099 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum18.htm"><span class="ubermenu-target-title ubermenu-target-text">Fifth Lateran Council 1512-17 A.D.</span></a></li><li id="menu-item-2100" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2100 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/trent.htm"><span class="ubermenu-target-title ubermenu-target-text">General Council of Trent, 1545-63 A.D.</span></a></li><li id="menu-item-2398" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2398 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum20.htm"><span class="ubermenu-target-title ubermenu-target-text">The First General Council of the Vatican, 1869-70 A.D.</span></a></li><li id="menu-item-2400" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2400 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/the-second-vatican-ecumenical-council"><span class="ubermenu-target-title ubermenu-target-text">Vatican II – 1962-1965 A.D.</span></a></li></ul></li><li class="ubermenu-retractor ubermenu-retractor-mobile"><i class="fa fa-times"></i> Close</li></ul></li><li id="menu-item-1153" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1153 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/document-directory" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Document Directory</span></a></li><li id="menu-item-1214" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-has-children ubermenu-item-1214 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto ubermenu-has-submenu-drop ubermenu-has-submenu-mega" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/popelist" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Pope Directory</span></a><ul class="ubermenu-submenu ubermenu-submenu-id-1214 ubermenu-submenu-type-mega ubermenu-submenu-drop ubermenu-submenu-align-full_width" ><li class=" ubermenu-autocolumn menu-item-1214-col-0 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-0"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-0 ubermenu-submenu-type-stack" ><li id="menu-item-4804" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-4804 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/leo14"><span class="ubermenu-target-title ubermenu-target-text">Leo XIV</span></a></li><li id="menu-item-1840" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1840 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/franc"><span class="ubermenu-target-title ubermenu-target-text">Francis</span></a></li><li id="menu-item-2346" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2346 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/ben16"><span class="ubermenu-target-title ubermenu-target-text">Benedict XVI</span></a></li><li id="menu-item-2345" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2345 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/jp02"><span class="ubermenu-target-title ubermenu-target-text">John Paul II</span></a></li><li id="menu-item-2661" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2661 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/paul06"><span class="ubermenu-target-title ubermenu-target-text">Pope Paul VI</span></a></li><li id="menu-item-2347" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2347 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/john23"><span class="ubermenu-target-title ubermenu-target-text">John XXIII</span></a></li><li id="menu-item-1206" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1206 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius12"><span class="ubermenu-target-title ubermenu-target-text">Pius XII</span></a></li><li id="menu-item-1205" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1205 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius11"><span class="ubermenu-target-title ubermenu-target-text">Pius XI</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-1 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-1"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-1 ubermenu-submenu-type-stack" ><li id="menu-item-1170" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1170 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben15"><span class="ubermenu-target-title ubermenu-target-text">Benedict XV</span></a></li><li id="menu-item-1204" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1204 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius10"><span class="ubermenu-target-title ubermenu-target-text">Pius X</span></a></li><li id="menu-item-1193" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1193 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo13"><span class="ubermenu-target-title ubermenu-target-text">Leo XIII</span></a></li><li id="menu-item-1203" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1203 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius09"><span class="ubermenu-target-title ubermenu-target-text">Pius IX</span></a></li><li id="menu-item-1184" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-current-post-ancestor ubermenu-current-menu-parent ubermenu-current-post-parent ubermenu-item-1184 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg16"><span class="ubermenu-target-title ubermenu-target-text">Gregory XVI</span></a></li><li id="menu-item-1202" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1202 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius08"><span class="ubermenu-target-title ubermenu-target-text">Pius VIII</span></a></li><li id="menu-item-1192" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1192 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo12"><span class="ubermenu-target-title ubermenu-target-text">Leo XII</span></a></li><li id="menu-item-1201" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1201 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius07"><span class="ubermenu-target-title ubermenu-target-text">Pius VII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-2 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-2"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-2 ubermenu-submenu-type-stack" ><li id="menu-item-1200" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1200 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius06"><span class="ubermenu-target-title ubermenu-target-text">Pius VI</span></a></li><li id="menu-item-1178" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1178 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem14"><span class="ubermenu-target-title ubermenu-target-text">Clement XIV</span></a></li><li id="menu-item-1177" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1177 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem13"><span class="ubermenu-target-title ubermenu-target-text">Clement XIII</span></a></li><li id="menu-item-1169" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1169 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben14"><span class="ubermenu-target-title ubermenu-target-text">Benedict XIV</span></a></li><li id="menu-item-1176" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1176 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem12"><span class="ubermenu-target-title ubermenu-target-text">Clement XII</span></a></li><li id="menu-item-1175" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1175 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem11"><span class="ubermenu-target-title ubermenu-target-text">Clement XI</span></a></li><li id="menu-item-1187" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1187 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/innoc11"><span class="ubermenu-target-title ubermenu-target-text">Innocent XI</span></a></li><li id="menu-item-1167" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1167 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex07"><span class="ubermenu-target-title ubermenu-target-text">Alexander VII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-3 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-3"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-3 ubermenu-submenu-type-stack" ><li id="menu-item-1174" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1174 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem08"><span class="ubermenu-target-title ubermenu-target-text">Clement VIII</span></a></li><li id="menu-item-1208" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1208 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/sixtus05"><span class="ubermenu-target-title ubermenu-target-text">Sixtus V</span></a></li><li id="menu-item-2746" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2746 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg13"><span class="ubermenu-target-title ubermenu-target-text">Gregory XIII</span></a></li><li id="menu-item-1199" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1199 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius05"><span class="ubermenu-target-title ubermenu-target-text">Pius V</span></a></li><li id="menu-item-1197" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1197 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/paul03"><span class="ubermenu-target-title ubermenu-target-text">Paul III</span></a></li><li id="menu-item-1191" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1191 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo10"><span class="ubermenu-target-title ubermenu-target-text">Leo X</span></a></li><li id="menu-item-1166" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1166 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex06"><span class="ubermenu-target-title ubermenu-target-text">Alexander VI</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-4 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-4"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-4 ubermenu-submenu-type-stack" ><li id="menu-item-2436" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2436 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/sixtus04"><span class="ubermenu-target-title ubermenu-target-text">Sixtus IV</span></a></li><li id="menu-item-2433" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2433 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol05"><span class="ubermenu-target-title ubermenu-target-text">Nicholas V</span></a></li><li id="menu-item-1179" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1179 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/eugene04"><span class="ubermenu-target-title ubermenu-target-text">Eugene IV</span></a></li><li id="menu-item-1168" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1168 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben12"><span class="ubermenu-target-title ubermenu-target-text">Benedict XII</span></a></li><li id="menu-item-1188" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1188 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/john22"><span class="ubermenu-target-title ubermenu-target-text">John XXII</span></a></li><li id="menu-item-1173" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1173 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem05"><span class="ubermenu-target-title ubermenu-target-text">Clement V</span></a></li><li id="menu-item-1172" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1172 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/bon08"><span class="ubermenu-target-title ubermenu-target-text">Boniface VIII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-5 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-5"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-5 ubermenu-submenu-type-stack" ><li id="menu-item-2439" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2439 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol04"><span class="ubermenu-target-title ubermenu-target-text">Nicholas IV</span></a></li><li id="menu-item-1182" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1182 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg10"><span class="ubermenu-target-title ubermenu-target-text">Gregory X</span></a></li><li id="menu-item-1186" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1186 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/innoc04"><span class="ubermenu-target-title ubermenu-target-text">Innocent IV</span></a></li><li id="menu-item-1194" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1194 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol03"><span class="ubermenu-target-title ubermenu-target-text">Nicholas III</span></a></li><li id="menu-item-1165" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1165 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex04"><span class="ubermenu-target-title ubermenu-target-text">Alexander IV</span></a></li><li id="menu-item-1181" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1181 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg09"><span class="ubermenu-target-title ubermenu-target-text">Gregory IX</span></a></li><li id="menu-item-1185" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1185 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/hon03"><span class="ubermenu-target-title ubermenu-target-text">Honorious III</span></a></li></ul></li><li class="ubermenu-retractor ubermenu-retractor-mobile"><i class="fa fa-times"></i> Close</li></ul></li><li id="menu-item-2403" class="ubermenu-item ubermenu-item-type-custom ubermenu-item-object-custom ubermenu-item-2403 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="mailto:webmaster@papalencyclicals.net" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Contact Us</span></a></li></ul></nav>
<!-- End UberMenu -->
            </div><!--col-->
        </div><!--row-->
    </div><!--container-->
</div><!--secondarycolor-->

<div  class="clearfix"></div>




<div  class="content_wrapper">
	<div  class="container content_container">
		<div  class="row" style="overflow: visible;">
    
    
    
    	<div class="col s12 m12 l12">\r
		<div id="primary">\r
			<div id="content" role="main">\r
\r
				\r
					<nav id="nav-single" style="display: none;">\r
						<h3 class="assistive-text">Post navigation</h3>\r
						<span class="nav-previous"><a href="https://www.papalencyclicals.net/greg16/g16quogr.htm" rel="prev"><span class="meta-nav">&larr;</span> Previous</a></span>\r
						<span class="nav-next"><a href="https://www.papalencyclicals.net/greg16/g16commi.htm" rel="next">Next <span class="meta-nav">&rarr;</span></a></span>\r
					</nav><!-- #nav-single -->\r
\r
					
<article id="post-806" class="post-806 post type-post status-publish format-standard hentry category-greg16">
	<header class="post-entry-header" style="text-align: center;">
		<h1 class="post-title">Singulari Nos</h1>
		<h3>On the Errors of Lammenais</h3>

				<div class="entry-meta">
				Pope Gregory XVI - 1834            
		</div><!-- .entry-meta -->
			</header><!-- .post-entry-header -->

	<div class="entry-content">
	
		<h2>ON THE ERRORS OF LAMMENAIS</h2>
<p>To All the Patriarchs, Primates, Archbishops, and Bishops.</p>
<p>Venerable Brothers, Greetings and Apostolic Blessing.</p>
<p>The illustrious examples of faith, obedience, and devotion conveyed by the enthusiastic reception given everywhere to Our encyclical letter of August 15, 1832, gave Us great joy. We declared in it the only sound doctrine to be followed concerning the main points in the fulfillment of the duties of Our office for the whole Catholic flock. The statements made by many who had approved those counsels and opinions which so grieved Us have increased Our joy, for they have acted as prompt defenders and supporters of Our decrees. We recognized that that evil which is still inflamed against both sacred and civil matters is not yet removed. Widely disseminated but very shameless pamphlets and certain gloomy machinations openly denoted those things which We condemned in a letter sent to Our venerable brother, the bishop of Rennes, in the month of October. Moreover, his response to those things which cause Us so much concern and anxiety has been gratefully received. His statement sent to Us on December 11 of last year distinctly confirmed that he would follow solely and absolutely the teaching transmitted in Our encyclical letter and that he would not write or approve anything which differs from it. In that matter We opened Our heart in paternal love to the son who was moved by Our warnings. We should also have trusted that he would produce more brilliant writings in time to confirm his compliance in word and deed with Our decision.</p>
<p>2. It hardly seemed believable that he whom We welcomed with such good will and affection would so quickly forget Our kindness and desert Our resolution. We can hardly believe that the good hope which occupied Us with the fruit of Our teaching has died. However, We have learned of the pamphlet written in French under the title Paroles d&#8217;un croyant, for it has been printed by this man and disseminated everywhere. It was written under a pseudonym, but matters of public record make clear the author&#8217;s identity. Though small in size, it is enormous in wickedness.</p>
<p>3. We were very much amazed, venerable brothers, when at first We understood the blindness of this wretched author, for in him knowledge does not come from God, but from the elements of the world; this &#8220;knowledge&#8221; bursts forth. Against the oath solemnly given in his declaration, he cloaked Catholic teaching in enticing verbal artifice, in order ultimately to oppose it and overthrow it. We expressed this in Our letter mentioned above concerning both the dutiful submission toward authorities and the prevention of the fatal contamination of the people by indifferentism. It also concerned measures to use against the spreading license of ideas and speeches. Finally, it concerned that freedom of conscience which should be thoroughly condemned and the repulsive conspiracy of societies enkindling destruction of sacred and state affairs, even from the followers of false religions, as We have made clear by the authority handed down to Us.</p>
<p>4. The mind shrinks from reading through those things in which the author tries to break the bond of loyalty and submission toward leaders. Once the torch of treason is ignited everywhere, it ruins public order, fosters contempt of government, and stimulates lawlessness. It overthrows every element of sacred and civil power. From this, the writer transposes the power of princes, through a new and wicked idea, to the power of Satan and an omen of subterfuge, as if it were dangerous to divine law, even a work of sin. He brands the same marks of wickedness on the priests and rulers because of the conspiracy of crimes and labors in which he dreams they are joined against the rights of the people. Not content with such temerity, he thrusts forth every kind of opinion, speech, and freedom of conscience. He prays that everything will be favorable and happy for the soldiers who will fight to free liberty from tyranny, and he encourages groups and associations in the furious combat which engulfs everything. He stands so firm in such heinous thoughts that We feel him trample right from the beginning Our advice and orders.</p>
<p>5. It is annoying to recount here everything which throws all human and divine affairs into confusion with the wicked fruit of impiety and daring. But these things especially arouse Our indignation and should clearly not be tolerated by religion. Especially dangerous is the fact that holy Scriptures that have been tainted with the errors of this author are disseminated to the unwary. Acting as if he were sent and inspired by God, he speaks in the name of the Trinity and then uses Scripture as a pretext for releasing the people from the law of obedience. He twists the words of holy Scripture in a bold and cunning manner in order to firmly establish his depraved ravings. He does this in order that, as St. Bernard used to say, &#8220;He might spread clouds for light or give poison for honey, or rather in the honey, creating a new Gospel for the people and laying a different foundation from the one which is already laid.&#8221;</p>
<p>6. He who placed Us as scouts in Israel for bids Us to hide in silence the great harm brought to sound doctrine. So We must warn about the error those whom Jesus, the author and perfector of the faith, entrusted to Our care. Therefore, We consulted many of Our venerable brothers, the cardinals of the Holy Roman Church. We have studied the book entitled Paroles d&#8217;un croyant. By Our apostolic power, We condemn the book: furthermore, We decree that it be perpetually condemned. It corrupts the people by a wicked abuse of the word of God, to dissolve the bonds of all public order and to weaken all authority. It arouses, fosters, and strengthens seditions, riots, and rebellions in the empires. We condemn the book because it contains false, calumnious, and rash propositions which lead to anarchy; which are contrary to the word of God; which are impious, scandalous, and erroneous; and which the Church already condemned, especially in regard to the Waldensians, Wycliffites, Hussites, and other heretics of this kind.</p>
<p>7. Venerable brothers, it will now be your duty to strongly support Our orders which We urgently demand as necessary for the safety and welfare of both sacred and civil affairs. Let us see that no writing of this kind comes out of hiding into the light, since it would be that much more harmful if it were to set sail through the passion of insane reform and creep far and wide like a crab among the people. It should be your duty to encourage sound doctrine through this whole affair and to make known the craftiness of the innovators. Watch more keenly over the care of the Christian flock, so that zeal for religion, piety of actions, and public peace might happily flourish and increase. We wait for this, trusting in your faith and commitment to the common good so that, with the help of God who is the Father of lights, We might give thanks (with St. Cyprian) that the error has been understood and weakened and then laid low, because it was recognized and discovered.</p>
<p>8. As for the rest, We greatly deplore the fact that, where the ravings of human reason extend, there is somebody who studies new things and strives to know more than is necessary, against the advice of the apostle. There you will find someone who is overconfident in seeking the truth outside the Catholic Church, in which it can be found without even a light tarnish of error. Therefore, the Church is called, and is indeed, a pillar and foundation of truth. You correctly understand, venerable brothers, that We speak here also of that erroneous philosophical system which was recently brought in and is clearly to be condemned. This system, which comes from the contemptible and unrestrained desire for innovation, does not seek truth where it stands in the received and holy apostolic inheritance. Rather, other empty doctrines, futile and uncertain doctrines not approved by the Church, are adopted. Only the most conceited men wrongly think that these teachings can sustain and support that truth.</p>
<p>9. While We write these things to understand and preserve the sound doctrine divinely delegated to Us, We sign over the harsh wound inflicted to Our heart by the error of Our son. In the great sadness We suffer, there is no hope of consolation, unless We can recall him to the way of righteousness. Therefore, at the same time, let Us raise Our eyes and hands to Him who is the leader of wisdom and the corrector of the wise. Let Us beseech Him with repeated prayer to give this man a docile heart and a great spirit to hear the voice of the most loving and most sorrowful Father. May he hasten the joy of the Church, the joy of your order, the joy of this Holy See, and the joy of Our unworthiness. Certainly We shall provide an auspicious and happy occasion to take hold of him and embrace him as a son returning to the bosom of his Father. We are and We shall be very optimistic from his example that others will come to their senses, others who might have been led into error by the same author. May there be an agreement of teaching, one course of thinking, one harmony of action and study, among all for the good of sacred and public matters. We need you and We expect you to beseech the Lord with Us in your pastoral concern for this great gift. We pray for divine assistance in this work and We lovingly impart Our apostolic blessing on you and on your flock as a sign of this.</p>
<p>Given in Rome, at St. Peter&#8217;s, on June 25, 1834, in the fourth year of Our pontificate.</p>
		
	</div><!-- .entry-content -->
			<footer class="entry-meta" style="display: none;">
		This entry was posted in <a href="https://www.papalencyclicals.net/category/greg16" rel="category tag">Pope Gregory XVI (February 2, 1831 - June 1, 1846)</a> by <a href="https://www.papalencyclicals.net/author/popegregoryxvi">Pope Gregory XVI</a>. Bookmark the <a href="https://www.papalencyclicals.net/greg16/g16singu.htm" title="Permalink to Singulari Nos" rel="bookmark">permalink</a>.

			</footer><!-- .entry-meta -->
</article><!-- #post-806 -->
\r
					\r
				\r
			</div><!-- #content -->\r
		</div><!-- #primary -->\r
	</div><!--col_8-->\r
<div class="clear"></div>
</div><!--row-->
</div><!--container-->
</div><!--content_wrapper-->

<footer  class="mainfooter">
	<div  class="container">
        <div  class="row" style="margin-bottom: 0;">

            <div class="col s12 m12 l12">
            	<img class="aligncenter" src=""  alt=""/>
            </div><!--col-->

            
        </div><!--row-->
    </div><!--container-->
</footer>
<div  class="sub_footer">
<div  class="container">
	<div  class="row" style="margin-bottom: 0;">
       	 <div class="col s12 m8 l8">
		   <p><strong>Want to be automatically notified of new documents? </strong></p>
			 <a href="https://www.facebook.com/Papal-Encyclicals-Online-251044674639/" target="_blank" rel="noopener"><img width="43" height="43" class="alignleft" src="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2043%2043'%3E%3C/svg%3E" alt="" data-lazy-src="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/images/facebook.png" /><noscript><img width="43" height="43" class="alignleft" src="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/images/facebook.png" alt="" /></noscript></a>
			 <p>If you would like to be automatically notified of site additions, changes, and when an entry for a Papal or Church document is added, become a fan of our Facebook page.</p>
         </div><!--col-->
         <div class="col s12 m4 l4">
			 <p style="text-align: right;"><strong>For more information about this site.</strong></p>

			<p style="text-align: right;">Last updated September 14, 2026<br />
			library, Kindle, Nook, EPUB<br />
			&copy; Copyright 2000-2026<br />
			Marketing Solutions by <a href="https://www.midstreammarketing.com/" target="_blank">Midstream Marketing</a></p>

         </div><!--col-->
	</div><!--row-->
	</div><!--container-->
</div><!--footer-->


     

<script type="speculationrules">
{"prefetch":[{"source":"document","where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":["/wp-*.php","/wp-admin/*","/wp-content/uploads/*","/wp-content/*","/wp-content/plugins/*","/wp-content/themes/papalencyclicals/*","/*\\\\?(.+)"]}},{"not":{"selector_matches":"a[rel~=\\"nofollow\\"]"}},{"not":{"selector_matches":".no-prefetch, .no-prefetch a"}}]},"eagerness":"conservative"}]}
<\/script>
	<noscript><div class="statcounter"><a title="web analytics" href="https://statcounter.com/"><img class="statcounter" src="https://c.statcounter.com/10519310/0/e96ba1c4/1/" alt="web analytics" /></a></div></noscript>
	<script type="text/rocketlazyloadscript" data-minify="1" id="hero-animations-lib-js" data-rocket-src="https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/css-hero-animator/assets/lib/css3-animate-it.js?ver=1787588790" data-rocket-defer defer><\/script>
<script id="hero-animator-applier-js-extra">
var ajax_object = {"ajax_url":"https://www.papalencyclicals.net/wp-admin/admin-ajax.php","chanimator_current_step":""};
//# sourceURL=hero-animator-applier-js-extra
<\/script>
<script type="text/rocketlazyloadscript" data-minify="1" id="hero-animator-applier-js" data-rocket-src="https://www.papalencyclicals.net/wp-content/cache/min/1/wp-content/plugins/css-hero-animator/assets/animator-applier.js?ver=1787588790" data-rocket-defer defer><\/script>
<script id="statcounter-js-js-before">
var sc_project=10519310;
var sc_security="e96ba1c4";
var sc_invisible=1;

//# sourceURL=statcounter-js-js-before
<\/script>
<script id="statcounter-js-js" async src="https://www.statcounter.com/counter/counter.js"><\/script>
<script type="text/rocketlazyloadscript">(function(d){var s=d.createElement("script");s.type="text/javascript";s.src="https://a.omappapi.com/app/js/api.min.js";s.async=true;s.id="omapi-script";d.getElementsByTagName("head")[0].appendChild(s);})(document);<\/script><script type="text/rocketlazyloadscript" id="google-maps-js" data-rocket-src="//maps.googleapis.com/maps/api/js" data-rocket-defer defer><\/script>
<script id="ubermenu-js-extra">
var ubermenu_data = {"remove_conflicts":"on","reposition_on_load":"off","intent_delay":"300","intent_interval":"100","intent_threshold":"7","scrollto_offset":"50","scrollto_duration":"1000","responsive_breakpoint":"959","accessible":"on","retractor_display_strategy":"responsive","touch_off_close":"on","collapse_after_scroll":"on","v":"3.2.7","configurations":["trent","main"],"ajax_url":"https://www.papalencyclicals.net/wp-admin/admin-ajax.php","plugin_url":"https://www.papalencyclicals.net/wp-content/plugins/ubermenu/"};
//# sourceURL=ubermenu-js-extra
<\/script>
<script type="text/rocketlazyloadscript" id="ubermenu-js" data-rocket-src="https://www.papalencyclicals.net/wp-content/plugins/ubermenu/assets/js/ubermenu.min.js?ver=3.2.7" data-rocket-defer defer><\/script>
		<script type="text/rocketlazyloadscript" data-rocket-type="text/javascript">var omapi_data = {"object_id":806,"object_key":"post","object_type":"post","term_ids":[15],"wp_json":"https:\\/\\/www.papalencyclicals.net\\/wp-json","wc_active":false,"edd_active":false,"nonce":"a18cfacb82"};<\/script>
		<script>window.lazyLoadOptions=[{elements_selector:"img[data-lazy-src],.rocket-lazyload,iframe[data-lazy-src]",data_src:"lazy-src",data_srcset:"lazy-srcset",data_sizes:"lazy-sizes",class_loading:"lazyloading",class_loaded:"lazyloaded",threshold:300,callback_loaded:function(element){if(element.tagName==="IFRAME"&&element.dataset.rocketLazyload=="fitvidscompatible"){if(element.classList.contains("lazyloaded")){if(typeof window.jQuery!="undefined"){if(jQuery.fn.fitVids){jQuery(element).parent().fitVids()}}}}}},{elements_selector:".rocket-lazyload",data_src:"lazy-src",data_srcset:"lazy-srcset",data_sizes:"lazy-sizes",class_loading:"lazyloading",class_loaded:"lazyloaded",threshold:300,}];window.addEventListener('LazyLoad::Initialized',function(e){var lazyLoadInstance=e.detail.instance;if(window.MutationObserver){var observer=new MutationObserver(function(mutations){var image_count=0;var iframe_count=0;var rocketlazy_count=0;mutations.forEach(function(mutation){for(var i=0;i<mutation.addedNodes.length;i++){if(typeof mutation.addedNodes[i].getElementsByTagName!=='function'){continue}
if(typeof mutation.addedNodes[i].getElementsByClassName!=='function'){continue}
images=mutation.addedNodes[i].getElementsByTagName('img');is_image=mutation.addedNodes[i].tagName=="IMG";iframes=mutation.addedNodes[i].getElementsByTagName('iframe');is_iframe=mutation.addedNodes[i].tagName=="IFRAME";rocket_lazy=mutation.addedNodes[i].getElementsByClassName('rocket-lazyload');image_count+=images.length;iframe_count+=iframes.length;rocketlazy_count+=rocket_lazy.length;if(is_image){image_count+=1}
if(is_iframe){iframe_count+=1}}});if(image_count>0||iframe_count>0||rocketlazy_count>0){lazyLoadInstance.update()}});var b=document.getElementsByTagName("body")[0];var config={childList:!0,subtree:!0};observer.observe(b,config)}},!1)<\/script><script data-no-minify="1" async src="https://www.papalencyclicals.net/wp-content/plugins/wp-rocket/assets/js/lazyload/17.8.3/lazyload.min.js"><\/script><script>function lazyLoadThumb(e,alt,l){var t='<img data-lazy-src="https://i.ytimg.com/vi_webp/ID/hqdefault.webp" alt="" width="480" height="360"><noscript><img src="https://i.ytimg.com/vi_webp/ID/hqdefault.webp" alt="" width="480" height="360"></noscript>',a='<button class="play" aria-label="Play Youtube video"></button>';if(l){t=t.replace('data-lazy-','');t=t.replace('loading="lazy"','');t=t.replace(/<noscript>.*?<\\/noscript>/g,'');}t=t.replace('alt=""','alt="'+alt+'"');return t.replace("ID",e)+a}function lazyLoadYoutubeIframe(){var e=document.createElement("iframe"),t="ID?autoplay=1";t+=0===this.parentNode.dataset.query.length?"":"&"+this.parentNode.dataset.query;e.setAttribute("src",t.replace("ID",this.parentNode.dataset.src)),e.setAttribute("frameborder","0"),e.setAttribute("allowfullscreen","1"),e.setAttribute("allow","accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"),this.parentNode.parentNode.replaceChild(e,this.parentNode)}document.addEventListener("DOMContentLoaded",function(){var exclusions=[];var e,t,p,u,l,a=document.getElementsByClassName("rll-youtube-player");for(t=0;t<a.length;t++)(e=document.createElement("div")),(u='https://i.ytimg.com/vi_webp/ID/hqdefault.webp'),(u=u.replace('ID',a[t].dataset.id)),(l=exclusions.some(exclusion=>u.includes(exclusion))),e.setAttribute("data-id",a[t].dataset.id),e.setAttribute("data-query",a[t].dataset.query),e.setAttribute("data-src",a[t].dataset.src),(e.innerHTML=lazyLoadThumb(a[t].dataset.id,a[t].dataset.alt,l)),a[t].appendChild(e),(p=e.querySelector(".play")),(p.onclick=lazyLoadYoutubeIframe)});<\/script><script type="text/rocketlazyloadscript" data-rocket-type="text/javascript" data-rocket-src="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/js/materialize.min.js" data-rocket-defer defer><\/script>
</body>
</html><!-- Rocket has webp -->
<!-- This website is like a Rocket, isn't it? Performance optimized by WP Rocket. Learn more: https://wp-rocket.me -->`;export{e as default};
//# sourceMappingURL=singulari-nos-4OuRF-qr.js.map