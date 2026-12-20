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
<title>Consecration to the Sacred Heart - Papal Encyclicals</title>
<link data-rocket-prefetch href="https://fonts.googleapis.com" rel="dns-prefetch">
<link data-rocket-prefetch href="https://www.statcounter.com" rel="dns-prefetch"><link rel="preload" data-rocket-preload as="image" href="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/images/header_background.png" fetchpriority="high">
<meta name="robots" content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"/>
<link rel="canonical" href="https://www.papalencyclicals.net/leo13/l13annum.htm" />
<meta property="og:locale" content="en_US" />
<meta property="og:type" content="article" />
<meta property="og:title" content="Consecration to the Sacred Heart - Papal Encyclicals" />
<meta property="og:description" content="To the Patriarchs, Primates, Archbishops, and Bishops of the Catholic World in Grace and Communion with the Apostolic See. Venerable Brethren, Health and Apostolic Benediction. 1. But a short time ago, as you well know, We, by letters apostolic, and &hellip; &lt;a href=&quot;https://www.papalencyclicals.net/leo13/l13annum.htm&quot;&gt;Continue reading &lt;span class=&quot;meta-nav&quot;&gt;&rarr;&lt;/span&gt;&lt;/a&gt;" />
<meta property="og:url" content="https://www.papalencyclicals.net/leo13/l13annum.htm" />
<meta property="article:publisher" content="https://www.facebook.com/Papal-Encyclicals-Online-251044674639/" />
<meta property="article:section" content="Pope Leo XIII (February 20, 1878 - July 20, 1903)" />
<meta property="og:updated_time" content="2024-01-31T18:57:35-05:00" />
<meta property="article:published_time" content="1899-05-25T01:27:07-05:00" />
<meta property="article:modified_time" content="2024-01-31T18:57:35-05:00" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Consecration to the Sacred Heart - Papal Encyclicals" />
<meta name="twitter:description" content="To the Patriarchs, Primates, Archbishops, and Bishops of the Catholic World in Grace and Communion with the Apostolic See. Venerable Brethren, Health and Apostolic Benediction. 1. But a short time ago, as you well know, We, by letters apostolic, and &hellip; &lt;a href=&quot;https://www.papalencyclicals.net/leo13/l13annum.htm&quot;&gt;Continue reading &lt;span class=&quot;meta-nav&quot;&gt;&rarr;&lt;/span&gt;&lt;/a&gt;" />
<meta name="twitter:label1" content="Written by" />
<meta name="twitter:data1" content="Pope Leo XIII" />
<meta name="twitter:label2" content="Time to read" />
<meta name="twitter:data2" content="12 minutes" />
<script type="application/ld+json" class="rank-math-schema-pro">{"@context":"https://schema.org","@graph":[{"@type":["Person","Organization"],"@id":"https://www.papalencyclicals.net/#person","name":"Papal Encyclicals","sameAs":["https://www.facebook.com/Papal-Encyclicals-Online-251044674639/"]},{"@type":"WebSite","@id":"https://www.papalencyclicals.net/#website","url":"https://www.papalencyclicals.net","publisher":{"@id":"https://www.papalencyclicals.net/#person"},"inLanguage":"en-US"},{"@type":"WebPage","@id":"https://www.papalencyclicals.net/leo13/l13annum.htm#webpage","url":"https://www.papalencyclicals.net/leo13/l13annum.htm","name":"Consecration to the Sacred Heart - Papal Encyclicals","datePublished":"1899-05-25T01:27:07-05:00","dateModified":"2024-01-31T18:57:35-05:00","isPartOf":{"@id":"https://www.papalencyclicals.net/#website"},"inLanguage":"en-US"},{"@type":"Person","@id":"https://www.papalencyclicals.net/author/popeleoxiii","name":"Pope Leo XIII","url":"https://www.papalencyclicals.net/author/popeleoxiii","image":{"@type":"ImageObject","@id":"https://secure.gravatar.com/avatar/25395ddef2395e5b0f23f1ea1d26ec73a571a74610191263ef1b3966024a64e2?s=96&amp;d=mm&amp;r=g","url":"https://secure.gravatar.com/avatar/25395ddef2395e5b0f23f1ea1d26ec73a571a74610191263ef1b3966024a64e2?s=96&amp;d=mm&amp;r=g","caption":"Pope Leo XIII","inLanguage":"en-US"}},{"@type":"BlogPosting","headline":"Consecration to the Sacred Heart - Papal Encyclicals","datePublished":"1899-05-25T01:27:07-05:00","dateModified":"2024-01-31T18:57:35-05:00","author":{"@id":"https://www.papalencyclicals.net/author/popeleoxiii","name":"Pope Leo XIII"},"publisher":{"@id":"https://www.papalencyclicals.net/#person"},"description":"To the Patriarchs, Primates, Archbishops, and Bishops of the Catholic World in Grace and Communion with the Apostolic See.","name":"Consecration to the Sacred Heart - Papal Encyclicals","@id":"https://www.papalencyclicals.net/leo13/l13annum.htm#richSnippet","isPartOf":{"@id":"https://www.papalencyclicals.net/leo13/l13annum.htm#webpage"},"inLanguage":"en-US","mainEntityOfPage":{"@id":"https://www.papalencyclicals.net/leo13/l13annum.htm#webpage"}}]}<\/script>
<!-- /Rank Math WordPress SEO plugin -->

