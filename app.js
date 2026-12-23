

// Web Playground: a multi-file HTML / CSS / JavaScript editor. Nothing is compiled: the browser runs the page itself.
const $ = id => document.getElementById(id), code = $('code'), out = $('out'), hlc = $('hlc');
const CFG = {"title": "Web Playground", "key": "web-project", "pending": "web-pending", "exts": ["html", "css", "js"], "newDefault": "about.html", "zipName": "web-project.zip", "jsxInJs": false, "lang": {"html": {"kw": ["html", "head", "body", "title", "meta", "link", "script", "style", "div", "span", "p", "a", "img", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "form", "input", "button", "select", "option", "textarea", "label", "h1", "h2", "h3", "h4", "h5", "h6", "header", "nav", "main", "section", "article", "aside", "footer", "details", "summary", "canvas", "video", "audio", "br", "hr", "pre", "code", "strong", "em", "class", "id", "href", "src", "alt", "type", "value", "placeholder", "name", "rel", "charset", "lang", "content"], "lib": [], "mem": [], "snip": {"html5": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>$0</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n\n  <script src=\"script.js\"></script>\n</body>\n</html>", "ul": "<ul>\n  <li>$0</li>\n</ul>", "table": "<table>\n  <tr>\n    <th>$0</th>\n  </tr>\n</table>", "form": "<form>\n  <label>$0 <input></label>\n  <button>Send</button>\n</form>", "a": "<a href=\"$0\"></a>", "img": "<img src=\"$0\" alt=\"\">", "btn": "<button id=\"$0\"></button>"}, "colon": false}, "css": {"kw": ["display", "flex", "grid", "block", "inline", "none", "position", "absolute", "relative", "fixed", "sticky", "color", "background", "border", "margin", "padding", "width", "height", "max-width", "min-width", "font-size", "font-family", "font-weight", "line-height", "text-align", "text-decoration", "transition", "transform", "animation", "opacity", "overflow", "gap", "align-items", "justify-content", "flex-direction", "flex-wrap", "grid-template-columns", "box-shadow", "border-radius", "cursor", "content", "z-index", "top", "left", "right", "bottom", "center", "solid", "important", "var", "calc", "rgb", "rgba", "hsl"], "lib": ["@media", "@keyframes", "@import", ":root", ":hover", ":focus", ":nth-child()", ":not()", "::before", "::after", "linear-gradient()", "repeat()", "minmax()", "clamp()", "translateY()", "rotate()", "scale()"], "mem": [], "snip": {"flex": "display: flex;\nalign-items: center;\njustify-content: center;\ngap: 8px;", "grid": "display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 12px;", "media": "@media (max-width: 600px) {\n  $0\n}", "keyframes": "@keyframes name {\n  from { $0 }\n  to { }\n}", "center": "display: grid;\nplace-items: center;\nmin-height: 100vh;", "rule": ".name {\n  $0\n}"}, "colon": false}, "js": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "null", "undefined", "true", "false", "import", "export", "default", "delete", "void", "yield"], "lib": ["console.log()", "console.warn()", "console.error()", "document.getElementById()", "document.querySelector()", "document.querySelectorAll()", "document.createElement()", "document.body", "window.addEventListener()", "Math.random()", "Math.floor()", "Math.round()", "Math.max()", "Math.min()", "JSON.stringify()", "JSON.parse()", "Object.keys()", "Object.entries()", "Array.from()", "Promise.all()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "parseInt()", "parseFloat()", "Number()", "String()"], "mem": ["addEventListener()", "classList.add()", "classList.remove()", "classList.toggle()", "textContent", "innerHTML", "value", "style", "setAttribute()", "getAttribute()", "append()", "remove()", "map()", "filter()", "reduce()", "forEach()", "find()", "includes()", "push()", "pop()", "join()", "split()", "slice()", "splice()", "sort()", "indexOf()", "trim()", "toUpperCase()", "toLowerCase()", "toFixed()", "then()", "length"], "snip": {"for": "for (let i = 0; i < $0; i++) {\n  \n}", "forof": "for (const x of $0) {\n  \n}", "fn": "function name($0) {\n  \n}", "arrow": "const name = ($0) => {\n  \n};", "if": "if ($0) {\n  \n}", "else": "else {\n  $0\n}", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}", "click": "el.addEventListener(\"click\", () => {\n  $0\n});", "log": "console.log($0);", "class": "class Name {\n  constructor($0) {\n  }\n}", "async": "async function name() {\n  $0\n}"}, "colon": false}, "jsx": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "null", "undefined", "true", "false", "import", "export", "default", "delete", "void", "yield"], "lib": ["console.log()", "console.warn()", "console.error()", "document.getElementById()", "document.querySelector()", "document.querySelectorAll()", "document.createElement()", "document.body", "window.addEventListener()", "Math.random()", "Math.floor()", "Math.round()", "Math.max()", "Math.min()", "JSON.stringify()", "JSON.parse()", "Object.keys()", "Object.entries()", "Array.from()", "Promise.all()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "parseInt()", "parseFloat()", "Number()", "String()"], "mem": ["addEventListener()", "classList.add()", "classList.remove()", "classList.toggle()", "textContent", "innerHTML", "value", "style", "setAttribute()", "getAttribute()", "append()", "remove()", "map()", "filter()", "reduce()", "forEach()", "find()", "includes()", "push()", "pop()", "join()", "split()", "slice()", "splice()", "sort()", "indexOf()", "trim()", "toUpperCase()", "toLowerCase()", "toFixed()", "then()", "length"], "snip": {"for": "for (let i = 0; i < $0; i++) {\n  \n}", "forof": "for (const x of $0) {\n  \n}", "fn": "function name($0) {\n  \n}", "arrow": "const name = ($0) => {\n  \n};", "if": "if ($0) {\n  \n}", "else": "else {\n  $0\n}", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}", "click": "el.addEventListener(\"click\", () => {\n  $0\n});", "log": "console.log($0);", "class": "class Name {\n  constructor($0) {\n  }\n}", "async": "async function name() {\n  $0\n}"}, "colon": false}, "json": {"kw": ["true", "false", "null"], "lib": [], "mem": [], "snip": {}, "colon": false}}, "template": function(n, base, k){
    if(k === 'css') return '/* ' + n + ' */\n';
    if(k === 'html'){
      const title = base.charAt(0).toUpperCase() + base.slice(1);
      let h = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>' + title + '</title>\n';
      if('style.css' in proj.files) h += '  <link rel="stylesheet" href="style.css">\n';
      h += '</head>\n<body>\n  <h1>' + title + '</h1>\n  <p><a href="index.html">Back to the home page</a></p>\n';
      if('script.js' in proj.files) h += '  <script src="script.js"></script>\n';
      return h + '</body>\n</html>\n';
    }
    return '// ' + n + '\n';
  }};
