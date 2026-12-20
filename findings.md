# 調査知見

- 2026-12-20: TypeScript 7.1.2とBun 1.5.0へ移行し、ESLint／PrettierをBunネイティブlint／formatへ置換した。Vite configのローカルTypeScript importは`.js`拡張子で宣言してnative config loader警告を解消した。全build、native lint／format・型検査・統合test・監査が成功した。
- X/Twitterの右クリック復元は、`document-start` で `window` のcaptureに `contextmenu` を登録し、伝播だけを止める。`preventDefault()` はブラウザ標準メニューも止めるため使わない。[MDNのイベント説明](https://developer.mozilla.org/ja/docs/Web/API/Element/contextmenu_event)と[伝播停止の説明](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopImmediatePropagation)を参照。Firefox 159とTampermonkey 5.5.0の分離環境で配布物を実際に導入し、抑止を模したリスナーより先に動くことを確認した（2026-10-30）。ログイン済みXの現象は未再現のため、サイト側が `contextmenu` 以外で抑止する場合や先行する別拡張との競合は実環境で再確認する。
- TypeScript 7.0.2は既存のJavaScript compiler APIを提供せず、typescript-eslintはそのAPIに依存する。[TypeScript公式説明](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)と[本リポジトリのPR #9](https://github.com/roflsunriz/web-page-enhancement-scripts/pull/9)での7系ignoreを確認した（2026-10-30）。互換性のある6系を維持し、7系対応時はlintと型検査の両方を確認する。

- dアニメのコメント取得はニコニコ視聴HTMLの `data.response.$watchV4.data` を展開し、外側に残るcomment・seriesと統合する。直接dataと従来形式も扱う。配信HLSはdアニメが担うためwatchV4のmedia配信処理は不要。根拠は [FutatsumeWatchの応答読取](https://github.com/roflsunriz/FutatsumeWatch/blob/main/packages/lib/src/nico/watch-response.ts) と [NicoCache_nlの対応](https://github.com/roflsunriz/NicoCache_nl/commit/8f1954f3b49eaa1f61d512c14a01c596363f5438)（2026-10-29確認）。

- 自動リロードはAmazon・Abliteration・Refuseless・Lutheosのドメイン全体で起動し、対象ページへのSPA遷移を追う。実際のリロードは配送状況と各請求・アクティビティ画面のパスを厳密に判定し、対象外では行わない。残り秒数はリロードと同じ期限から計算し、遷移・間隔変更時に更新する。新しいドメインを追加するときは `vite.config.ts` のmatchも更新する。

- 管理設定だけのcommitはrepo versionだけを上げ、userscript実体を変えたときだけ個別versionを上げる。`vite.config.ts` が版の正本で、d-animeの表示versionはbuild時生成のため手編集しない。
- 新規scriptはsourceだけでなく `scripts/build-all.mjs`、Vite config、README、userscripts一覧へ接続する。`dist` の再生成差分を機能変更と混同しない。
- userscriptの `@icon` は `scripts/userscript-icons.ts` の `userscriptIcons` に集約し、faviconは `google.com/s2`、専用アイコンは `data:` のSVGで持つ。`https://chat.openai.com/favicon.ico` は404のため使わない。個別distの再生成は `bunx --no-install vite build --mode <script-key>` を使い、存在しないmodeを渡すと既定のd-animeへ落ちて `emptyOutDir` が有効になりdist全体を消す。
- apkcubeの広告検知bait自体をCSSで隠すと検知を発火する。配信domain由来要素だけを隠し、公式assetは日付世代+manifest/hashで保存する。document-startではdocumentElement不在を考慮する。
- Google Playの公開ページには端末別APKのURLがなく、App Bundleから端末構成別に生成される。Play詳細URLの`id`だけを検証してAPKCube公式`/apk-downloader?url=<package>`へ渡す。2026-10-24時点の公式画面では`arch=universal&langs=all`が両ARM・全言語のUniversal APKS指定で、詳細設定は同画面の`#download-options`にある。
- APKCubeの安全・著作権／低評価拒否は公式bundleの`APP_BLACKLISTED`／`LOW_RATING_BLOCKED`、downloader応答の`reason`、warning noticeで識別する。Google Play上でdownloader HTMLを先読みし、拒否対象なら代替を照合してパネルの行先を差し替える。アプリ詳細のnoticeは`rounded-sm`、downloader内は`rounded-none`のため角丸classを条件にしない。代替はAPKMirrorの厳密package検索、APKPure公式Android APIの`version_list[].package_name`と`asset_usability`、Uptodown downloadページのGoogle Play IDを2026-10-24時点で照合する。確認できた候補からAPKPure、Uptodown、APKMirrorの順で選ぶ。検索結果URLだけでは存在根拠にしない。
- manga viewerのflip中間frameはtimer pollingだけでなくCanvas styleとbook全体のMutationObserverで同期観測する。最終spreadが正しい場合だけ元へ戻して最大3回再観測し、成功した中間shape検査を省かない。
- dアニメ等の公式asset fixtureは旧世代を削除せず、manifestの現行pointerを更新する。同一asset hashを別世代の根拠にしない。
- YouTube SPA readinessは表示中watch containerの `video-id`、URL `v`、title描画を一致させる。前動画DOMの存在だけでreadyにしない。
- ニコニコmobile fullscreenはhash classでなくvideoと同矩形のancestorを使い、inline size/transformを保つ。requestFullscreenはuser event内で同期実行し、成功後だけorientation lockする。OS動画fullscreenへ下swipe解除を約束しない。
- ニコニコpremium controlsは表示contextだけを変更し、sessionUser/comment/server権利を偽装しない。React runtimeはdirect exportまたは引数なしinitializerの戻りを `jsx/jsxs` 構造で照合し、export名/hashを固定しない。
- bilibili翻訳は実browser/CDPで原文を採取する。投稿内容へ反応しない完全一致辞書+両端固定regexに限定し、login操作は利用者が行う。
- 汎用video swipeはsiteのbubble listener後の0ms taskでcancel/fullscreen epoch/transient activationを再確認する。microtaskだけでは後続listenerを待てない。site固有seekbar等は明示除外する。
- GIF direct linkはpageに存在するCDN URLだけを使い、共有URLやgifvを推測変換しない。再利用video nodeの `currentSrc` は旧媒体を保持し得るため、現在のsrc属性/sourcesと描画更新を確認する。
- Dependabot修復後のcheckが `action_required` になる場合がある。`gh pr checks` の成功項目だけで判断せずrun一覧とlogを確認し、lockfileの固定URL integrityを失わない。
- YouTube古い順は公式3番目filterのcontinuationを終端までたどり、item数をvideo数と混同しない。queue所有はsessionStorage ID+URL+player IDで判定し、未知query markerに依存しない。
- YouTube終了はHTML `ended` と公式state 0の両方を扱う。navigation待ちの旧documentが一時生存してもqueueを消さず、公式autoplayはqueue中だけ停止して終了時に復元する。
- CI matrixは同じfrozen lockから独立するaudit/lint/type/test/buildだけを並列化し、生成順やartifact依存がある処理を無理に分けない。
