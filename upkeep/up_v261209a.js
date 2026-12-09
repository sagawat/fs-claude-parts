/* fs-claude-parts upkeep up_v261209a: 表の略号を up に改め（選べる表の呼び名と略号。inlinetable の README 0.）、ut_v261209a を写して改名した。関数は UP（前の UT も同じものとして残すので、ut_ の雛形の呼び方のままでも動く）。KEY の既定は up、題の既定は「実施項目一覧」（月末処理・随時処理の題は呼ぶ側で渡す：「実施項目一覧（N月 月末処理）」「実施項目一覧（随時処理）」）。CSS の id は up-css-。形・列・札・ボタンは ut_v261209a と同じ。前の版の説明は ut_v261209a.js の頭にある。決まりは upkeep/README.md */
function UP(o){
if(typeof IT!=='function')return setTimeout(function(){UP(o)},100);
var id=(typeof o.el==='string'?o.el.replace(/^#/,''):'')||'tk',el=document.getElementById(id);
if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el)}
var P='#'+id;
if(!document.getElementById('up-css-'+id)){var s=document.createElement('style');s.id='up-css-'+id;s.textContent=
P+' .rw,'+P+' .hd{grid-template-columns:18px 34px 86px 44px minmax(0,1fr) 255px;grid-template-areas:"c n s u t m"}\n'+
P+' .c-t{overflow-wrap:anywhere;line-height:1.4}'+P+' .c-m{color:var(--text-secondary);font-size:12px;line-height:1.4;overflow-wrap:anywhere}\n'+
P+' .sb{margin-left:162px}'+P+' .fw{display:inline-flex;flex:none;width:44px}\n'+
P+'{--doc:#0C447C;--docb:#B5D4F4;--skc:#0C447C;--skl:#378ADD;--ok:#27500A;--okb:#C0DD97;--gi:#5F5E5A;--gb:#E6E4DD}\n'+
P+'.dk{--doc:#B5D4F4;--docb:#0C447C;--skc:#85B7EB;--skl:#378ADD;--ok:#C0DD97;--okb:#27500A;--gi:#B4B2A9;--gb:#3A3A38}\n'+
P+' .pl{display:inline-block;width:3.4em;text-align:center;font-size:11px;line-height:1.6;border-radius:4px;font-weight:400;box-sizing:border-box}\n'+
P+' .pd{color:var(--doc);background:var(--docb)}'+P+' .pm{color:var(--ok);background:var(--okb)}'+P+' .pn{color:var(--gi);background:var(--gb)}'+P+' .ps{color:var(--skc);background:transparent;box-shadow:inset 0 0 0 1px var(--skl)}\n'+
P+' .fb{display:inline-block;width:3.4em;text-align:center;font-size:11px;line-height:1.6;border-radius:4px;box-sizing:border-box}\n'+
P+' .fh{box-shadow:inset 0 0 0 1px var(--border-stronger);color:var(--text-primary)}'+P+' .fk{color:var(--text-secondary)}\n'+
P+' .st{display:inline-flex;align-items:center;white-space:nowrap}\n'+
P+' .dn{color:var(--text-secondary)}\n'+
'@media (max-width:560px){'+P+' .rw{grid-template-columns:22px 40px 44px minmax(0,1fr) auto;grid-template-areas:"c n u . s" ". t t t t" ". m m m m"}'+P+' .c-s{justify-self:end}'+P+' .sb{margin-left:22px}}';
document.head.appendChild(s)}
var chk=function(){var dk=o.theme==='dark'?true:o.theme==='light'?false:UP.dark(el);if(dk)el.classList.add('dk');else el.classList.remove('dk');el.setAttribute('data-up-mode',dk?'dark':'light')};chk();
if(!o.theme){setTimeout(chk,600);setTimeout(chk,2000);try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',chk)}catch(e){}}
var F=function(v){return v==='必須'?'<span class="fb fh">必須</span>':'<span class="fb fk">'+(v||'確認')+'</span>'};
var S=function(v){var k=String(v||'未').split(' ')[0],c=k==='済'?'pd':k==='省略'?'ps':k==='仕掛'?'pm':'pn';return '<span class="st"><span class="pl '+c+'">'+k+'</span></span>'};
var SB=function(r){return '<span class="fw">'+F(r.fd)+'</span>'+(r.pj||r.th?IT.chip(r.pj||'',r.th||'',r.ur):'')+(r.lp?'<span class="dt">'+r.lp+' に実施</span>':'')+(o.sub?o.sub(r):'')};
var done=function(r){return /^(済|省略)/.test(r.js||'')};
var q={key:o.key||'up',title:o.title||'実施項目一覧',el:id,f:['no','t','fd','js','m','pj','th','lp','ur'],sub:SB,
btns:o.btns||[{c:'x',l:'実行',i:'ti-check',col:'g'},{c:'h',l:'保留',i:'ti-clock-pause',col:'y'},{c:'d',l:'省略',i:'ti-player-skip-forward',col:'r'}],
cols:[{a:'c'},{a:'n',h:'番号',v:function(r){return r.no}},{a:'s',h:'仕分け'},{a:'u',h:'実施状況',v:function(r){return S(r.js)}},{a:'t',h:'項目',v:function(r){return done(r)?'<span class="dn">'+r.t+'</span>':r.t}},{a:'m',h:'説明',v:function(r){return '<span class="k">説明：</span>'+r.m}}],
secs:o.secs};
['memo','item','unsel','extra','lg','ord','prep','lock','tg','tgl','hn','ex','bulk','unit','off'].forEach(function(k){if(o[k]!==undefined)q[k]=o[k]});
IT(q)}
UP.dark=function(el){
try{var p=document.createElement('span');p.style.color='var(--text-primary)';el.appendChild(p);var c=getComputedStyle(p).color;p.remove();
if(c){var x=document.createElement('canvas');x.width=x.height=1;var g=x.getContext('2d');g.fillStyle='rgba(1,2,3,0)';g.fillStyle=c;if(g.fillStyle!=='rgba(1, 2, 3, 0)'){g.fillRect(0,0,1,1);var d=g.getImageData(0,0,1,1).data;if(d[3]>0)return (d[0]+d[1]+d[2])/3>140}}}catch(e){}
var m=(document.documentElement.getAttribute('data-mode')||document.body.getAttribute('data-mode')||'').toLowerCase();if(m)return m==='dark';
return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
var UT=UP;
