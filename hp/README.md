# hp：合図のボタン

今の版：`hp/hp_v261209a.js`（単独で読み込む。inlinetable の部品は要らない）

押すとその合図の字だけをチャットに送るボタンの並び（仕分けて送る表ではない）。いつ出すか・どの合図を載せるかはスキル cl-inlinetable-sign に従う。読み込めないときは、この部品の今の版の中身を `<script>` に入れて出す（inlinetable と同じその場しのぎ）。

```html
<div id="hp"></div>
<script src="https://cdn.jsdelivr.net/gh/sagawat/fs-claude-parts@main/hp/hp_v261209a.js"></script>
<script>HP()</script>
```

## 1. 渡すもの

`HP(o)`。`o` は省いてよい。

- `R`：1段目の合図。`[['dd','済んだ'],…]`（合図、短い意味）。省くと文末のボタン（dd 済んだ・cd カードで・nx 次の候補）。
- `S`：2段目の合図。渡すと「レギュラー」「サブ」の見出しを付けた2段にする（合図 hp のとき）。渡さないと見出しなしの1段（文末のボタン）。
- `el`：描く先の id（既定 `hp`。なければ作る）。
- `sr`：読み上げ用の見出しの文（省くと既定の文）。

## 2. 見た目と動き

- ボタンは上に合図（等幅 15px）、下に短い意味（11px・薄い字）。幅は 76px から、間は 8px で折り返す。見出しは 13px の薄い字。
- 押すと `sendPrompt(合図)` で合図の字だけを送る。

## 3. 部品の直し方

inlinetable の 12. と同じ（新しい版の名前 `hp_vYYMMDDa.js` で上げ、古い版は消さない。上げたら、この README の「今の版」と、cl-inlinetable-sign の読み込みの1行を直す）。使うスキル：cl-inlinetable-sign。