const EX = [{"name": "Hello page", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Hello page</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <main class=\"card\">\n    <h1>Hello, <span id=\"who\">World</span>!</h1>\n    <p>Type a name and press the button.</p>\n    <input id=\"name\" placeholder=\"Your name\">\n    <button id=\"go\">Greet</button>\n  </main>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "style.css": "body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  font-family: system-ui, sans-serif;\n  background: linear-gradient(135deg, #6a11cb, #2575fc);\n}\n\n.card {\n  background: white;\n  padding: 24px 32px;\n  border-radius: 16px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\n  text-align: center;\n}\n\ninput, button {\n  font: inherit;\n  padding: 8px 12px;\n  border-radius: 8px;\n  border: 1px solid #ccc;\n}\n\nbutton {\n  background: #2575fc;\n  color: white;\n  border-color: #2575fc;\n  cursor: pointer;\n}\n", "script.js": "const who = document.getElementById(\"who\");\nconst input = document.getElementById(\"name\");\n\ndocument.getElementById(\"go\").addEventListener(\"click\", () => {\n  const name = input.value.trim() || \"World\";\n  who.textContent = name;\n  console.log(\"Greeted\", name);\n});\n"}, "active": "index.html"}, {"name": "Counter", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Counter</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <div class=\"app\">\n    <h1>Counter</h1>\n    <div id=\"count\">0</div>\n    <div class=\"row\">\n      <button id=\"minus\">-</button>\n      <button id=\"reset\">Reset</button>\n      <button id=\"plus\">+</button>\n    </div>\n  </div>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "style.css": "body { font-family: system-ui, sans-serif; background: #111827; color: #f9fafb; display: grid; place-items: center; min-height: 100vh; margin: 0; }\n.app { text-align: center; }\n#count { font-size: 96px; font-weight: 700; transition: color .2s; }\n#count.neg { color: #f87171; }\n#count.pos { color: #4ade80; }\n.row { display: flex; gap: 12px; justify-content: center; }\nbutton { font-size: 20px; padding: 10px 20px; border: 0; border-radius: 10px; background: #374151; color: inherit; cursor: pointer; }\nbutton:hover { background: #4b5563; }\n", "script.js": "let count = 0;\nconst label = document.getElementById(\"count\");\n\nfunction render() {\n  label.textContent = count;\n  label.className = count > 0 ? \"pos\" : count < 0 ? \"neg\" : \"\";\n}\n\ndocument.getElementById(\"plus\").onclick = () => { count++; render(); };\ndocument.getElementById(\"minus\").onclick = () => { count--; render(); };\ndocument.getElementById(\"reset\").onclick = () => { count = 0; render(); };\nrender();\n"}, "active": "index.html"}, {"name": "To-do list", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>To-do list</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <div class=\"box\">\n    <h1>To-do</h1>\n    <form id=\"form\">\n      <input id=\"text\" placeholder=\"What needs doing?\" autocomplete=\"off\">\n      <button>Add</button>\n    </form>\n    <ul id=\"list\"></ul>\n    <p id=\"left\"></p>\n  </div>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; padding: 24px; }\n.box { max-width: 420px; margin: 0 auto; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.1); }\nh1 { margin-top: 0; }\nform { display: flex; gap: 8px; }\ninput { flex: 1; padding: 8px 10px; border: 1px solid #d1d5db; border-radius: 8px; font: inherit; }\nbutton { padding: 8px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; font: inherit; cursor: pointer; }\nul { list-style: none; padding: 0; }\nli { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #eee; }\nli span { flex: 1; cursor: pointer; }\nli.done span { text-decoration: line-through; color: #9ca3af; }\nli button { background: #ef4444; padding: 2px 8px; }\n", "script.js": "const todos = [{ text: \"Learn HTML\", done: true }, { text: \"Learn CSS\", done: false }];\nconst list = document.getElementById(\"list\");\n\nfunction render() {\n  list.innerHTML = \"\";\n  todos.forEach((t, i) => {\n    const li = document.createElement(\"li\");\n    li.className = t.done ? \"done\" : \"\";\n    const span = document.createElement(\"span\");\n    span.textContent = t.text;\n    span.onclick = () => { t.done = !t.done; render(); };\n    const del = document.createElement(\"button\");\n    del.textContent = \"x\";\n    del.onclick = () => { todos.splice(i, 1); render(); };\n    li.append(span, del);\n    list.append(li);\n  });\n  const left = todos.filter(t => !t.done).length;\n  document.getElementById(\"left\").textContent = left + \" item(s) left\";\n}\n\ndocument.getElementById(\"form\").addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const input = document.getElementById(\"text\");\n  if (input.value.trim()) todos.push({ text: input.value.trim(), done: false });\n  input.value = \"\";\n  render();\n});\nrender();\n"}, "active": "index.html"}, {"name": "CSS animation", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>CSS animation</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <div class=\"scene\">\n    <div class=\"ball b1\"></div>\n    <div class=\"ball b2\"></div>\n    <div class=\"ball b3\"></div>\n  </div>\n  <p class=\"hint\">Pure CSS - no JavaScript</p>\n</body>\n</html>\n", "style.css": "body { margin: 0; min-height: 100vh; display: grid; place-content: center; justify-items: center; gap: 24px; background: #0f172a; font-family: system-ui, sans-serif; }\n.scene { display: flex; gap: 20px; align-items: flex-end; height: 160px; }\n.ball { width: 40px; height: 40px; border-radius: 50%; animation: bounce 1s ease-in-out infinite; }\n.b1 { background: #f43f5e; }\n.b2 { background: #facc15; animation-delay: .15s; }\n.b3 { background: #22d3ee; animation-delay: .3s; }\n@keyframes bounce {\n  0%, 100% { transform: translateY(0) scaleY(1); }\n  50% { transform: translateY(-110px) scaleY(1.1); }\n}\n.hint { color: #94a3b8; margin: 0; }\n"}, "active": "index.html"}, {"name": "Console & timers", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Console demo</title>\n</head>\n<body>\n  <h1>Open the console</h1>\n  <p>This page only writes to the console. Close the preview to read it.</p>\n  <p id=\"tick\">Ticks: 0</p>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "script.js": "console.log(\"Hello from JavaScript\");\nconsole.info(\"numbers:\", [1, 2, 3].map(n => n * n));\nconsole.warn(\"This is a warning\");\n\nconst tick = document.getElementById(\"tick\");\nlet n = 0;\nconst id = setInterval(() => {\n  n++;\n  tick.textContent = \"Ticks: \" + n;\n  console.log(\"tick\", n);\n  if (n === 5) {\n    clearInterval(id);\n    console.log(\"done\");\n  }\n}, 400);\n\nconst wait = (ms) => new Promise((r) => setTimeout(r, ms));\n(async () => {\n  await wait(2500);\n  console.log(\"async/await finished\");\n  console.error(\"An example error message\");\n})();\n"}, "active": "index.html"}, {"name": "Two-page site", "active": "index.html", "files": {"index.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Home</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <nav><a href=\"index.html\">Home</a> | <a href=\"about.html\">About</a></nav>\n  <h1>Welcome</h1>\n  <p>This site has two pages. Click <b>About</b>, or press <b>+ File</b> to add a third page.</p>\n  <button id=\"b\">Say hi</button>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "about.html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>About</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <nav><a href=\"index.html\">Home</a> | <a href=\"about.html\">About</a></nav>\n  <h1>About</h1>\n  <p>Both pages share <code>style.css</code> and <code>script.js</code>.</p>\n  <button id=\"b\">Say hi</button>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n", "style.css": "body { font-family: system-ui, sans-serif; max-width: 520px; margin: 24px auto; padding: 0 16px; }\nnav { padding: 8px 0; border-bottom: 1px solid #ddd; margin-bottom: 16px; }\na { color: #2563eb; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\n", "script.js": "document.getElementById(\"b\").addEventListener(\"click\", () => {\n  console.log(\"Hi from\", document.title);\n  alert(\"Hi from the \" + document.title + \" page\");\n});\n"}}];
const BOOT = "<script>(function(){ var grp=0,counts={},timers={}; function nm(o){try{var c=o.constructor;return c&&c.name||'Object'}catch(e){return 'Object'}} function ser(v,d,seen){ var t=typeof v; if(v===null)return{t:'null'}; if(t==='undefined')return{t:'undef'}; if(t==='string')return{t:'str',v:v.length>3000?v.slice(0,3000)+'\\u2026':v}; if(t==='number')return{t:'num',v:String(v)}; if(t==='bigint')return{t:'num',v:String(v)+'n'}; if(t==='boolean')return{t:'bool',v:String(v)}; if(t==='symbol')return{t:'sym',v:String(v)}; if(t==='function')return{t:'fn',v:v.name||'anonymous',src:String(v).slice(0,200)}; if(seen.indexOf(v)>=0)return{t:'circ'}; if(v instanceof Error)return{t:'err',v:String(v.stack||v).split('\\n').filter(function(l){return l.indexOf('blob:')<0}).join('\\n')}; if(typeof Node!=='undefined'&&v instanceof Node){var s=v.nodeName.toLowerCase();if(v.nodeType===1){s+=(v.id?'#'+v.id:'')+(typeof v.className==='string'&&v.className?'.'+v.className.trim().split(/\\s+/).join('.'):'')}return{t:'el',v:s}} if(v instanceof Date)return{t:'date',v:isNaN(v)?'Invalid Date':v.toISOString()}; if(v instanceof RegExp)return{t:'re',v:String(v)}; if(d>=4)return{t:'obj',cls:nm(v),props:[],more:true}; seen=seen.concat([v]); var r; if(Array.isArray(v)||(typeof v==='object'&&typeof v.length==='number'&&typeof v.item==='function')||ArrayBuffer.isView(v)){ var a=Array.prototype.slice.call(v,0,100); return{t:'arr',n:v.length,cls:nm(v),items:a.map(function(x){return ser(x,d+1,seen)})}; } if(v instanceof Map){var ps=[];var i=0;v.forEach(function(val,k){if(i++<100)ps.push([ser(k,d+1,seen),ser(val,d+1,seen)])});return{t:'map',n:v.size,items:ps}} if(v instanceof Set){var it=[];var j=0;v.forEach(function(x){if(j++<100)it.push(ser(x,d+1,seen))});return{t:'arr',n:v.size,cls:'Set',items:it}} if(v instanceof Promise)return{t:'obj',cls:'Promise',props:[],more:false}; var keys=[];try{keys=Object.keys(v)}catch(e){} var props=keys.slice(0,100).map(function(k){var x;try{x=v[k]}catch(e){x='[Getter error]'}return[k,ser(x,d+1,seen)]}); return{t:'obj',cls:nm(v),props:props,more:keys.length>100}; } function post(o){try{if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.postMessage(o);else parent.postMessage(o,'*')}catch(e){}} function send(k,args,extra){ var o={web:1,k:k,a:[],g:grp,ts:Date.now()}; try{o.a=Array.prototype.map.call(args,function(x){return ser(x,0,[])})}catch(e){o.a=[{t:'str',v:'[unserializable]'}]} if(extra)for(var z in extra)o[z]=extra[z]; post(o); } var map={log:'log',info:'info',warn:'warn',error:'error',debug:'log',dir:'log'}; Object.keys(map).forEach(function(k){var orig=console[k];console[k]=function(){send(map[k],arguments);try{orig&&orig.apply(console,arguments)}catch(e){}}}); console.table=function(d){send('table',[d])}; console.clear=function(){send('clear',[])}; console.group=console.groupCollapsed=function(){send('group',arguments.length?arguments:['group']);grp++}; console.groupEnd=function(){grp=Math.max(0,grp-1)}; console.assert=function(c){if(!c){var r=Array.prototype.slice.call(arguments,1);send('error',['Assertion failed:'].concat(r.length?r:[]))}}; console.count=function(l){l=l===undefined?'default':String(l);counts[l]=(counts[l]||0)+1;send('log',[l+': '+counts[l]])}; console.countReset=function(l){counts[l===undefined?'default':String(l)]=0}; console.time=function(l){timers[l===undefined?'default':String(l)]=performance.now()}; console.timeEnd=console.timeLog=function(l){l=l===undefined?'default':String(l);if(timers[l]!==undefined)send('log',[l+': '+(performance.now()-timers[l]).toFixed(2)+' ms'])}; console.trace=function(){send('log',['console.trace\\n'+String(new Error().stack).split('\\n').slice(2).join('\\n')])}; self.addEventListener('error',function(e){ var t=e.target; if(t&&t!==window&&t.tagName){send('error',['Failed to load <'+t.tagName.toLowerCase()+'> '+(t.src||t.href||'')]);return} send('error',[e.error||e.message],{line:e.lineno,col:e.colno,file:e.filename}); },true); self.addEventListener('unhandledrejection',function(e){var r=e.reason;send('error',[r instanceof Error?r:'Uncaught (in promise) '+r])}); if(typeof document!=='undefined')document.addEventListener('keydown',function(e){if(e.key==='Escape')post({web:1,k:'close'})}); function done(id,k,v){post({web:1,k:k,id:id,a:[ser(v,0,[])]})} self.addEventListener('message',function(e){ var d=e.data;if(!d||!d.web||d.eval==null)return; var r; try{ if(/\\bawait\\b/.test(d.eval))r=(0,eval)('(async()=>{return ('+d.eval+'\\n)})()');else try{r=(0,eval)('('+d.eval+'\\n)')}catch(x){if(x instanceof SyntaxError)r=(0,eval)(d.eval);else throw x} if(r&&typeof r.then==='function'){done(d.id,'result',r);r.then(function(v){done(d.id,'result',v)},function(x){done(d.id,'resulterr',x)})} else done(d.id,'result',r); }catch(x){done(d.id,'resulterr',x)} }); })();</script>";
const overlay = $('run-overlay'), frame = $('frame'), cmd = $('cmd');
let alive = false, page = '';
const isAlive = () => alive, NOT_RUNNING = 'Nothing is running. Press Run first.';
function evalInPage(c, id){ frame.contentWindow.postMessage({web: 1, eval: c, id: id}, '*'); }
function setCmdState(){ cmd.placeholder = alive ? 'Type JavaScript and press Enter (runs inside your page)' : 'Press Run first, then type JavaScript here'; }
let rows = [], seq = 0;
function clearConsole(){ out.textContent = ''; rows = []; count(); }
function count(){
  const n = {error: 0, warn: 0};
  rows.forEach(r => { if(r.lv === 'error') n.error++; else if(r.lv === 'warn') n.warn++; });
  $('cnt').textContent = (n.error ? n.error + ' error' + (n.error > 1 ? 's' : '') + ' ' : '') + (n.warn ? n.warn + ' warning' + (n.warn > 1 ? 's' : '') : '');
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
function short(s){
  switch(s.t){
    case 'str': return JSON.stringify(s.v.length > 40 ? s.v.slice(0, 40) + '\u2026' : s.v);
    case 'arr': return s.cls === 'Array' ? 'Array(' + s.n + ')' : s.cls + '(' + s.n + ')';
    case 'map': return 'Map(' + s.n + ')';
    case 'obj': return '{\u2026}';
    case 'fn': return '\u0192';
    case 'err': return s.v.split('\n')[0];
    case 'undef': return 'undefined'; case 'null': return 'null'; case 'circ': return '[Circular]';
    default: return s.v;
  }
}
function preview(s){
  if(s.t === 'arr'){ const p = s.items.slice(0, 6).map(short).join(', '); return (s.cls === 'Array' ? '' : s.cls) + '(' + s.n + ') [' + p + (s.n > 6 ? ', \u2026' : '') + ']'; }
  if(s.t === 'map') return 'Map(' + s.n + ') {' + s.items.slice(0, 4).map(p => short(p[0]) + ' => ' + short(p[1])).join(', ') + (s.n > 4 ? ', \u2026' : '') + '}';
  const p = s.props.slice(0, 5).map(q => q[0] + ': ' + short(q[1])).join(', ');
  return (s.cls && s.cls !== 'Object' ? s.cls + ' ' : '') + '{' + p + (s.props.length > 5 || s.more ? ', \u2026' : '') + '}';
}
function node(s, top){
  switch(s.t){
    case 'str': return top ? document.createTextNode(s.v) : el('span', 'cs', JSON.stringify(s.v));
    case 'num': return el('span', 'cn', s.v);
    case 'bool': return el('span', 'cb', s.v);
    case 'null': return el('span', 'cz', 'null');
    case 'undef': return el('span', 'cz', 'undefined');
    case 'sym': return el('span', 'ce', s.v);
    case 'circ': return el('span', 'cz', '[Circular]');
    case 'fn': { const e = el('span', 'cf', '\u0192 ' + s.v + '()'); e.title = s.src; return e; }
    case 'el': return el('span', 'ce', '<' + s.v + '>');
    case 'date': return el('span', 'ce', s.v);
    case 're': return el('span', 'cs', s.v);
    case 'err': {
      const ls = s.v.split('\n'); let k = 1; while(k < ls.length && !/^\s+at /.test(ls[k])) k++;
      const msg = ls.slice(0, k).join('\n'), st = ls.slice(k).join('\n');
      const b = el('span'); b.append(document.createTextNode(msg));
      if(st){ const t = el('span', 'tg', ' \u25b8 stack'); t.style.width = 'auto'; const d = el('div', 'kids cz', st); d.hidden = true; t.onclick = () => { d.hidden = !d.hidden; t.textContent = d.hidden ? ' \u25b8 stack' : ' \u25be stack'; }; b.append(t, d); }
      return b;
    }
  }
  const box = el('span'), tg = el('span', 'tg', '\u25b8'), head = el('span', '', preview(s));
  let kids = null;
  tg.onclick = head.onclick = () => {
    if(!kids){
      kids = el('div', 'kids');
      if(s.t === 'arr') s.items.forEach((x, i) => { const r = el('div'); r.append(el('span', 'ck', i + ': '), node(x)); kids.append(r); });
      else if(s.t === 'map') s.items.forEach(p => { const r = el('div'); r.append(node(p[0]), ' => ', node(p[1])); kids.append(r); });
      else { s.props.forEach(p => { const r = el('div'); r.append(el('span', 'ck', p[0] + ': '), node(p[1])); kids.append(r); }); if(!s.props.length) kids.append(el('div', 'cz', s.more ? '(too deep to show)' : '(empty)')); }
      box.append(kids);
    }
    kids.hidden = !kids.hidden; tg.textContent = kids.hidden ? '\u25b8' : '\u25be';
  };
  head.style.cursor = 'pointer'; box.append(tg, head); kids = null;
  tg.onclick();            // build + show once, then collapse so first click opens it
  kids.hidden = true; tg.textContent = '\u25b8';
  return box;
}
function table(s){
  const t = el('table'), head = el('tr');
  let list = [];
  if(s.t === 'arr') list = s.items.map((x, i) => [String(i), x]);
  else if(s.t === 'obj') list = s.props.map(p => [p[0], p[1]]);
  else if(s.t === 'map') list = s.items.map((p, i) => [short(p[0]), p[1]]);
  else return node(s);
  const cols = []; let prim = false;
  list.forEach(r => { const v = r[1]; if(v.t === 'obj') v.props.forEach(p => { if(!cols.includes(p[0])) cols.push(p[0]); }); else if(v.t === 'arr') v.items.forEach((_, i) => { if(!cols.includes(String(i))) cols.push(String(i)); }); else prim = true; });
  ['(index)'].concat(cols, prim ? ['Value'] : []).forEach(c => head.append(el('th', '', c)));
  t.append(head);
  list.forEach(r => {
    const tr = el('tr'), v = r[1];
    tr.append(el('td', '', r[0]));
    cols.forEach(c => {
      const td = el('td'); let x = null;
      if(v.t === 'obj'){ const p = v.props.find(q => q[0] === c); if(p) x = p[1]; }
      else if(v.t === 'arr') x = v.items[+c];
      if(x) td.append(node(x)); tr.append(td);
    });
    if(prim){ const td = el('td'); if(v.t !== 'obj' && v.t !== 'arr') td.append(node(v)); tr.append(td); }
    t.append(tr);
  });
  return t;
}
function plain(s){
  switch(s.t){
    case 'str': case 'num': case 'bool': case 'sym': case 'date': case 're': case 'err': return s.v;
    case 'fn': return s.v; case 'el': return '<' + s.v + '>';
    case 'null': return 'null'; case 'undef': return 'undefined';
    case 'arr': return s.items.map(plain).join(' ');
    case 'map': return s.items.map(p => plain(p[0]) + ' ' + plain(p[1])).join(' ');
    case 'obj': return (s.cls || '') + ' ' + s.props.map(p => p[0] + ' ' + plain(p[1])).join(' ');
  }
  return '';
}
function addRow(lv, kids, o){
  const r = el('div', 'r ' + ({error: 'e', warn: 'w', sys: 'm', in: 'in', rs: 'rs', rse: 'rse'}[lv] || ''));
  if(o.g) r.style.paddingLeft = (10 + o.g * 14) + 'px';
  if(o.src){ r.append(el('span', 'src', o.src)); }
  kids.forEach((k, i) => { if(i) r.append(' '); r.append(k); });
  const near = out.scrollHeight - out.scrollTop - out.clientHeight < 40;
  out.append(r);
  const row = {el: r, lv, text: (o.text || '').toLowerCase()};
  rows.push(row); applyFilter(row); count();
  if(near || lv === 'rs' || lv === 'rse' || lv === 'in') out.scrollTop = out.scrollHeight;
}
function applyFilter(row){
  const L = $('lvl').value, q = $('flt').value.toLowerCase();
  let ok = true;
  if(row.lv === 'sys' || row.lv === 'in' || row.lv === 'rs' || row.lv === 'rse') ok = true;
  else { if(L !== 'all' && row.lv !== L) ok = false; if(q && !row.text.includes(q)) ok = false; }
  row.el.hidden = !ok;
}

function fmt(args){
  // printf-style: %s %d %i %f %o %O %c in the first string
  const a = args.slice(), kids = [];
  if(a[0] && a[0].t === 'str' && /%[sdifoOc]/.test(a[0].v) && a.length > 1){
    let f = a.shift().v, txt = '';
    f = f.replace(/%([sdifoOc%])/g, (m, c) => {
      if(c === '%') return '%';
      if(!a.length) return m;
      const x = a.shift();
      if(c === 'c') return '';
      if(c === 'd' || c === 'i') return x.t === 'num' ? String(c === 'i' ? parseInt(x.v) : Number(x.v)) : 'NaN';
      if(c === 'f') return x.t === 'num' ? String(parseFloat(x.v)) : 'NaN';
      return plain(x);
    });
    kids.push(document.createTextNode(f));
  }
  a.forEach(x => kids.push(node(x, true)));
  return kids;
}
function where(d){
  if(d.line == null) return '';
  const f = d.file && d.file !== 'about:srcdoc' && !/^(blob|data|https?|file):/.test(d.file) ? d.file : '';
  return f ? f + ':' + d.line : 'line ' + d.line;
}
// d is a message from the running page / worker; returns true when handled
function handleMsg(d){
  if(d.k === 'clear'){ clearConsole(); addRow('sys', [document.createTextNode('Console was cleared')], {}); return true; }
  const a = d.a || [], text = a.map(plain).join(' ');
  if(d.k === 'result' || d.k === 'resulterr'){
    addRow(d.k === 'result' ? 'rs' : 'rse', [el('span', 'cz', '\u2190 '), d.k === 'result' ? node(a[0]) : document.createTextNode(a[0].t === 'err' ? a[0].v.split('\n')[0] : plain(a[0]))], {text});
    return true;
  }
  if(d.k === 'table'){ addRow('log', [table(a[0])], {g: d.g, text}); return true; }
  if(d.k === 'group'){ const k = fmt(a); k.forEach((n, i) => { if(n.nodeType === 3) k[i] = (() => { const b = el('b'); b.textContent = n.textContent; return b; })(); }); addRow('log', k, {g: d.g, text}); return true; }
  if(['log', 'info', 'warn', 'error'].includes(d.k)){
    const lv = d.k;
    addRow(lv, fmt(a), {g: d.g, text, src: lv === 'error' ? where(d) : ''});
    return true;
  }
  return false;
}
const hist = []; let hi = 0;
cmd.addEventListener('keydown', e => {
  if(e.key === 'Enter' && cmd.value.trim()){
    const c = cmd.value; hist.push(c); hi = hist.length; cmd.value = '';
    addRow('in', [el('span', 'cz', '> '), document.createTextNode(c)], {});
    if(!isAlive()) addRow('sys', [document.createTextNode(NOT_RUNNING)], {});
    else evalInPage(c, ++seq);
  } else if(e.key === 'ArrowUp'){ if(hi > 0){ hi--; cmd.value = hist[hi]; e.preventDefault(); } }
  else if(e.key === 'ArrowDown'){ if(hi < hist.length - 1){ hi++; cmd.value = hist[hi]; } else { hi = hist.length; cmd.value = ''; } e.preventDefault(); }
  else if(e.key === 'Escape'){ cmd.blur(); }
  e.stopPropagation();
});
$('lvl').onchange = $('flt').oninput = () => rows.forEach(applyFilter);

// ---------- shared: highlighting, project files, tabs, zip ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (c, t) => `<span class="${c}">${esc(t)}</span>`;
const JSKW = new Set('const let var function return if else for while do switch case break continue new this class extends constructor super async await try catch finally throw typeof instanceof of in import export from default delete void yield static get set'.split(' '));
const JSGLOBALS = new Set(['document','window','console','Math','JSON','Object','Array','Promise','String','Number','Date','Map','Set','React','ReactDOM','process','module','exports','require','Buffer','URL','fetch','Error']);
const JSTOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b0[xX][0-9a-fA-F]+\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?\b)|(<\/?[A-Za-z][\w.:-]*|\/?>)|([A-Za-z_$][\w$]*)|([\s\S])/g;
function hlJS(src, jsx){
  let h = '', m; JSTOK.lastIndex = 0;
  while((m = JSTOK.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-num', t);
    else if(m[4]){
      let tag = false;
      if(jsx){
        if(t[0] === '/' || t.startsWith('</')) tag = true;
        else if(t[0] === '<'){ const before = src.slice(Math.max(0, m.index - 40), m.index).replace(/\s+$/, ''); tag = before === '' || /[(,=:?&|!{}>;\[]$/.test(before) || /\b(return|default|case|yield|await)$/.test(before); }
      }
      if(tag){
        if(t === '>' || t === '/>') h += span('k-type', t);
        else { const mm = /^(<\/?)(.*)$/.exec(t); h += esc(mm[1]) + (mm[2] ? span(/^[A-Z]/.test(mm[2]) ? 'k-fn' : 'k-type', mm[2]) : ''); }
      } else { h += esc(t[0]); JSTOK.lastIndex = m.index + 1; }
    }
    else if(m[5]){
      if(JSKW.has(t)) h += span('k-ctl', t);
      else if(/^(true|false|null|undefined|NaN|Infinity)$/.test(t) || JSGLOBALS.has(t)) h += span('k-const', t);
      else if(/^\s*\(/.test(src.slice(JSTOK.lastIndex, JSTOK.lastIndex + 40))) h += span('k-fn', t);
      else h += esc(t);
    } else h += esc(t);
  }
  return h;
}
function hlCSS(src){
  // property names are blue only inside {...}; outside, "a:hover" style selectors stay plain
  let h = '', m, depth = 0, i = 0;
  const re = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b|-?\b\d*\.?\d+(?:px|em|rem|%|vh|vw|vmin|vmax|s|ms|deg|fr|ch)?\b)|(-{0,2}[A-Za-z][\w-]*)|([\s\S])/g;
  while((m = re.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-pre', t);
    else if(m[4]) h += span('k-num', t);
    else if(m[5]){
      const after = src.slice(re.lastIndex, re.lastIndex + 40);
      if(depth > 0 && /^\s*:/.test(after) && !/^\s*::/.test(after)) h += span(t.startsWith('--') ? 'k-const' : 'k-type', t);
      else if(depth > 0 && /^\s*\(/.test(after)) h += span('k-fn', t);
      else if(depth === 0) h += span('k-fn', t);
      else h += esc(t);
    } else { if(t === '{') depth++; else if(t === '}') depth = Math.max(0, depth - 1); h += esc(t); }
  }
  return h;
}

function hlHTML(src){
  let h = '', i = 0, m;
  const tag = /<!--[\s\S]*?(?:-->|$)|<!DOCTYPE[^>]*>?|<\/?[A-Za-z][^>]*>?/gi;
  let rawEnd = null;
  while((m = tag.exec(src)) !== null){
    h += esc(src.slice(i, m.index)); i = tag.lastIndex;
    const t = m[0];
    if(t.startsWith('<!--')){ h += span('k-com', t); continue; }
    if(/^<!DOCTYPE/i.test(t)){ h += span('k-pre', t); continue; }
    const mm = /^<(\/?)([A-Za-z][\w:-]*)([\s\S]*?)(\/?>?)$/.exec(t);
    if(!mm){ h += esc(t); continue; }
    let attrs = '', rest = mm[3], a;
    const ar = /(\s+)([^\s=\/>"']+)(?:(\s*=\s*)("[^"]*"?|'[^']*'?|[^\s"'>]+))?|([\s\S])/g;
    while((a = ar.exec(rest)) !== null){
      if(a[2]) attrs += esc(a[1]) + span('k-fn', a[2]) + (a[3] ? esc(a[3]) + span('k-str', a[4]) : '');
      else attrs += esc(a[0]);
    }
    h += esc('<' + mm[1]) + span('k-ctl', mm[2]) + attrs + esc(mm[4]);
    const name = mm[2].toLowerCase();
    if(!mm[1] && (name === 'script' || name === 'style') && !/\/>$/.test(t)){
      // highlight the embedded code up to the matching close tag
      const close = new RegExp('</' + name + '\\s*>', 'ig'); close.lastIndex = i;
      const c = close.exec(src), end = c ? c.index : src.length;
      const body = src.slice(i, end);
      h += name === 'script' ? hlJS(body) : hlCSS(body);
      i = end; tag.lastIndex = end;
    }
  }
  return h + esc(src.slice(i));
}

const extOf = n => (/\.([A-Za-z0-9]+)$/.exec(n) || [])[1] ? /\.([A-Za-z0-9]+)$/.exec(n)[1].toLowerCase() : '';
const kindOf = n => { const e = extOf(n); return e === 'html' || e === 'htm' ? 'html' : e === 'css' ? 'css' : e === 'jsx' ? 'jsx' : e === 'json' ? 'json' : 'js'; };
function highlight(src){ const k = kindOf(cur); return (k === 'html' ? hlHTML(src) : k === 'css' ? hlCSS(src) : hlJS(src, k === 'jsx' || CFG.jsxInJs && k === 'js')) + '\n '; }

// ---------- project state ----------
const proj = {files: {}, order: []};
let cur = '';
function persist(){ try { sessionStorage.setItem(CFG.key, JSON.stringify({files: proj.files, order: proj.order, cur: cur})); } catch(e){} }
function paint(){ if(cur) proj.files[cur] = code.value; hlc.innerHTML = highlight(code.value); syncScroll(); persist(); }
function syncScroll(){ hlc.style.transform = `translate(${-code.scrollLeft}px, ${-code.scrollTop}px)`; }
code.addEventListener('input', paint);
code.addEventListener('scroll', syncScroll);

// auto-close tags: typing ">" after <tag ...> inserts </tag> (HTML files)
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
code.addEventListener('input', e => {
  if(e.data !== '>' || kindOf(cur) !== 'html') return;
  const s = code.selectionStart, before = code.value.slice(0, s);
  const m = /<([A-Za-z][\w-]*)(?:\s[^<>]*)?>$/.exec(before);
  if(!m || /\/>$/.test(before) || VOID.test(m[1])) return;
  if(code.value.slice(s).startsWith('</' + m[1])) return;
  code.setRangeText('</' + m[1] + '>', s, s, 'start'); paint();
});
code.addEventListener('keydown', e => {
  if(e.key === 'Tab' && !e.defaultPrevented){ e.preventDefault(); code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end'); paint(); }
  else if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); run(); }
  else if(e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.defaultPrevented){
    const s = code.selectionStart, v = code.value, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
    let ind = /^[ \t]*/.exec(line)[0];
    const next = v.slice(s, s + 2);
    const jsx = kindOf(cur) === 'html';
    if(jsx && /<(?![\/!]|input|br|hr|img|meta|link)[A-Za-z][^<>]*[^\/]>$/.test(line) && next === '</'){
      e.preventDefault(); code.setRangeText('\n' + ind + '  \n' + ind, s, code.selectionEnd, 'end'); code.selectionStart = code.selectionEnd = s + 1 + ind.length + 2; paint(); return;
    }
    if(/[{(\[]\s*$/.test(line) || (jsx && /<(?![\/!]|input|br|hr|img|meta|link|source)[A-Za-z][^<>]*[^\/=]>$/.test(line))) ind += '  ';
    e.preventDefault(); code.setRangeText('\n' + ind, s, code.selectionEnd, 'end'); paint();
  }
});

// ---------- tabs ----------
const tabsEl = $('tabs');
function renderTabs(){
  tabsEl.textContent = '';
  proj.order.forEach(n => {
    const b = document.createElement('button');
    b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = n; b.title = n;
    b.setAttribute('aria-selected', String(n === cur)); b.dataset.n = n;
    b.onclick = () => { show(n); code.focus(); };
    tabsEl.appendChild(b);
  });
  const a = tabsEl.querySelector('[aria-selected=true]'); if(a && a.scrollIntoView) a.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function show(n, keep){
  if(cur && !keep && cur in proj.files) proj.files[cur] = code.value;
  cur = n;
  Object.assign(window.EPLANG, CFG.lang[kindOf(n)] || CFG.lang.js);
  code.value = proj.files[n] || ''; code.scrollTop = code.scrollLeft = 0; paint(); renderTabs();
}
function setProject(files, active){
  cur = '';
  proj.files = {}; proj.order = [];
  Object.keys(files).forEach(k => { proj.files[k] = files[k]; proj.order.push(k); });
  show(active && active in proj.files ? active : proj.order[0], true);
}
function goto(file, line, col){
  if(file in proj.files){ show(file); code.focus(); const L = code.value.split('\n'); let p = 0; for(let i = 0; i < Math.min(line - 1, L.length - 1); i++) p += L[i].length + 1; p += Math.min(col ? col - 1 : 0, (L[line - 1] || '').length); code.setSelectionRange(p, p); const lh = parseFloat(getComputedStyle(code).lineHeight) || 20; code.scrollTop = Math.max(0, (line - 4) * lh); syncScroll(); }
}
const validName = n => /^[A-Za-z0-9_\-][A-Za-z0-9_\-.\/]*\.(?:html|css|js)$/i.test(n) && !/\.\.|\/\/|\/$/.test(n);
function template(n){
  const base = n.split('/').pop().replace(/\.[^.]+$/, ''), k = kindOf(n);
  return CFG.template(n, base, k);
}
function doRename(o, n){
  proj.files[o] = code.value;
  const i = proj.order.indexOf(o); proj.order[i] = n; proj.files[n] = proj.files[o]; delete proj.files[o];
  // update references such as href="old.css", src="old.js" or <a href="old.html"> in every file
  const re = new RegExp('(?<![\\w.\\-])' + o.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '(?![\\w\\-])', 'g');
  let changed = 0;
  proj.order.forEach(f => { if(f === n) return; proj.files[f] = proj.files[f].replace(re, () => { changed++; return n; }); });
  cur = n; show(n, true);
  addRow('sys', [document.createTextNode('Renamed ' + o + ' to ' + n + '. ' + (changed ? 'Updated ' + changed + ' reference' + (changed > 1 ? 's' : '') + ' in other files.' : 'No other file referred to it.'))], {});
}

function dlg(opt){
  const ov = document.getElementById('dlg'), t = document.getElementById('dlg-t'), inp = document.getElementById('dlg-i'),
        err = document.getElementById('dlg-e'), ok = document.getElementById('dlg-ok'), no = document.getElementById('dlg-no'), msg = document.getElementById('dlg-m');
  t.textContent = opt.title; msg.textContent = opt.message || ''; msg.hidden = !opt.message;
  inp.hidden = !opt.input; inp.value = opt.value || ''; err.textContent = ''; ok.textContent = opt.ok || 'OK'; ok.className = opt.danger ? 'danger' : 'pri';
  no.hidden = !!opt.noCancel;
  ov.classList.add('on');
  const back = document.activeElement;
  function close(){ ov.classList.remove('on'); ok.onclick = no.onclick = ov.onclick = null; document.removeEventListener('keydown', onKey, true); if(back && back.focus) back.focus({preventScroll:true}); }
  function submit(){
    const v = inp.value.trim();
    if(opt.input){ const e = opt.check ? opt.check(v) : ''; if(e){ err.textContent = e; inp.focus(); return; } }
    close(); if(opt.done) opt.done(v);
  }
  ok.onclick = submit; no.onclick = close;
  ov.onclick = e => { if(e.target === ov) close(); };
  function onKey(e){ if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(); } else if(e.key === 'Enter' && e.target !== no){ e.preventDefault(); e.stopPropagation(); submit(); } }
  document.addEventListener('keydown', onKey, true);
  setTimeout(() => {
    if(opt.input){ inp.focus(); const dot = inp.value.lastIndexOf('.'), sl = inp.value.lastIndexOf('/') + 1; inp.setSelectionRange(opt.value ? sl : 0, opt.value && dot > sl ? dot : inp.value.length); } else ok.focus();
  }, 30);
}
const NAME_HELP = 'Use letters, digits, - _ . and / in the name, and end it with ' + CFG.exts.map(x => '.' + x).join(', ') + '.';
function nameError(n, old){
  if(!n) return 'Type a file name.';
  if(!validName(n)) return NAME_HELP;
  if(n !== old && n in proj.files) return n + ' already exists.';
  return '';
}
function newFile(){
  dlg({title:'New file', message:'Name the file. A folder is fine, for example js/menu.js.', input:true, value:CFG.newDefault, ok:'Create', check:n => nameError(n),
    done:n => { proj.files[n] = template(n); proj.order.push(n); show(n); code.focus(); }});
}
function renameFile(){
  const o = cur;
  dlg({title:'Rename file', message:'Links to ' + o + ' in your other files are updated too.', input:true, value:o, ok:'Rename', check:n => n === o ? '' : nameError(n, o), done:n => { if(n !== o) doRename(o, n); }});
}
function deleteFile(){
  if(proj.order.length < 2){ dlg({title:'Cannot delete', message:'A project needs at least one file.', ok:'OK', noCancel:true}); return; }
  const f = cur;
  dlg({title:'Delete file', message:'Delete ' + f + '? This cannot be undone.', ok:'Delete', danger:true, done:() => {
    const i = proj.order.indexOf(f); proj.order.splice(i, 1); delete proj.files[f];
    const n = proj.order[Math.min(i, proj.order.length - 1)]; cur = ''; show(n, true); }});
}
$('newf').onclick = newFile; $('renf').onclick = renameFile; $('delf').onclick = deleteFile;

// ---------- open / download / zip ----------
function download(name, data, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: type || 'text/plain'})); a.download = name.split('/').pop();
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const CRC = (() => { const t = []; for(let n = 0; n < 256; n++){ let c = n; for(let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b){ let c = 0xFFFFFFFF; for(let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(files){   // "stored" (uncompressed) zip
  const enc = new TextEncoder(), parts = [], cd = []; let off = 0;
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  for(const name in files){
    const nb = enc.encode(name), db = enc.encode(files[name]), crc = crc32(db);
    const head = new Uint8Array([0x50, 0x4b, 3, 4, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0]);
    parts.push(head, nb, db);
    cd.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...u32(off)]), nb);
    off += head.length + nb.length + db.length;
  }
  let cdl = 0; cd.forEach(x => cdl += x.length);
  const n = Object.keys(files).length;
  return new Blob([...parts, ...cd, new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(n), ...u16(n), ...u32(cdl), ...u32(off), 0, 0])], {type: 'application/zip'});
}
$('dl-c').onclick = () => { proj.files[cur] = code.value; download(cur, proj.files[cur]); };
$('dl-all').onclick = () => { proj.files[cur] = code.value; download(CFG.zipName, zip(proj.files), 'application/zip'); };
$('open').onchange = async e => {
  for(const f of e.target.files){
    const n = f.name;
    if(!validName(n)){ addRow('warn', [document.createTextNode('Cannot open ' + n + ': only ' + CFG.exts.map(x => '.' + x).join(' ') + ' files are supported.')], {}); continue; }
    proj.files[cur] = code.value;
    if(!(n in proj.files)) proj.order.push(n);
    proj.files[n] = await f.text(); show(n, true);
  }
  e.target.value = '';
};


// ---------- start-up: pending project from the docs, saved project, or the first example ----------
for(const e of EX){ const o = document.createElement('option'); o.textContent = e.name; $('ex').appendChild(o); }
$('ex').onchange = () => { const e = EX[$('ex').selectedIndex]; stopPage(); setProject(e.files, e.active); clearConsole(); };
(function(){
  let start = null;
  try {
    const pend = sessionStorage.getItem(CFG.pending);
    if(pend){
      sessionStorage.removeItem(CFG.pending); const o = JSON.parse(pend);
      if(o.files) start = o;
      else { const f = {}; f['index.html'] = o.html || ''; if(o.css) f['style.css'] = o.css; if(o.js) f['script.js'] = o.js; start = {files: f, active: 'index.html'}; }
      $('ex').selectedIndex = -1;
    } else { const s = sessionStorage.getItem(CFG.key); if(s){ const o = JSON.parse(s); start = {files: o.order ? o.order.reduce((a, k) => (a[k] = o.files[k], a), {}) : o.files, active: o.cur}; } }
  } catch(e){}
  if(!start || !start.files || !Object.keys(start.files).length) start = EX[0];
  setProject(start.files, start.active);
})();

// ---------- build a page from the project files ----------
const normRef = h => h.replace(/[?#].*$/, '').replace(/^\.\//, '').replace(/^\//, '');
const htmlFiles = () => proj.order.filter(n => kindOf(n) === 'html');
function pickPage(){
  if(kindOf(cur) === 'html') return cur;
  if('index.html' in proj.files) return 'index.html';
  return htmlFiles()[0];
}
function build(name){
  proj.files[cur] = code.value;
  let h = proj.files[name], usedCss = false, usedJs = false;
  h = h.replace(/<link\b[^>]*>/gi, tag => {
    const m = /href\s*=\s*["']?([^"'\s>]+)["']?/i.exec(tag); if(!m) return tag;
    const f = normRef(m[1]);
    if(kindOf(f) === 'css' && f in proj.files && /\.css$/i.test(f)){ usedCss = true; return '<style>\n' + proj.files[f].replace(/<\/style/gi, '<\\/style') + '\n</style>'; }
    return tag;
  });
  h = h.replace(/<script\b[^>]*\bsrc\s*=\s*["']?([^"'\s>]+)["']?[^>]*>\s*<\/script>/gi, (tag, src) => {
    const f = normRef(src);
    if(/\.js$/i.test(f) && f in proj.files){ usedJs = true; return '<script>' + proj.files[f].replace(/<\/script/gi, '<\\/script') + '\n//# sourceURL=' + f + '\n<\/script>'; }
    return tag;
  });
  // pages that link nothing still get style.css / script.js (when they exist), as in a simple one-page project
  if(!usedCss && !/<link\b/i.test(h)){ if('style.css' in proj.files && proj.files['style.css'].trim() && name !== 'style.css'){ const t = '<style>\n' + proj.files['style.css'] + '\n</style>'; h = /<\/head>/i.test(h) ? h.replace(/<\/head>/i, () => t + '\n</head>') : t + '\n' + h; } }
  if(!usedJs && !/<script\b[^>]*\bsrc\b/i.test(h)){ if('script.js' in proj.files && proj.files['script.js'].trim()){ const t = '<script>' + proj.files['script.js'].replace(/<\/script/gi, '<\\/script') + '\n//# sourceURL=script.js\n<\/script>'; h = /<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => t + '\n</body>') : h + '\n' + t; } }
  return h;
}
const NAV = '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(!h||/^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(h))return;e.preventDefault();parent.postMessage({web:1,k:"nav",href:h},"*")},true);<\/script>';
function withBoot(h){ const b = BOOT + NAV; return /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + b) : b + h; }
function showPage(name){
  page = name;
  frame.srcdoc = withBoot(build(name));
}

// ---------- run / close / stop ----------
function run(){
  if(!$('keep').checked) clearConsole();
  const name = pickPage();
  if(!name){ addRow('error', [document.createTextNode('There is no HTML file to run. Add one with + File (for example index.html).')], {}); return; }
  addRow('sys', [document.createTextNode('--- run at ' + new Date().toLocaleTimeString() + ' (' + name + ') ---')], {});
  showPage(name);
  alive = true; setCmdState();
  overlay.classList.add('on'); frame.focus();
}
function closeRun(){ overlay.classList.remove('on'); try { code.focus({preventScroll: true}); } catch(e){} }   // the page keeps running; Stop ends it
function stopPage(){ frame.srcdoc = ''; alive = false; overlay.classList.remove('on'); setCmdState(); }
$('run').onclick = run;
$('close-run').onclick = closeRun;
$('stop').onclick = () => { if(alive) addRow('sys', [document.createTextNode('--- page stopped ---')], {}); stopPage(); };
$('clear').onclick = clearConsole;
document.addEventListener('keydown', e => { if(e.key === 'Escape' && overlay.classList.contains('on')) closeRun(); });
window.addEventListener('message', e => {
  const d = e.data;
  if(!d || !d.web || e.source !== frame.contentWindow) return;
  if(d.k === 'close'){ closeRun(); return; }
  if(d.k === 'nav'){
    const f = normRef(d.href);
    if(f in proj.files && kindOf(f) === 'html'){ addRow('sys', [document.createTextNode('--- opened ' + f + ' ---')], {}); showPage(f); }
    else addRow('warn', [document.createTextNode('The link "' + d.href + '" does not match an HTML file in the project (files: ' + htmlFiles().join(', ') + ').')], {});
    return;
  }
  handleMsg(d);
});
$('dl-page').onclick = () => { const n = pickPage(); if(!n){ dlg({title:'No page', message:'There is no HTML file in the project.', noCancel:true}); return; } download('page.html', build(n), 'text/html'); };
setCmdState();

;(function(){var t=document.getElementById('tabs');if(t)t.addEventListener('wheel',function(e){if(e.deltaY&&!e.deltaX){t.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});})();
