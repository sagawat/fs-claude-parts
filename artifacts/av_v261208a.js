/* fs-claude-parts artifacts v261208a: v261201b の表の下の送る所に、選べる表（inlinetable の it_v261208a）と同じ申し送り・メモの欄を足した（既定で出す。消すときは memo:false。チェックの列がないので、メモはいつも全体へのメモとして送る文の2行目に付く。書きかけはブラウザの記憶〔key または av の _memo〕に置き、送ったら空にする）。前の版の説明： v261201a の表の下の送る所を、選べる表（inlinetable）の形にそろえた（薄い灰色の地の枠、右に濃い地の「仕分けを送る ↗」、2段目に件数。何も変えずに押すと「それでも送る」を出す。送ったら「送信済み」）。artifacts の見直しの表（持ち主ごとに 名前・GD控え・見立て・判断 を並べ、判断を選んでまとめて送る）。cl-artifacts 10. の雛形から移した。色は CSS の変数で書くので、明るい画面・暗い画面とも自動で切り替わる。決まりは artifacts/README.md */
function AV(o){
var id=(typeof o.el==='string'?o.el.replace(/^#/,''):'')||'av',el=document.getElementById(id);
if(!el){el=document.createElement('div');el.id=id;document.body.appendChild(el)}
var P='#'+id;
if(!document.getElementById('av-css-'+id)){var s=document.createElement('style');s.id='av-css-'+id;s.textContent=[
P+' .sec{font-size:12px;font-weight:500;color:var(--text-secondary);margin:14px 0 2px}',
P+' .av{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}',
P+' .av th{font-size:11px;font-weight:400;color:var(--text-muted);text-align:left;padding:4px 6px;vertical-align:bottom;border-bottom:0.5px solid var(--border)}',
P+' .av td{padding:6px;border-bottom:0.5px solid var(--border);vertical-align:top;line-height:1.45;overflow-wrap:anywhere}',
P+' .av a{color:var(--text-accent);text-decoration:none}',
P+' .memo{display:block;color:var(--text-secondary);font-size:11px;margin-top:1px}',
P+' .gi+.gi{margin-top:6px}',
P+' .r-ok{color:var(--text-success)}'+P+' .r-ng{color:var(--text-warning)}',
P+' .b{display:inline-block;width:5.4em;text-align:center;font-size:12px;padding:2px 0;border-radius:var(--radius)}',
P+' .s-keep{background:var(--bg-success);color:var(--text-success)}'+P+' .s-del{background:var(--bg-warning);color:var(--text-warning)}'+P+' .s-unk{background:var(--bg-neutral);color:var(--text-secondary)}',
P+' .ib{display:inline-flex;gap:3px}',
P+' .ib button{width:24px!important;height:24px!important;min-width:0!important;padding:0!important;display:inline-flex;align-items:center;justify-content:center;border:0.5px solid var(--border);color:var(--text-muted);background:transparent;border-radius:6px}',
P+' .ib button i{font-size:14px}',
P+' .ib button.on{color:#fff!important}',
P+' .ib button.on.k{background:var(--text-success)!important;border-color:var(--text-success)!important}',
P+' .ib button.on.a{background:var(--text-warning)!important;border-color:var(--text-warning)!important}',
P+' .ib button.on.d{background:var(--text-danger)!important;border-color:var(--text-danger)!important}',
P+' .ib button.on.q{background:var(--text-accent)!important;border-color:var(--text-accent)!important}',
P+' .foot{display:block;background:color-mix(in srgb,var(--bg-neutral) 60%,transparent);border-radius:var(--radius);padding:8px 10px;margin-top:12px;font-size:12px;color:var(--text-primary)}',
P+' .fl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+P+' .fl .sp{flex:1}'+P+' .fc{margin-top:6px;color:var(--text-secondary)}',
P+' .foot button{flex:none!important;width:auto!important;white-space:nowrap!important;height:26px!important;padding:0 10px!important;font-size:12px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;box-sizing:border-box!important;background:var(--surface-2)!important;border:0.5px solid var(--border-strong)!important;color:var(--text-primary)!important}',
P+' .foot button[data-send]{background:var(--fill-primary)!important;color:var(--on-primary)!important;border-color:transparent!important}',
P+' .fl.fm{align-items:flex-start}',
P+' .foot textarea.mm{flex:1 1 200px!important;min-width:0!important;min-height:0!important;width:auto!important;height:26px;max-height:116px!important;overflow-y:auto;padding:3px 8px!important;font:inherit!important;font-size:12px!important;line-height:18px!important;box-sizing:border-box!important;background:var(--surface-2)!important;border:0.5px solid var(--border-strong)!important;color:var(--text-primary)!important;border-radius:6px!important;margin:0!important;resize:none!important;display:block}',
P+' .foot textarea.mm:focus{outline:2px solid var(--fill-accent)!important;outline-offset:0!important}'+P+' .mh{color:var(--text-accent)}',
'@media (max-width:560px){'+P+' .foot textarea.mm{flex-basis:100%!important;order:3;height:32px;max-height:140px!important;font-size:16px!important;line-height:22px!important}}',
P+' .warn{color:var(--text-danger);font-size:12px}'+P+' .sent{color:var(--text-success)}',
'@media (max-width:560px){'+P+' .av colgroup,'+P+' .av thead{display:none}'+P+' .av,'+P+' .av tbody{display:block}'+P+' .av tr{display:grid;grid-template-columns:auto 1fr;gap:4px 8px;border-bottom:0.5px solid var(--border);padding:8px 0}'+P+' .av tr.sr{display:block;border:0;padding:0}'+P+' .av td{display:block;border:0;padding:0}'+P+' .av td.c1,'+P+' .av td.c2{grid-column:1/3}'+P+" .av td.c2::before{content:'控え';color:var(--text-muted);font-size:11px;margin-right:6px}"+P+' .av td.c3{align-self:center}'+P+' .av td.c4{justify-self:end}'+P+' .ib button{width:32px!important;height:28px!important}}'
].join('\n');document.head.appendChild(s)}
var A='https://claude.ai/artifact/',D=o.D||[];
var RS={ok:'<span class="r-ok">控えらしい</span>',ng:'<span class="r-ng">版が違う</span>'};
var L={k:'残す',a:'控えを残して削除',d:'控えなしで削除',q:'相談'},IC={k:'ti-pin',a:'ti-archive',d:'ti-trash',q:'ti-message-circle'},BC=['k','a','d','q'];
var VS={'残す':'s-keep','消す候補':'s-del','不明':'s-unk'};
var R=[];D.forEach(function(s){s.rows.forEach(function(r){R.push(r)})});
var st=R.map(function(r){return r.k?'k':''}),st0=st.join('|'),warn=false,sent=false;
if(o.memo===undefined)o.memo=true;var MK=(o.key||'av')+'_memo',mt='';try{mt=localStorage.getItem(MK)||''}catch(e){}
function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function mh(){return o.memo&&mt.trim()?'→ 全体へのメモとして付きます':''}
function gr(t){if(!t)return;var sm=window.innerWidth<=560,b=sm?32:26;t.style.height=b+'px';if(t.value)t.style.height=Math.min(Math.max(t.scrollHeight+1,b),sm?140:116)+'px'}
function kb(n){return (n/1000).toFixed(1)+'KB'}
function render(){var h='<table class="av"><colgroup><col style="width:34%"><col style="width:40%"><col style="width:12%"><col style="width:14%"></colgroup><thead><tr><th>名前</th><th>GD控え</th><th>見立て</th><th>判断</th></tr></thead><tbody>';
var i=0;D.forEach(function(sec){h+='<tr class="sr"><td colspan="4" style="border:0;padding:0"><div class="sec">'+sec.name+'</div></td></tr>';
sec.rows.forEach(function(r){var a=r.a,am=[a[3],a[2]].filter(Boolean).join('・');
var g=r.g&&r.g.length?r.g.map(function(x){return '<div class="gi"><a href="'+x[1]+'">'+x[0]+'</a><span class="memo">'+[x[2],kb(x[3]),x[4],RS[x[5]]||x[5]].filter(Boolean).join('・')+'</span></div>'}).join(''):'なし';
h+='<tr><td class="c1"><a href="'+A+a[1]+'">'+a[0]+'</a><span class="memo">'+am+'</span></td><td class="c2">'+g+'</td><td class="c3"><span class="b '+(VS[r.v]||'s-unk')+'">'+r.v+'</span></td><td class="c4"><span class="ib">'+BC.map(function(c){return '<button class="'+c+(st[i]===c?' on':'')+'" data-i="'+i+'" data-c="'+c+'" title="'+L[c]+'" aria-label="'+L[c]+'"><i class="ti '+IC[c]+'" aria-hidden="true"></i></button>'}).join('')+'</span></td></tr>';i++})});
function n(c){return st.filter(function(s){return s===c}).length}
var bt=sent?'<span class="sent"><i class="ti ti-check" aria-hidden="true"></i> 送信済み</span>':(warn?'<span class="warn">行の 残す・控えあり削除・控えなし削除・相談 で仕分けてください</span><button data-send="2">それでも送る ↗</button>':'<button data-send="1">仕分けを送る ↗</button>');
var fm=o.memo&&!sent;el.innerHTML=h+'</tbody></table><div class="foot"><div class="fl'+(fm?' fm':'')+'">'+(fm?'<textarea class="mm" rows="1" placeholder="'+(typeof o.memo==='string'?esc(o.memo):'申し送り・メモ（全体に付く）')+'" aria-label="申し送り・メモ">'+esc(mt)+'</textarea>':'<span class="sp"></span>')+bt+'</div><div class="fc">残す '+n('k')+'・控えあり削除 '+n('a')+'・控えなし削除 '+n('d')+'・相談 '+n('q')+'・未選択 '+n('')+(o.memo?' <span class="mh">'+mh()+'</span>':'')+'</div></div>';if(fm)requestAnimationFrame(function(){gr(el.querySelector('textarea.mm'))})}
el.addEventListener('input',function(e){if(!e.target.classList.contains('mm'))return;mt=e.target.value;gr(e.target);try{if(mt)localStorage.setItem(MK,mt);else localStorage.removeItem(MK)}catch(x){}warn=false;var x=el.querySelector('.mh');if(x)x.textContent=mh()});
el.addEventListener('click',function(e){var t=e.target.closest('[data-c],[data-send]');if(!t)return;
if(t.dataset.send){if(t.dataset.send==='1'&&st.join('|')===st0&&!(o.memo&&mt.trim())){warn=true;render();return}var g={k:[],a:[],d:[],q:[],'':[]};st.forEach(function(s,i){g[s].push(R[i].a[0])});
sendPrompt('artifacts の見直し（'+R.length+'件）：残す＝'+(g.k.join('、')||'なし')+'／控えを残して削除＝'+(g.a.join('、')||'なし')+'／控えなしで削除＝'+(g.d.join('、')||'なし')+'／相談＝'+(g.q.join('、')||'なし')+'／未選択＝'+(g[''].join('、')||'なし')+(o.memo&&mt.trim()?'\nメモ（全体）：'+mt.trim():''));if(o.memo){mt='';try{localStorage.removeItem(MK)}catch(x){}}sent=true;warn=false;render();return}
var i=+t.dataset.i,c=t.dataset.c;st[i]=st[i]===c?'':c;warn=false;sent=false;render()});
render();
}
