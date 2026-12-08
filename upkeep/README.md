# upkeep：実施項目の表

upkeep（定常の記帳・処理）の実施項目を、実施状況と要否のピルつきの選べる表で出す部品。inlinetable の `IT` を包み、列・仕分けのボタン・ピル・暗い画面の見分けを決めて出す。どの項目を出すか・実施状況の読み方・仕分けを受けたあとは、各 upkeep のスキル（c03-book-upkeep の 1-2. など）に従う。共通の見た目と動き（仕分け・送る文・記憶）は inlinetable の決まり（リポジトリの README）のまま。

今の版：`upkeep/ut_v261208a.js`（inlinetable の部品と一緒に読み込む。inlinetable の版は cl-inlinetable 0. の読み込みの1行に合わせる）

```html
<h2 class="sr-only">（表の中身の1文）</h2>
<div id="tk"></div>
<script src="https://cdn.jsdelivr.net/gh/sagawat/fs-claude-parts@main/inlinetable/it_v261208b.js"></script>
<script src="https://cdn.jsdelivr.net/gh/sagawat/fs-claude-parts@main/upkeep/ut_v261208a.js"></script>
<script>
(function g(){if(typeof UT!=='function')return setTimeout(g,100);
UT({key:'u_book-upkeep_N_ul1',title:'月末処理（N月分）',secs:[
{id:'p',name:'P 共通｜準備',rows:[['P1','全口座の同期','必須','仕掛 11/28','freeeの全口座を同期する']]}]})})();
</script>
```

## 1. 渡すもの

`UT(o)`。`o` の項目：

| 項目 | 中身 |
|---|---|
| `key`・`title` | `IT` と同じ（記憶の KEY と表の題） |
| `secs` | 段の並び `{id, name, rows}`。`rows` の1行は `[番号, 項目, 要否, 実施状況, 説明]` |
| `el` | 描く先の id（省くと `tk`）。1つの返答に表を2つ出すときは分ける |
| `btns` | 仕分けのボタン（省くと 実行・保留・省略） |
| `theme` | `light`／`dark` で固定（見本を並べるときだけ。ふだんは省いて自動） |
| `memo` | 申し送り・メモの欄（inlinetable の 6-4.）。it_v261208a と読み込むと既定で出る。消すときは `false`（v261208a から） |
| そのほか | `item`・`unsel`・`extra`・`prep`・`lock` など、`IT` の設定の項目はそのまま渡る（inlinetable の 11.） |

- 要否は `必須`（枠つき）と `確認`（字だけ）。
- 実施状況は `済 11/28`・`仕掛 11/25`・`保留 11/26`・`省略 11/26`・`未` の形（状態と M/D を半角の空白で区切る）。
- 列はチェック／番号／仕分け／実施状況／要否／項目／説明。済と省略の行は項目の字を薄くする。済でも仕分けのボタンは押せる。
- 行の各要素の名前は `no`・`t`・`fd`・`js`・`m`（部品が決める。inlinetable の 11. の使えない名前は使っていない）。

## 2. ピルの色

暗い画面は、表示先の `--text-primary` の明るさで外枠に `.dk` を付けて切り替える（リポジトリの README の「共通：色とライト・ダーク」の 2.）。色の値は、外枠の中に置いた要素で `var(--text-primary)` を解かせ、canvas で RGB にして見る（表示機能の色の形式によらない）。解けないときは `data-mode`、それもなければ `prefers-color-scheme` で見る。出したあと 0.6 秒・2 秒にもう一度見直す。見分けた結果は外枠の `data-ut-mode`（dark／light）に残る。

| 状態 | 形 | ライト（字／地） | ダーク（字／地） |
|---|---|---|---|
| 済 | 青の地 | #0C447C／#B5D4F4 | #B5D4F4／#0C447C |
| 省略 | 青の枠線（塗りなし） | #0C447C／枠 #378ADD | #85B7EB／枠 #378ADD |
| 仕掛 | 緑の地 | #27500A／#C0DD97 | #C0DD97／#27500A |
| 保留・未 | 灰の地 | #5F5E5A／#E6E4DD | #B4B2A9／#3A3A38 |

## 3. 部品の直し方

inlinetable の 12. と同じ（新しい版の名前 `ut_vYYMMDDa.js` で上げ、古い版は消さない。上げたら、この README の「今の版」と、使うスキルの読み込みの1行を直す）。使うスキル：c03-book-upkeep（1-2.）。