<link rel='dns-prefetch' href='//www.statcounter.com' />
<link rel='dns-prefetch' href='//a.omappapi.com' />
<link rel='dns-prefetch' href='//maps.googleapis.com' />

<link rel="alternate" type="application/rss+xml" title="Papal Encyclicals &raquo; Feed" href="https://www.papalencyclicals.net/feed" />
<link rel="alternate" type="application/rss+xml" title="Papal Encyclicals &raquo; Comments Feed" href="https://www.papalencyclicals.net/comments/feed" />
<link rel="alternate" title="oEmbed (JSON)" type="application/json+oembed" href="https://www.papalencyclicals.net/wp-json/oembed/1.0/embed?url=https%3A%2F%2Fwww.papalencyclicals.net%2Fleo13%2Fl13annum.htm" />
<link rel="alternate" title="oEmbed (XML)" type="text/xml+oembed" href="https://www.papalencyclicals.net/wp-json/oembed/1.0/embed?url=https%3A%2F%2Fwww.papalencyclicals.net%2Fleo13%2Fl13annum.htm&#038;format=xml" />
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
<link rel="https://api.w.org/" href="https://www.papalencyclicals.net/wp-json/" /><link rel="alternate" title="JSON" type="application/json" href="https://www.papalencyclicals.net/wp-json/wp/v2/posts/520" /><link rel="EditURI" type="application/rsd+xml" title="RSD" href="https://www.papalencyclicals.net/xmlrpc.php?rsd" />
<link rel='shortlink' href='https://www.papalencyclicals.net/?p=520' />
		<script type="text/rocketlazyloadscript" data-rocket-type="text/javascript">
			var _statcounter = _statcounter || [];
			_statcounter.push({"tags": {"author": "popeleoXIII"}});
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
<style id="rocket-lazyrender-inline-css">[data-wpr-lazyrender] {content-visibility: auto;}</style><meta name="generator" content="WP Rocket 3.23.2.2" data-wpr-features="wpr_delay_js wpr_defer_js wpr_minify_js wpr_lazyload_images wpr_lazyload_iframes wpr_preconnect_external_domains wpr_automatic_lazy_rendering wpr_oci wpr_image_dimensions wpr_cache_webp wpr_minify_css wpr_cdn wpr_desktop" /></head>

