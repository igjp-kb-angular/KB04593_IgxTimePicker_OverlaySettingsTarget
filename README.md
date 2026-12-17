# [Ignite UI for Angular 10.2 新機能] IgxOverlay – OverlaySettings の target プロパティ利用

IgxTimePicker のドロップダウンを表示する位置の基準を、OverlaySettings の `target` プロパティで指定するサンプルです。

位置の基準になる要素は、非推奨になった `PositionSettings` の `target` ではなく、`OverlaySettings` の `target` に指定します。
このサンプルでは、`ngAfterViewInit` で `OverlaySettings.target` に要素を設定し、`igx-time-picker` の `overlaySettings` に渡します。
旧版にあった入力欄のカスタムテンプレート (`igxTimePickerTemplate`) は最新版にないため、タイムピッカー標準の入力欄を使い、「Today」ボタンは `igxPickerActions` で配置しています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxOverlay – OverlaySettings の target プロパティ利用](https://kb.jp.infragistics.com/?p=4593)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `OverlaySettings` を定義し、`ngAfterViewInit` で `target` を設定しています。
- [src/app/home/home.html](src/app/home/home.html): `igx-time-picker` に `overlaySettings` を渡し、「Today」ボタンを配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
