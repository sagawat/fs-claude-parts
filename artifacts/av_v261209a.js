/* fs-claude-parts artifacts v261209a: 共通部品 inlinetable の IT を包む形に作り直した（選べる表の統一の型。inlinetable の README 0.）。列は チェック 18・番号 30（A1・A2…）・仕分け 105（残す・控えを残して削除・控えなしで削除・相談）・名前 1fr（2行目に薄い字でメモと最終更新）・GD控え 255（右端。2行目に種別・サイズ・最終更新・照合の結果）。見立ての札の列はやめ、見立てを仕分けのボタンの淡い色で示す（残す→残す、消す候補→控えが照合 ok なら控えなしで削除・なければ控えを残して削除、不明→設定 unk〔既定 相談。'' で淡い色なし〕）。k の行は初めから残すを選ぶ。チェック・まとめての仕分け・凡例・申し送り・メモの欄・送る文の形はほかの選べる表と同じ。行のデータの渡し方（D・a・g・v・k）は v261208a のまま。IT（it_v261209b 以降）と一緒に読み込む。決まりは artifacts/README.md */
function AV(o){
if(typeof IT!=='function')return setTimeout(function(){AV(o)},100);
var id=(typeof o.el==='string'?o.el.replace(/^#/,''):'')||'av',el=document.getElementById(id);
if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el)}
var P='div#'+id;
if(!document.getElementById('av-css-'+id)){var s=document.createElement('style');s.id='av-css-'+id;s.textContent=
P+' .rw,'+P+' .hd{grid-template-columns:18px 30px 105px minmax(0,1fr) 255px;grid-template-areas:"c n s t m";align-items:start}\n'+
P+' .c-c{padding-top:5px}'+P+' .c-n{line-height:24px}\n'+
P+' .c-t{line-height:1.4;overflow-wrap:anywhere}'+P+' .c-t a{color:var(--text-primary)!important;text-decoration:none!important}'+P+' .c-t a:hover{text-decoration:underline!important}\n'+
P+' .s2{display:block;font-size:11px;color:var(--text-secondary);margin-top:1px}\n'+
P+' .c-m{font-size:12px;line-height:1.4;color:var(--text-secondary);overflow-wrap:anywhere}'+P+' .c-m a{color:var(--text-secondary)!important}'+P+' .gi+.gi{margin-top:6px}\n'+
P+' .r-ok{color:var(--text-success)}'+P+' .r-ng{color:var(--text-warning)}\n'+
'@media (max-width:560px){'+P+' .rw{grid-template-columns:22px 34px minmax(0,1fr) auto;grid-template-areas:"c n . s" ". t t t" ". m m m"}}';
document.head.appendChild(s)}
var A='https://claude.ai/artifact/',RS={ok:'<span class="r-ok">控えらしい</span>',ng:'<span class="r-ng">版が違う</span>'};
var esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};
var kb=function(b){return b?(Math.round(b/100)/10).toLocaleString('ja-JP',{minimumFractionDigits:1})+' KB':''};
var N=0,secs=(o.D||[]).map(function(d,j){return {id:'o'+j,name:d.name,rows:(d.rows||[]).map(function(r){N++;var a=r.a||[];return ['A'+N,a[0],a[1],a[2],a[3],r.g||[],r.v||'',r.k?1:0]})}});
var unk=o.unk===undefined?'q':o.unk;
var hn=function(r){if(r.v==='残す')return 'k';if(r.v==='消す候補')return r.g.some(function(x){return x[5]==='ok'})?'d':'a';if(r.v==='不明')return unk;return ''};
var q={key:o.key||'av',title:o.title||'アーティファクト一覧',el:id,f:['no','t','aid','up','me','g','v','kk'],secs:secs,hn:hn,
prep:function(r){if(r.kk)r.st='k'},
btns:o.btns||[{c:'k',l:'残す',i:'ti-pin',col:'g'},{c:'a',l:'控えを残して削除',s:'控えあり削除',i:'ti-archive',col:'y'},{c:'d',l:'控えなしで削除',s:'控えなし削除',i:'ti-trash',col:'r'},{c:'q',l:'相談',i:'ti-message-circle',col:'a'}],
cols:[{a:'c'},{a:'n',h:'番号',v:function(r){return r.no}},{a:'s',h:'仕分け'},
{a:'t',h:'名前',v:function(r){return '<a href="'+A+esc(r.aid)+'">'+esc(r.t)+'</a><span class="s2">'+[r.me,r.up].filter(Boolean).map(esc).join('・')+'</span>'}},
{a:'m',h:'GD控え',v:function(r){if(!r.g.length)return '<span class="k">GD控え：</span>なし';return '<span class="k">GD控え：</span>'+r.g.map(function(x){return '<div class="gi">'+(x[1]?'<a href="'+esc(x[1])+'">'+esc(x[0])+'</a>':esc(x[0]))+'<span class="s2">'+[x[2],kb(x[3]),x[4]].filter(Boolean).map(esc).join('・')+(x[5]?'・'+(RS[x[5]]||esc(x[5])):'')+'</span></div>'}).join('')}}],
item:function(r){return r.no+' '+r.t}};
['memo','unsel','extra','lg','ord','lock','sub','ex','unit','off','tg','tgl'].forEach(function(k){if(o[k]!==undefined)q[k]=o[k]});
IT(q)}