<body data-rsssl=1 class="wp-singular post-template-default single single-post postid-520 single-format-standard wp-theme-papalencyclicals singular wpb-js-composer js-comp-ver-6.13.0 vc_responsive">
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
<a class="ubermenu-responsive-toggle ubermenu-responsive-toggle-main ubermenu-skin-black-white-2 ubermenu-loc-primary ubermenu-responsive-toggle-content-align-left ubermenu-responsive-toggle-align-full " data-ubermenu-target="ubermenu-main-47-primary"><i class="fa fa-bars"></i>Menu</a><nav id="ubermenu-main-47-primary" class="ubermenu ubermenu-nojs ubermenu-main ubermenu-menu-47 ubermenu-loc-primary ubermenu-responsive ubermenu-responsive-default ubermenu-responsive-collapse ubermenu-horizontal ubermenu-transition-shift ubermenu-trigger-hover_intent ubermenu-skin-black-white-2 ubermenu-has-border ubermenu-bar-align-full ubermenu-items-align-center ubermenu-bound ubermenu-disable-submenu-scroll ubermenu-sub-indicators ubermenu-retractors-responsive"><ul id="ubermenu-nav-main-47-primary" class="ubermenu-nav"><li id="menu-item-1150" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-home ubermenu-item-1150 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Home</span></a></li><li id="menu-item-1151" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1151 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/about" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">About this site</span></a></li><li id="menu-item-1152" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-has-children ubermenu-item-1152 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto ubermenu-has-submenu-drop ubermenu-has-submenu-mega" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Church Councils</span></a><ul class="ubermenu-submenu ubermenu-submenu-id-1152 ubermenu-submenu-type-auto ubermenu-submenu-type-mega ubermenu-submenu-drop ubermenu-submenu-align-full_width" ><li class=" ubermenu-autocolumn menu-item-1152-col-0 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-0"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-0 ubermenu-submenu-type-stack" ><li id="menu-item-2081" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2081 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum01.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Nicaea – 325 AD</span></a></li><li id="menu-item-2082" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2082 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum02.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Constantinople – 381</span></a></li><li id="menu-item-2084" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2084 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum03.htm"><span class="ubermenu-target-title ubermenu-target-text">The Council Of Ephesus – 431 A.D.</span></a></li><li id="menu-item-2083" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2083 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum04.htm"><span class="ubermenu-target-title ubermenu-target-text">The Council of Chalcedon – 451 A.D.</span></a></li><li id="menu-item-2085" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2085 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum05.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Constantinople – 553 A.D.</span></a></li><li id="menu-item-2086" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2086 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum06.htm"><span class="ubermenu-target-title ubermenu-target-text">Third Council of Constantinople : 680-681 A. D.</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-1 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-1"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-1 ubermenu-submenu-type-stack" ><li id="menu-item-2087" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2087 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum07.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Nicaea – 787 A.D.</span></a></li><li id="menu-item-2089" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2089 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum08.htm"><span class="ubermenu-target-title ubermenu-target-text">Fourth Council of Constantinople : 869-870</span></a></li><li id="menu-item-2088" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2088 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum09.htm"><span class="ubermenu-target-title ubermenu-target-text">First Lateran Council 1123 A.D.</span></a></li><li id="menu-item-2092" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2092 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum10.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Lateran Council – 1139 A.D.</span></a></li><li id="menu-item-2093" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2093 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum11.htm"><span class="ubermenu-target-title ubermenu-target-text">Third Lateran Council – 1179 A.D.</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-2 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-2"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-2 ubermenu-submenu-type-stack" ><li id="menu-item-2090" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2090 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum12-2.htm"><span class="ubermenu-target-title ubermenu-target-text">Fourth Lateran Council : 1215</span></a></li><li id="menu-item-2091" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2091 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum13.htm"><span class="ubermenu-target-title ubermenu-target-text">First Council of Lyons – 1245 A.D.</span></a></li><li id="menu-item-2101" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2101 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum14.htm"><span class="ubermenu-target-title ubermenu-target-text">Second Council of Lyons – 1274</span></a></li><li id="menu-item-2095" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2095 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum15.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Vienne 1311-1312 A.D.</span></a></li><li id="menu-item-2094" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2094 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum16.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Constance 1414-18</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1152-col-3 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-4 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1152-col-3"><ul class="ubermenu-submenu ubermenu-submenu-id-1152-col-3 ubermenu-submenu-type-stack" ><li id="menu-item-2098" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2098 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum17.htm"><span class="ubermenu-target-title ubermenu-target-text">Council of Basel-Ferrara-Florence, 1431-45 A.D.</span></a></li><li id="menu-item-2099" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2099 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum18.htm"><span class="ubermenu-target-title ubermenu-target-text">Fifth Lateran Council 1512-17 A.D.</span></a></li><li id="menu-item-2100" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2100 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/trent.htm"><span class="ubermenu-target-title ubermenu-target-text">General Council of Trent, 1545-63 A.D.</span></a></li><li id="menu-item-2398" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-post ubermenu-item-2398 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/councils/ecum20.htm"><span class="ubermenu-target-title ubermenu-target-text">The First General Council of the Vatican, 1869-70 A.D.</span></a></li><li id="menu-item-2400" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2400 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/the-second-vatican-ecumenical-council"><span class="ubermenu-target-title ubermenu-target-text">Vatican II – 1962-1965 A.D.</span></a></li></ul></li><li class="ubermenu-retractor ubermenu-retractor-mobile"><i class="fa fa-times"></i> Close</li></ul></li><li id="menu-item-1153" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1153 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/document-directory" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Document Directory</span></a></li><li id="menu-item-1214" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-has-children ubermenu-item-1214 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto ubermenu-has-submenu-drop ubermenu-has-submenu-mega" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/popelist" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Pope Directory</span></a><ul class="ubermenu-submenu ubermenu-submenu-id-1214 ubermenu-submenu-type-mega ubermenu-submenu-drop ubermenu-submenu-align-full_width" ><li class=" ubermenu-autocolumn menu-item-1214-col-0 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-0"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-0 ubermenu-submenu-type-stack" ><li id="menu-item-4804" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-4804 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/leo14"><span class="ubermenu-target-title ubermenu-target-text">Leo XIV</span></a></li><li id="menu-item-1840" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-1840 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/franc"><span class="ubermenu-target-title ubermenu-target-text">Francis</span></a></li><li id="menu-item-2346" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2346 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/ben16"><span class="ubermenu-target-title ubermenu-target-text">Benedict XVI</span></a></li><li id="menu-item-2345" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2345 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/jp02"><span class="ubermenu-target-title ubermenu-target-text">John Paul II</span></a></li><li id="menu-item-2661" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2661 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/paul06"><span class="ubermenu-target-title ubermenu-target-text">Pope Paul VI</span></a></li><li id="menu-item-2347" class="ubermenu-item ubermenu-item-type-post_type ubermenu-item-object-page ubermenu-item-2347 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/john23"><span class="ubermenu-target-title ubermenu-target-text">John XXIII</span></a></li><li id="menu-item-1206" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1206 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius12"><span class="ubermenu-target-title ubermenu-target-text">Pius XII</span></a></li><li id="menu-item-1205" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1205 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius11"><span class="ubermenu-target-title ubermenu-target-text">Pius XI</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-1 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-1"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-1 ubermenu-submenu-type-stack" ><li id="menu-item-1170" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1170 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben15"><span class="ubermenu-target-title ubermenu-target-text">Benedict XV</span></a></li><li id="menu-item-1204" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1204 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius10"><span class="ubermenu-target-title ubermenu-target-text">Pius X</span></a></li><li id="menu-item-1193" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-current-post-ancestor ubermenu-current-menu-parent ubermenu-current-post-parent ubermenu-item-1193 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo13"><span class="ubermenu-target-title ubermenu-target-text">Leo XIII</span></a></li><li id="menu-item-1203" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1203 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius09"><span class="ubermenu-target-title ubermenu-target-text">Pius IX</span></a></li><li id="menu-item-1184" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1184 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg16"><span class="ubermenu-target-title ubermenu-target-text">Gregory XVI</span></a></li><li id="menu-item-1202" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1202 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius08"><span class="ubermenu-target-title ubermenu-target-text">Pius VIII</span></a></li><li id="menu-item-1192" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1192 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo12"><span class="ubermenu-target-title ubermenu-target-text">Leo XII</span></a></li><li id="menu-item-1201" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1201 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius07"><span class="ubermenu-target-title ubermenu-target-text">Pius VII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-2 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-2"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-2 ubermenu-submenu-type-stack" ><li id="menu-item-1200" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1200 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius06"><span class="ubermenu-target-title ubermenu-target-text">Pius VI</span></a></li><li id="menu-item-1178" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1178 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem14"><span class="ubermenu-target-title ubermenu-target-text">Clement XIV</span></a></li><li id="menu-item-1177" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1177 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem13"><span class="ubermenu-target-title ubermenu-target-text">Clement XIII</span></a></li><li id="menu-item-1169" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1169 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben14"><span class="ubermenu-target-title ubermenu-target-text">Benedict XIV</span></a></li><li id="menu-item-1176" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1176 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem12"><span class="ubermenu-target-title ubermenu-target-text">Clement XII</span></a></li><li id="menu-item-1175" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1175 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem11"><span class="ubermenu-target-title ubermenu-target-text">Clement XI</span></a></li><li id="menu-item-1187" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1187 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/innoc11"><span class="ubermenu-target-title ubermenu-target-text">Innocent XI</span></a></li><li id="menu-item-1167" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1167 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex07"><span class="ubermenu-target-title ubermenu-target-text">Alexander VII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-3 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-3"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-3 ubermenu-submenu-type-stack" ><li id="menu-item-1174" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1174 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem08"><span class="ubermenu-target-title ubermenu-target-text">Clement VIII</span></a></li><li id="menu-item-1208" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1208 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/sixtus05"><span class="ubermenu-target-title ubermenu-target-text">Sixtus V</span></a></li><li id="menu-item-2746" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2746 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg13"><span class="ubermenu-target-title ubermenu-target-text">Gregory XIII</span></a></li><li id="menu-item-1199" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1199 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/pius05"><span class="ubermenu-target-title ubermenu-target-text">Pius V</span></a></li><li id="menu-item-1197" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1197 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/paul03"><span class="ubermenu-target-title ubermenu-target-text">Paul III</span></a></li><li id="menu-item-1191" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1191 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/leo10"><span class="ubermenu-target-title ubermenu-target-text">Leo X</span></a></li><li id="menu-item-1166" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1166 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex06"><span class="ubermenu-target-title ubermenu-target-text">Alexander VI</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-4 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-4"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-4 ubermenu-submenu-type-stack" ><li id="menu-item-2436" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2436 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/sixtus04"><span class="ubermenu-target-title ubermenu-target-text">Sixtus IV</span></a></li><li id="menu-item-2433" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2433 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol05"><span class="ubermenu-target-title ubermenu-target-text">Nicholas V</span></a></li><li id="menu-item-1179" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1179 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/eugene04"><span class="ubermenu-target-title ubermenu-target-text">Eugene IV</span></a></li><li id="menu-item-1168" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1168 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/ben12"><span class="ubermenu-target-title ubermenu-target-text">Benedict XII</span></a></li><li id="menu-item-1188" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1188 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/john22"><span class="ubermenu-target-title ubermenu-target-text">John XXII</span></a></li><li id="menu-item-1173" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1173 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/clem05"><span class="ubermenu-target-title ubermenu-target-text">Clement V</span></a></li><li id="menu-item-1172" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1172 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/bon08"><span class="ubermenu-target-title ubermenu-target-text">Boniface VIII</span></a></li></ul></li><li class=" ubermenu-autocolumn menu-item-1214-col-5 ubermenu-item-level-1 ubermenu-column ubermenu-column-1-6 ubermenu-has-submenu-stack ubermenu-item-type-column ubermenu-column-id-1214-col-5"><ul class="ubermenu-submenu ubermenu-submenu-id-1214-col-5 ubermenu-submenu-type-stack" ><li id="menu-item-2439" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-2439 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol04"><span class="ubermenu-target-title ubermenu-target-text">Nicholas IV</span></a></li><li id="menu-item-1182" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1182 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg10"><span class="ubermenu-target-title ubermenu-target-text">Gregory X</span></a></li><li id="menu-item-1186" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1186 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/innoc04"><span class="ubermenu-target-title ubermenu-target-text">Innocent IV</span></a></li><li id="menu-item-1194" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1194 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/nichol03"><span class="ubermenu-target-title ubermenu-target-text">Nicholas III</span></a></li><li id="menu-item-1165" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1165 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/alex04"><span class="ubermenu-target-title ubermenu-target-text">Alexander IV</span></a></li><li id="menu-item-1181" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1181 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/greg09"><span class="ubermenu-target-title ubermenu-target-text">Gregory IX</span></a></li><li id="menu-item-1185" class="ubermenu-item ubermenu-item-type-taxonomy ubermenu-item-object-category ubermenu-item-1185 ubermenu-item-auto ubermenu-item-normal ubermenu-item-level-2 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="https://www.papalencyclicals.net/category/hon03"><span class="ubermenu-target-title ubermenu-target-text">Honorious III</span></a></li></ul></li><li class="ubermenu-retractor ubermenu-retractor-mobile"><i class="fa fa-times"></i> Close</li></ul></li><li id="menu-item-2403" class="ubermenu-item ubermenu-item-type-custom ubermenu-item-object-custom ubermenu-item-2403 ubermenu-item-level-0 ubermenu-column ubermenu-column-auto" ><a class="ubermenu-target ubermenu-item-layout-default ubermenu-item-layout-text_only" href="mailto:webmaster@papalencyclicals.net" tabindex="0"><span class="ubermenu-target-title ubermenu-target-text">Contact Us</span></a></li></ul></nav>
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
						<span class="nav-previous"><a href="https://www.papalencyclicals.net/leo13/l13teste.htm" rel="prev"><span class="meta-nav">&larr;</span> Previous</a></span>\r
						<span class="nav-next"><a href="https://www.papalencyclicals.net/leo13/l13depui.htm" rel="next">Next <span class="meta-nav">&rarr;</span></a></span>\r
					</nav><!-- #nav-single -->\r
