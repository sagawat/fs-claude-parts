/* fs-claude-parts hp hp_v261209a: 合図のボタン（表の略号 hp。選べる表の呼び名と略号。inlinetable の README 0.）。仕分けて送る表ではなく、押すとその合図の字だけを sendPrompt で送るボタンの並び。2つの使い方がある。①文末のボタン：HP() または HP({R:[…]}) で1段（見出しなし。既定は dd 済んだ・cd カードで・nx 次の候補）。②合図 hp：HP({R:[…],S:[…]}) でレギュラー・サブの2段（見出しつき）。ボタンは上に合図（等幅）、下に短い意味。見た目と動きは cl-inlinetable-sign の雛形と同じ。inlinetable の部品は要らない（単独で読み込む）。決まりは hp/README.md */
function HP(o){
o=o||{};
var id=(typeof o.el==='string'?o.el.replace(/^#/,''):'')||'hp',el=document.getElementById(id);
if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el)}
var R=o.R||[['dd','済んだ'],['cd','カードで'],['nx','次の候補']],S=o.S||null;
var esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};
var hd=function(t,mt){return '<p style="font-size:13px;color:var(--text-secondary);margin:'+mt+' 0 8px">'+t+'</p>'};
var row=function(k){return '<div data-hp="'+k+'" style="display:flex;flex-wrap:wrap;gap:8px"></div>'};
el.innerHTML='<h2 class="sr-only">'+esc(o.sr||(S?'合図のボタン。レギュラーとサブの合図を並べ、押すとその合図がチャットに送られる。':'合図のボタン。押すとその合図がチャットに送られる。'))+'</h2>'+
'<div style="padding:0.5rem 0">'+(S?hd('レギュラー','0')+row('r')+hd('サブ','14px')+row('s'):row('r'))+'</div>';
var mk=function(k,a){var box=el.querySelector('[data-hp="'+k+'"]');(a||[]).forEach(function(x){var b=document.createElement('button');b.type='button';
b.style.cssText='display:flex;flex-direction:column;align-items:center;min-width:76px;padding:6px 10px';
b.innerHTML='<span style="font-family:var(--font-mono);font-size:15px;font-weight:500">'+esc(x[0])+'</span><span style="font-size:11px;color:var(--text-secondary)">'+esc(x[1])+'</span>';
b.title=x[0]+'：'+x[1];b.onclick=function(){if(typeof sendPrompt==='function')sendPrompt(x[0])};box.appendChild(b)})};
mk('r',R);if(S)mk('s',S)}
