/* fs-claude-parts upkeep v261208a: v261201b の、IT へそのまま渡す設定に memo を足した（inlinetable の it_v261208a と一緒に読み込むと、申し送り・メモの欄が既定で出る。消すときは memo:false）。前の版の説明： v261201a の暗い画面の見分けを直した（--text-primary をその場の要素で解かせ、色の形式によらず canvas で RGB にして明るさを見る。解けないときは data-mode・prefers-color-scheme）。見分けた結果は外枠の data-ut-mode に残す。upkeep の実施項目の表（月末処理・随時処理などの固定の項目を、実施状況と要否のピルつきで出す選べる表）。inlinetable の IT を包み、列・ボタン・ピル・暗い画面の見分けを決めて出す。決まりは upkeep/README.md */
function UT(o){
if(typeof IT!=='function')return setTimeout(function(){UT(o)},100);
var id=(typeof o.el==='string'?o.el.replace(/^#/,''):'')||'tk',el=document.getElementById(id);
if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el)}
var P='#'+id;
if(!document.getElementById('ut-css-'+id)){var s=document.createElement('style');s.id='ut-css-'+id;s.textContent=
P+' .rw,'+P+' .hd{grid-template-columns:18px 34px 86px 96px 40px minmax(0,1fr) 300px;grid-template-areas:"c n s u p t m"}\n'+
P+' .c-t{overflow-wrap:anywhere;line-height:1.4}'+P+' .c-m{color:var(--text-secondary);font-size:12px;line-height:1.4;overflow-wrap:anywhere}\n'+
P+' .sb{margin-left:52px}\n'+
P+'{--doc:#0C447C;--docb:#B5D4F4;--skc:#0C447C;--skl:#378ADD;--ok:#27500A;--okb:#C0DD97;--gi:#5F5E5A;--gb:#E6E4DD}\n'+
P+'.dk{--doc:#B5D4F4;--docb:#0C447C;--skc:#85B7EB;--skl:#378ADD;--ok:#C0DD97;--okb:#27500A;--gi:#B4B2A9;--gb:#3A3A38}\n'+
P+' .pl{display:inline-block;width:48px;text-align:center;font-size:11px;line-height:1.6;border-radius:999px;font-weight:400}\n'+
P+' .pd{color:var(--doc);background:var(--docb)}'+P+' .pm{color:var(--ok);background:var(--okb)}'+P+' .pn{color:var(--gi);background:var(--gb)}'+P+' .ps{color:var(--skc);background:transparent;box-shadow:inset 0 0 0 1px var(--skl)}\n'+
P+' .fb{display:inline-block;width:3.4em;text-align:center;font-size:11px;line-height:1.6;border-radius:4px;box-sizing:border-box}\n'+
P+' .fh{box-shadow:inset 0 0 0 1px var(--border-stronger);color:var(--text-primary)}'+P+' .fk{color:var(--text-secondary)}\n'+
P+' .st{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}'+P+' .dt2{font-size:11px;color:var(--text-secondary)}\n'+
P+' .dn{color:var(--text-secondary)}\n'+
'@media (max-width:560px){'+P+' .rw{grid-template-columns:22px 40px 96px 44px minmax(0,1fr);grid-template-areas:"c n u p s" ". t t t t" ". m m m m"}'+P+' .c-s{justify-self:end}'+P+' .sb{margin-left:22px}}';
document.head.appendChild(s)}
var chk=function(){var dk=o.theme==='dark'?true:o.theme==='light'?false:UT.dark(el);if(dk)el.classList.add('dk');else el.classList.remove('dk');el.setAttribute('data-ut-mode',dk?'dark':'light')};chk();
if(!o.theme){setTimeout(chk,600);setTimeout(chk,2000);try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',chk)}catch(e){}}
var F=function(v){return v==='必須'?'<span class="fb fh">必須</span>':'<span class="fb fk">'+(v||'確認')+'</span>'};
var S=function(v){var a=String(v||'未').split(' '),k=a[0],dt=a[1],c=k==='済'?'pd':k==='省略'?'ps':k==='仕掛'?'pm':'pn';return '<span class="st"><span class="pl '+c+'">'+k+'</span>'+(dt?'<span class="dt2">'+dt+'</span>':'')+'</span>'};
var done=function(r){return /^(済|省略)/.test(r.js||'')};
var q={key:o.key,title:o.title,el:id,f:['no','t','fd','js','m'],
btns:o.btns||[{c:'x',l:'実行',i:'ti-check',col:'g'},{c:'h',l:'保留',i:'ti-clock-pause',col:'y'},{c:'d',l:'省略',i:'ti-player-skip-forward',col:'r'}],
cols:[{a:'c'},{a:'n',h:'番号',v:function(r){return r.no}},{a:'s',h:'仕分け'},{a:'u',h:'実施状況',v:function(r){return S(r.js)}},{a:'p',h:'要否',v:function(r){return F(r.fd)}},{a:'t',h:'項目',v:function(r){return done(r)?'<span class="dn">'+r.t+'</span>':r.t}},{a:'m',h:'説明',v:function(r){return '<span class="k">説明：</span>'+r.m}}],
secs:o.secs};
['memo','item','unsel','extra','lg','ord','prep','lock','tg','tgl','sub','hn','ex','bulk','unit','off'].forEach(function(k){if(o[k]!==undefined)q[k]=o[k]});
IT(q)}
UT.dark=function(el){
try{var p=document.createElement('span');p.style.color='var(--text-primary)';el.appendChild(p);var c=getComputedStyle(p).color;p.remove();
if(c){var x=document.createElement('canvas');x.width=x.height=1;var g=x.getContext('2d');g.fillStyle='rgba(1,2,3,0)';g.fillStyle=c;if(g.fillStyle!=='rgba(1, 2, 3, 0)'){g.fillRect(0,0,1,1);var d=g.getImageData(0,0,1,1).data;if(d[3]>0)return (d[0]+d[1]+d[2])/3>140}}}catch(e){}
var m=(document.documentElement.getAttribute('data-mode')||document.body.getAttribute('data-mode')||'').toLowerCase();if(m)return m==='dark';
return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