\r
					
<article id="post-520" class="post-520 post type-post status-publish format-standard hentry category-leo13">
	<header class="post-entry-header" style="text-align: center;">
		<h1 class="post-title">Annum Sacrum</h1>
		<h3>Consecration to the Sacred Heart</h3>

				<div class="entry-meta">
				Pope Leo XIII - 1899            
		</div><!-- .entry-meta -->
			</header><!-- .post-entry-header -->

	<div class="entry-content">
	
		<p>To the Patriarchs, Primates, Archbishops, and Bishops of the Catholic World in Grace and Communion with the Apostolic See.</p>
<p>Venerable Brethren, Health and Apostolic Benediction.</p>
<p>1.</p>
<p><a></a></p>
<p>But a short time ago, as you well know, We, by letters apostolic, and following the custom and ordinances of Our predecessors, commanded the celebration in this city, at no distant date, of a Holy Year. And now today, in the hope and with the object that this religious celebration shall be more devoutly performed, We have traced and recommended a striking design from which, if all shall follow it out with hearty good will, We not unreasonably expect extraordinary and lasting benefits for Christendom in the first place and also for the whole human race.</p>
<p>2.</p>
<p><a></a></p>
<p>Already more than once We have endeavored, after the example of Our predecessors Innocent Xll, Benedict XIII, Clement Xlll, Pius VI, and Pius IX, devoutly to foster and bring out into fuller light that most excellent form of devotion which has for its object the veneration of the Sacred Heart of Jesus; this We did especially by the Decree given on June 28, 1889, by which We raised the Feast under that name to the dignity of the first class. But now We have in mind a more signal form of devotion which shall be in a manner the crowning perfection of all the honors that people have been accustomed to pay to the Sacred Heart, and which We confidently trust will be most pleasing to Jesus Christ, our Redeemer.This is not the first time, however, that the design of which We speak has been mooted. Twenty-five years ago, on the approach of the solemnities of the second centenary of the Blessed Margaret Mary Alacoque&#8217;s reception of the Divine command to propagate the worship of the Sacred Heart, many letters from all parts, not merely from private persons but from Bishops also were sent to Pius IX begging that he would consent to consecrate the whole human race to the Most Sacred Heart of Jesus. It was thought best at the time to postpone the matter in order that a well considered decision might be arrived at. Meanwhile permission was granted to individual cities which desired it thus to consecrate themselves, and a form of consecration was drawn up. Now, for certain new and additional reasons, We consider that the plan is ripe for fulfillment.</p>
<p>3.</p>
<p><a></a></p>
<p>This world-wide and solemn testimony of allegiance and piety is especially appropriate to Jesus Christ, who is the Head and Supreme Lord of the race. His empire extends not only over Catholic nations and those who, having been duly washed in the waters of holy baptism, belong of right to the Church, although erroneous opinions keep them astray, or dissent from her teaching cuts them off from her care; it comprises also all those who are deprived of the Christian faith, so that the whole human race is most truly under the power of Jesus Christ. For He who is the Only-begotten Son of God the Father, having the same substance with Him and being the brightness of His glory and the figure of His substance (Hebrews i., 3) necessarily has everything in common with the Father, and therefore sovereign power over all things. This is why the Son of God thus speaks of Himself through the Prophet: &#8220;But I am appointed king by him over Sion, his holy mountain. . . The Lord said to me, Thou art my son, this day have I begotten thee. Ask of me and I will give thee the Gentiles for thy inheritance and the utmost parts of the earth for thy possession&#8221; (Psalm, ii.). By these words He declares that He has power from God over the whole Church, which is signified by Mount Sion, and also over the rest of the world to its uttermost ends. On what foundation this sovereign power rests is made sufficiently plain by the words, &#8220;Thou art My Son.&#8221; For by the very fact that He is the Son of the King of all, He is also the heir of all His Father&#8217;s power: hence the words &#8211; &#8220;I will give thee the Gentiles for thy inheritance,&#8221; which are similar to those used by Paul the Apostle, &#8220;whom he hath appointed heir of all things&#8221; (Hebrews i., 2).</p>
<p>4.</p>
<p><a></a></p>
<p>But we should now give most special consideration to the declarations made by Jesus Christ, not through the Apostles or the Prophets but by His own words. To the Roman Governor who asked Him, &#8220;Art thou a king then?&#8221; He answered unhesitatingly, &#8220;Thou sayest that I am a king&#8221; John xviii. 37).And the greatness of this power and the boundlessness of His kingdom is still more clearly declared in these words to the Apostles: &#8220;All power is given to me in heaven and on earth&#8221; (Matthew xxviii., 18). If then all power has been given to Christ it follows of necessity that His empire must be supreme, absolute and independent of the will of any other, so that none is either equal or like unto it: and since it has been given in heaven and on earth it ought to have heaven and earth obedient to it. And verily he has acted on this extraordinary and peculiar right when He commanded His Apostles to preach His doctrine over the earth, to gather all men together into the one body of the Church by the baptism of salvation, and to bind them by laws, which no one could reject without risking his eternal salvation.</p>
<p>5.</p>
<p><a></a></p>
<p>But this is not all. Christ reigns not only by natural right as the Son of God, but also by a right that He has acquired. For He it was who snatched us &#8220;from the power of darkness&#8221; (Colossians i., 13), and &#8220;gave Himself for the redemption of all&#8221; (I Timothy ii., 6). Therefore not only Catholics, and those who have duly received Christian baptism, but also all men, individually and collectively, have become to Him &#8220;a purchased people&#8221; (I Peter ii., 9). St. Augustine&#8217;s words are therefore to the point when he says: &#8220;You ask what price He paid? See what He gave and you will understand how much He paid. The price was the blood of Christ. What could cost so much but the whole world, and all its people? The great price He paid was paid for all&#8221; (T. 120 on St. John).</p>
<p>6.</p>
<p><a></a></p>
<p>How it comes about that infidels themselves are subject to the power and dominion of Jesus Christ is clearly shown by St. Thomas, who gives us the reason and its explanation. For having put the question whether His judicial power extends to all men, and having stated that judicial authority flows naturally from royal authority, he concludes decisively as follows: &#8220;All things are subject to Christ as far as His power is concerned, although they are not all subject to Him in the exercise of that power&#8221; (3a., p., q. 59, a. 4). This sovereign power of Christ over men is exercised by truth, justice, and above all, by charity.</p>
<p>7.</p>
<p><a></a></p>
<p>To this twofold ground of His power and domination He graciously allows us, if we think fit, to add voluntary consecration. Jesus Christ, our God and our Redeemer, is rich in the fullest and perfect possession of all things: we, on the other hand, are so poor and needy that we have nothing of our own to offer Him as a gift. But yet, in His infinite goodness and love, He in no way objects to our giving and consecrating to Him what is already His, as if it were really our own; nay, far from refusing such an offering, He positively desires it and asks for it: &#8220;My son, give me thy heart.&#8221; We are, therefore, able to be pleasing to Him by the good will and the affection of our soul. For by consecrating ourselves to Him we not only declare our open and free acknowledgment and acceptance of His authority over us, but we also testify that if what we offer as a gift were really our own, we would still offer it with our whole heart. We also beg of Him that He would vouchsafe to receive it from us, though clearly His own. Such is the efficacy of the act of which We speak, such is the meaning underlying Our words.</p>
<p>8.</p>
<p><a></a></p>
<p>And since there is in the Sacred Heart a symbol and a sensible image of the infinite love of Jesus Christ which moves us to love one another,therefore is it fit and proper that we should consecrate ourselves to His most Sacred Heart &#8211; an act which is nothing else than an offering and a binding of oneself to Jesus Christ, seeing that whatever honor, veneration and love is given to this divine Heart is really and truly given to Christ Himself.</p>
<p>9.</p>
<p><a></a></p>
<p>For these reasons We urge and exhort all who know and love this divine Heart willingly to undertake this act of piety; and it is Our earnest desire that all should make it on the same day, that so the aspirations of so many thousands who are performing this act of consecration may be borne to the temple of heaven on the same day. But shall We allow to slip from Our remembrance those innumerable others upon whom the light of Christian truth has not yet shined? We hold the place of Him who came to save that which was lost, and who shed His blood for the salvation of the whole human race. And so We greatly desire to bring to the true life those who sit in the shadow of death. As we have already sent messengers of Christ over the earth to instruct them, so now, in pity for their lot with all Our soul we commend them, and as far as in us lies We consecrate them to the Sacred Heart of Jesus. In this way this act of devotion, which We recommend, will be a blessing to all. For having performed it, those in whose hearts are the knowledge and love of Jesus Christ will feel that faith and love increased. Those who knowing Christ, yet neglect His law and its precepts, may still gain from His Sacred Heart the flame of charity. And lastly, for those still more unfortunate, who are struggling in the darkness of superstition, we shall all with one mind implore the assistance of heaven that Jesus Christ, to whose power they are subject,may also one day render them submissive to its exercise; and that not only in the life to come when He will fulfil His will upon all men, by saving some and punishing others, (St. Thomas, <em>ibid</em>), but also in this mortal life by giving them faith and holiness. May they by these virtues strive to honor God as they ought, and to win everlasting happiness in heaven.</p>
<p>10.<a></a></p>
<p>Such an act of consecration, since it can establish or draw tighter the bonds which naturally connect public affairs with God, gives to States a hope of better things. In these latter times especially, a policy has been followed which has resulted in a sort of wall being raised between the Church and civil society. In the constitution and administration of States the authority of sacred and divine law is utterly disregarded, with a view to the exclusion of religion from having any constant part in public life. This policy almost tends to the removal of the Christian faith from our midst, and, if that were possible, of the banishment of God Himself from the earth. When men&#8217;s minds are raised to such a height of insolent pride, what wonder is it that the greater part of the human race should have fallen into such disquiet of mind and be buffeted by waves so rough that no one is suffered to be free from anxiety and peril? When religion is once discarded it follows of necessity that the surest foundations of the public welfare must give way, whilst God, to inflict on His enemies the punishment they so richly deserve, has left them the prey of their own evil desires, so that they give themselves up to their passions and finally wear themselves out by excess of liberty.</p>
<p>11.<a></a></p>
<p>Hence that abundance of evils which have now for a long time settled upon the world, and which pressingly call upon us to seek for help from Him by whose strength alone they can be driven away. Who can He be but Jesus Christ the Only-begotten Son of God? &#8220;For there is no other name under heaven given to men whereby we must be saved&#8221; (Acts iv., 12). We must have recourse to Him who is the Way, the Truth and the Life. We have gone astray and we must return to the right path: darkness has overshadowed our minds, and the gloom must be dispelled by the light of truth: death has seized upon us, and we must lay hold of life. It will at length be possible that our many wounds be healed and all justice spring forth again with the hope of restored authority; that the splendors of peace be renewed, and swords and arms drop from the hand when all men shall acknowledge the empire of Christ and willingly obey His word, and &#8220;Every tongue shall confess that our Lord Jesus Christ is in the glory of God the Father&#8221; (Philippians ii, II).</p>
<p>12.<a></a></p>
<p>When the Church, in the days immediately succeeding her institution, was oppressed beneath the yoke of the Caesars, a young Emperor saw in the heavens a cross, which became at once the happy omen and cause of the glorious victory that soon followed. And now, today, behold another blessed and heavenly token is offered to our sight &#8211; the most Sacred Heart of Jesus, with a cross rising from it and shining forth with dazzling splendor amidst flames of love. In that Sacred Heart all our hopes should be placed, and from it the salvation of men is to be confidently besought.</p>
<p>13.<a></a></p>
<p>Finally, there is one motive which We are unwilling to pass over in silence, personal to Ourselves it is true, but still good and weighty, which moves Us to undertake this celebration. God, the author of every good, not long ago preserved Our life by curing Us of a dangerous disease. We now wish, by this increase of the honor paid to the Sacred Heart, that the memory of this great mercy should be brought prominently forward, and Our gratitude be publicly acknowledged.</p>
<p>14.<a></a></p>
<p>For these reasons, We ordain that on the ninth, tenth and eleventh of the coming month of June, in the principal church of every town and village, certain prayers be said, and on each of these days there be added to the other prayers the Litany of the Sacred Heart approved by Our authority. On the last day the form of consecration shall be recited which, Venerable Brethren, We sent to you with these letters.</p>
<p>15.<a></a></p>
<p>As a pledge of divine benefits, and in token of Our paternal benevolence, to you, and to the clergy and people committed to your care We lovingly grant in the Lord the Apostolic Benediction.</p>
<p>Given in Rome at St. Peter&#8217;s on the 25th day of May, 1899, the twenty-second year of Our Pontificate.</p>
		
	</div><!-- .entry-content -->
			<footer class="entry-meta" style="display: none;">
		This entry was posted in <a href="https://www.papalencyclicals.net/category/leo13" rel="category tag">Pope Leo XIII (February 20, 1878 - July 20, 1903)</a> by <a href="https://www.papalencyclicals.net/author/popeleoxiii">Pope Leo XIII</a>. Bookmark the <a href="https://www.papalencyclicals.net/leo13/l13annum.htm" title="Permalink to Annum Sacrum" rel="bookmark">permalink</a>.

			</footer><!-- .entry-meta -->
