window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "GitOps の原則",
        "prompt": "社内の予約サイトは、望ましい設定を宣言形式で保存し、エージェントが自動取得して実際の状態と定期的に照合している。ただし保存先には毎回同じファイルを上書きし、過去の版は残らない。OpenGitOps の原則を満たすために補うべき点はどれか。",
        "choices": [
          "照合間隔を短くする",
          "設定変更を版ごとに記録し、過去の版を改変せず保持する",
          "エージェントの台数を増やす",
          "稼働中の画面だけを毎日撮影する"
        ],
        "correct": 1,
        "reasons": [
          "照合頻度を上げても過去の定義は復元できない。",
          "望ましい状態の宣言をバージョン管理し、不変の履歴として保持する原則が欠けている。",
          "取得処理を増やしても履歴は保存されない。",
          "画面は実行結果の一部であり、望ましい設定そのものの変更履歴ではない。"
        ],
        "reference": "https://opengitops.dev/"
      },
      {
        "number": 2,
        "category": "GitOps の用語",
        "prompt": "予約サイトの設定には「受付サーバーを3台維持」とあり、現在動いているのは2台だ。この例の望ましい状態はどれか。",
        "choices": [
          "現在の2台",
          "不足する1台",
          "1台増やす作業",
          "受付サーバーが3台ある状態"
        ],
        "correct": 3,
        "reasons": [
          "観測された実際の状態だ。",
          "目標と現状の差だ。",
          "差を埋めるための操作だ。",
          "設定が表す目標だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 3,
        "category": "GitOps の用語",
        "prompt": "店舗の営業時間設定は変更していないのに、稼働中の一店舗だけ閉店時刻が設定とずれた。このような意図しないずれを何と呼ぶか。",
        "choices": [
          "ドリフト",
          "レビュー",
          "コミット",
          "同期の完了"
        ],
        "correct": 0,
        "reasons": [
          "実際の状態が目標から離れる現象だ。",
          "変更案の内容を確認する作業だ。",
          "変更を履歴に記録する単位だ。",
          "差が残っているので一致したとはいえない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 4,
        "category": "GitOps の用語",
        "prompt": "券売機の設定を管理する仕組みで、ソフトウェアが現状を調べ、目標との差を小さくする処理を繰り返す。この処理を何と呼ぶか。",
        "choices": [
          "バージョン管理",
          "承認",
          "リコンサイル（状態の調整）",
          "ビルド"
        ],
        "correct": 2,
        "reasons": [
          "設定の各版を保存する役割だ。",
          "変更を採用するかの判断だ。",
          "観測した状態を目標に近づける処理だ。",
          "ソースから成果物を作る工程だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 5,
        "category": "GitOps の用語",
        "prompt": "社内掲示板の表示設定を調整した後、端末から現在の表示言語が報告された。次の調整に使うこの観測結果は何に当たるか。",
        "choices": [
          "望ましい状態の宣言",
          "変更の承認記録",
          "フィードバック",
          "作業手順書"
        ],
        "correct": 2,
        "reasons": [
          "表示すべき言語を定める側の情報だ。",
          "誰が認めたかを示す履歴だ。",
          "操作後の実際の状態を次の判断に戻す情報だ。",
          "操作の順番を説明する文書だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 6,
        "category": "GitOps の原則",
        "prompt": "社内の印刷サービスを管理する。現在の台数が分からなくても、目標を宣言的に記述できる表現はどれか。",
        "choices": [
          "印刷処理の実行数を常に4とする",
          "実行中の数を一つ増やす",
          "いったん全処理を止めてから四つ起動する",
          "担当者が毎朝台数を調べる"
        ],
        "correct": 0,
        "reasons": [
          "目標の数を直接記述している。",
          "現在値に依存する操作だ。",
          "実行手順を規定している。",
          "確認手順だけで目標がない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 7,
        "category": "GitOps の原則",
        "prompt": "店舗端末の設定変更を自動取得の原則に合わせたい。承認済みの設定を誰がどこから読む構成にするか。",
        "choices": [
          "承認者がファイルを各端末に手配りする",
          "変更時にだけ外部の配布処理が各端末へ送る",
          "管理エージェントがログを保存先へ送るだけ",
          "管理エージェントが設定の保存先から取得する"
        ],
        "correct": 3,
        "reasons": [
          "人の作業がないと取得できない。",
          "受け手が必要に応じて取得する仕組みがない。",
          "送信する記録と取得すべき設定は別だ。",
          "エージェントが必要なときに宣言を読み取れる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 8,
        "category": "GitOps の原則",
        "prompt": "毎晩決まった時刻に実際の状態を確認し、必要な調整を行う仕組みがある。OpenGitOps の「継続的」という言葉だけから判断できるのはどれか。",
        "choices": [
          "毎秒実行しなければならない",
          "照合を反復することが重要で、許容できる間隔は別途検討する",
          "状態は常に瞬時に一致する",
          "初回だけ照合すれば十分だ"
        ],
        "correct": 1,
        "reasons": [
          "一律の秒数は規定されていない。",
          "継続は反復を意味し、応答時間は要件に合わせる。",
          "観測や反映には時間がかかり得る。",
          "その後の変化を追えない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 9,
        "category": "GitOps の原則",
        "prompt": "承認済みの設定を自動で取得する仕組みがある。倉庫の端末で変更後の設定が適用できたかを確認せず、取得成功だけで処理を終える。継続的な状態調整に不足するものはどれか。",
        "choices": [
          "取得ファイルの名前に日付を付けること",
          "端末の状態を観測し、差があれば調整を試みる仕組み",
          "承認者の人数を増やすこと",
          "取得成功の通知を二回送ること"
        ],
        "correct": 1,
        "reasons": [
          "名前から適用結果は分からない。",
          "取得後も実際の状態と目標を比較する必要がある。",
          "レビューの人数は端末の状態を示さない。",
          "同じ報告を増やしても実際の状態は確認できない。"
        ],
        "reference": "https://opengitops.dev/"
      },
      {
        "number": 10,
        "category": "GitOps の原則",
        "prompt": "同じ設定を後日再現したい。アプリの版として、参照先の中身が更新され続ける「最新版」という名前だけを保存している。何を改善するか。",
        "choices": [
          "最新版という名前の文字数を増やす",
          "取得する頻度を上げる",
          "起動した台数だけを記録する",
          "変更されない特定の成果物を識別できる参照を記録する"
        ],
        "correct": 3,
        "reasons": [
          "参照先が変わる問題は残る。",
          "以前の成果物を特定できるようにはならない。",
          "台数は使用した版を示さない。",
          "同じ宣言が後から別の内容を指すのを防げる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 11,
        "category": "関連実務",
        "prompt": "担当者が店舗設定の変更案をレビューしたところ、閉店時刻に修正が必要だった。GitHub のレビューで、承認前に修正を求める意思を明示する選択はどれか。",
        "choices": [
          "Request changes",
          "Approve",
          "Comment",
          "Merge"
        ],
        "correct": 0,
        "reasons": [
          "修正を求めるレビュー結果を残せる。",
          "変更を認める意思を表す。",
          "意見を残すがレビュー結果として修正要求を明示しない。",
          "変更を取り込む操作だ。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"
      },
      {
        "number": 12,
        "category": "関連実務",
        "prompt": "社内の設定変更について「誰がなぜ変更案を認めたか」を後から調べたい。変更差分と一緒に残す記録として最も適切なのはどれか。",
        "choices": [
          "変更後の CPU 使用率",
          "現在の設定だけを印刷した紙",
          "承認者と判断理由を含むプルリクエストのレビュー",
          "同期にかかった秒数"
        ],
        "correct": 2,
        "reasons": [
          "負荷を示すが判断者は分からない。",
          "承認の経緯を含まない。",
          "対象の変更と判断の経緯を対応付けられる。",
          "反映に要した時間を示すだけだ。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"
      },
      {
        "number": 13,
        "category": "関連実務",
        "prompt": "監査担当者が望ましい状態の保存先を選ぶ。版を不変のまま保存できることに加え、OpenGitOps の用語集が挙げる管理機能の組み合わせはどれか。",
        "choices": [
          "アクセス制御と変更の監査",
          "画像圧縮と動画再生",
          "応答時間と稼働率の表示",
          "ファイルの色分けと並べ替え"
        ],
        "correct": 0,
        "reasons": [
          "誰が変更できるかを管理し、変更を追跡できる。",
          "設定変更の権限や履歴には関係しない。",
          "性能の観測だけでは変更者を追跡できない。",
          "表示の整理だけではアクセスを制御できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 14,
        "category": "GitOps のパターン",
        "prompt": "販売サイトの変更案が承認され、望ましい状態は新版に更新された。現場ではまだ旧版が動いている。この差をどのように解釈するか。",
        "choices": [
          "必ず現場で無断変更があった",
          "承認された時点で現場の適用も完了した",
          "差があれば常に旧版を目標に戻す",
          "意図した目標変更によっても調整すべき差が生じる"
        ],
        "correct": 3,
        "reasons": [
          "承認済みの目標変更だけでも差は生じる。",
          "版の確定と反映の完了は別々に確認する。",
          "承認された変更を取り消す根拠にはならない。",
          "目標側が先に更新されても両者に差ができる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 15,
        "category": "GitOps のパターン",
        "prompt": "夜間に一時的な機器の不調で設定の反映が完了しなかった。復旧後の調整で、前回の結果を活かす設計はどれか。",
        "choices": [
          "成功済みと失敗分を区別せず常に全作業を繰り返す",
          "失敗した時点で目標を現状に書き換える",
          "前回の結果と現在の状態を確認し、残った差に応じて再調整する",
          "取得した時刻だけで成功を判断する"
        ],
        "correct": 2,
        "reasons": [
          "既に一致した部分の情報を活かしていない。",
          "合意された目標が失われる。",
          "結果を次の判断に反映して目標に近づける。",
          "機器が反映した結果は分からない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 16,
        "category": "GitOps のパターン",
        "prompt": "支店の設定変更を知らせる通知が一度届かなかった。次の変更を待たずに追いつける構成はどれか。",
        "choices": [
          "次の通知だけを待つ",
          "通知と別にエージェントが定期的に保存先を読み直す",
          "届いた通知の件数だけを集計する",
          "古い設定のコピーを増やす"
        ],
        "correct": 1,
        "reasons": [
          "次の変更がなければ差が残る。",
          "通知がなくても最新の目標を再確認できる。",
          "失われた変更の内容は取得できない。",
          "新しい目標を取得していない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 17,
        "category": "GitOps のパターン",
        "prompt": "同じ業務システムを別の拠点にも用意する。望ましい状態の宣言が十分かを確かめる判断基準はどれか。",
        "choices": [
          "必要な設定がそろい、同等に動作する環境を再構成できる",
          "既存拠点と設定ファイルの個数が同じ",
          "新拠点の機器名が旧拠点と同じ",
          "導入当日の画面が一枚残っている"
        ],
        "correct": 0,
        "reasons": [
          "再現に必要な構成情報がそろっているかを確認できる。",
          "数が一致しても内容が不足し得る。",
          "機器名だけで機能は再現できない。",
          "内部の設定を再構成するには足りない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 18,
        "category": "ツール",
        "prompt": "Argo CD の自動同期を利用する。ビルド後の配布で CI がクラスタや Argo CD の API に直接変更を加えずに済む流れはどれか。",
        "choices": [
          "ビルド結果をチャットで知らせるだけ",
          "CI が業務用クラスタを直接更新する",
          "Argo CD の表示名だけを変える",
          "レビューを経て追跡対象の設定を更新し、Argo CD が差を検出して同期する"
        ],
        "correct": 3,
        "reasons": [
          "同期対象の宣言は変わらない。",
          "直接変更しないという要件に合わない。",
          "対象アプリの望ましい状態は変わらない。",
          "CI と配布先への適用を分離できる。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      },
      {
        "number": 19,
        "category": "ツール",
        "prompt": "Flux が GitRepository から取得した成果物について、実際にどのリビジョンを取り込んだか監査したい。どの情報を確認するか。",
        "choices": [
          "spec.interval",
          "status.artifact.revision",
          "metadata.name",
          "spec.url"
        ],
        "correct": 1,
        "reasons": [
          "取得を試みる間隔を指定する。",
          "取得された成果物に対応するリビジョンを示す。",
          "リソースを識別する名前だ。",
          "取得先を示すが取得済みの版までは示さない。"
        ],
        "reference": "https://fluxcd.io/flux/components/source/gitrepositories/"
      },
      {
        "number": 20,
        "category": "ツール",
        "prompt": "Argo CD で自動同期を使っている。単一の取得元で版とパラメーターは前回の同期成功時から変わっていない。管理対象の実際の設定だけが変わった場合にも自動で戻すための機能はどれか。",
        "choices": [
          "prune",
          "allowEmpty",
          "selfHeal",
          "同期履歴の表示"
        ],
        "correct": 2,
        "reasons": [
          "宣言から外れたリソースの削除を扱う。",
          "管理対象が空になる場合の扱いを決める。",
          "稼働側の差に応じて同じ版でも再同期できる。",
          "過去の確認だけでは再同期を実行しない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
      }
    ]
  }
};