</article><!-- #post-520 -->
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

<footer data-wpr-lazyrender="1" class="mainfooter">
	<div  class="container">
        <div  class="row" style="margin-bottom: 0;">

            <div class="col s12 m12 l12">
            	<img class="aligncenter" src=""  alt=""/>
            </div><!--col-->

            
        </div><!--row-->
    </div><!--container-->
</footer>
<div data-wpr-lazyrender="1" class="sub_footer">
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
		<script type="text/rocketlazyloadscript" data-rocket-type="text/javascript">var omapi_data = {"object_id":520,"object_key":"post","object_type":"post","term_ids":[13],"wp_json":"https:\\/\\/www.papalencyclicals.net\\/wp-json","wc_active":false,"edd_active":false,"nonce":"a18cfacb82"};<\/script>
		<script>window.lazyLoadOptions=[{elements_selector:"img[data-lazy-src],.rocket-lazyload,iframe[data-lazy-src]",data_src:"lazy-src",data_srcset:"lazy-srcset",data_sizes:"lazy-sizes",class_loading:"lazyloading",class_loaded:"lazyloaded",threshold:300,callback_loaded:function(element){if(element.tagName==="IFRAME"&&element.dataset.rocketLazyload=="fitvidscompatible"){if(element.classList.contains("lazyloaded")){if(typeof window.jQuery!="undefined"){if(jQuery.fn.fitVids){jQuery(element).parent().fitVids()}}}}}},{elements_selector:".rocket-lazyload",data_src:"lazy-src",data_srcset:"lazy-srcset",data_sizes:"lazy-sizes",class_loading:"lazyloading",class_loaded:"lazyloaded",threshold:300,}];window.addEventListener('LazyLoad::Initialized',function(e){var lazyLoadInstance=e.detail.instance;if(window.MutationObserver){var observer=new MutationObserver(function(mutations){var image_count=0;var iframe_count=0;var rocketlazy_count=0;mutations.forEach(function(mutation){for(var i=0;i<mutation.addedNodes.length;i++){if(typeof mutation.addedNodes[i].getElementsByTagName!=='function'){continue}
if(typeof mutation.addedNodes[i].getElementsByClassName!=='function'){continue}
images=mutation.addedNodes[i].getElementsByTagName('img');is_image=mutation.addedNodes[i].tagName=="IMG";iframes=mutation.addedNodes[i].getElementsByTagName('iframe');is_iframe=mutation.addedNodes[i].tagName=="IFRAME";rocket_lazy=mutation.addedNodes[i].getElementsByClassName('rocket-lazyload');image_count+=images.length;iframe_count+=iframes.length;rocketlazy_count+=rocket_lazy.length;if(is_image){image_count+=1}
if(is_iframe){iframe_count+=1}}});if(image_count>0||iframe_count>0||rocketlazy_count>0){lazyLoadInstance.update()}});var b=document.getElementsByTagName("body")[0];var config={childList:!0,subtree:!0};observer.observe(b,config)}},!1)<\/script><script data-no-minify="1" async src="https://www.papalencyclicals.net/wp-content/plugins/wp-rocket/assets/js/lazyload/17.8.3/lazyload.min.js"><\/script><script>function lazyLoadThumb(e,alt,l){var t='<img data-lazy-src="https://i.ytimg.com/vi_webp/ID/hqdefault.webp" alt="" width="480" height="360"><noscript><img src="https://i.ytimg.com/vi_webp/ID/hqdefault.webp" alt="" width="480" height="360"></noscript>',a='<button class="play" aria-label="Play Youtube video"></button>';if(l){t=t.replace('data-lazy-','');t=t.replace('loading="lazy"','');t=t.replace(/<noscript>.*?<\\/noscript>/g,'');}t=t.replace('alt=""','alt="'+alt+'"');return t.replace("ID",e)+a}function lazyLoadYoutubeIframe(){var e=document.createElement("iframe"),t="ID?autoplay=1";t+=0===this.parentNode.dataset.query.length?"":"&"+this.parentNode.dataset.query;e.setAttribute("src",t.replace("ID",this.parentNode.dataset.src)),e.setAttribute("frameborder","0"),e.setAttribute("allowfullscreen","1"),e.setAttribute("allow","accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"),this.parentNode.parentNode.replaceChild(e,this.parentNode)}document.addEventListener("DOMContentLoaded",function(){var exclusions=[];var e,t,p,u,l,a=document.getElementsByClassName("rll-youtube-player");for(t=0;t<a.length;t++)(e=document.createElement("div")),(u='https://i.ytimg.com/vi_webp/ID/hqdefault.webp'),(u=u.replace('ID',a[t].dataset.id)),(l=exclusions.some(exclusion=>u.includes(exclusion))),e.setAttribute("data-id",a[t].dataset.id),e.setAttribute("data-query",a[t].dataset.query),e.setAttribute("data-src",a[t].dataset.src),(e.innerHTML=lazyLoadThumb(a[t].dataset.id,a[t].dataset.alt,l)),a[t].appendChild(e),(p=e.querySelector(".play")),(p.onclick=lazyLoadYoutubeIframe)});<\/script><script type="text/rocketlazyloadscript" data-rocket-type="text/javascript" data-rocket-src="https://www.papalencyclicals.net/wp-content/themes/papalencyclicals/js/materialize.min.js" data-rocket-defer defer><\/script>
</body>
</html><!-- Rocket has webp -->
<!-- This website is like a Rocket, isn't it? Performance optimized by WP Rocket. Learn more: https://wp-rocket.me -->`;export{e as default};
//# sourceMappingURL=annum-sacrum-CLtQ1ZKv.js.map