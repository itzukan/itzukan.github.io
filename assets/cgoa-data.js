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
      },
      {
        "number": 21,
        "category": "GitOps の用語",
        "prompt": "設計レビューで「GitOps の state store は必ず Git 製品でなければならない」という意見が出た。OpenGitOps の用語集に沿う選定方針はどれか。",
        "choices": [
          "Git なら履歴の扱いを問わず採用する",
          "Git 以外は機能を確認せず除外する",
          "不変の版管理・アクセス制御・変更監査を満たす他の保管方式も検討する",
          "最新版だけを返す仕組みなら採用する"
        ],
        "correct": 2,
        "reasons": [
          "Git でも各版を保持する構成が必要だ。",
          "製品名だけで判断すると要件を満たす別の選択肢を見落とす。",
          "Git は代表例であり、必要な保存・管理要件を満たす仕組みも使える。",
          "最新版だけでは過去の宣言をたどれない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 22,
        "category": "GitOps の用語",
        "prompt": "予約システムの復旧計画を見直す。OpenGitOps の用語集で、通常は望ましい構成の宣言と別に保全するものはどれか。",
        "choices": [
          "予約 API の目標台数",
          "利用者が登録した予約レコード",
          "使用するアプリの版",
          "復旧用ツールの設定"
        ],
        "correct": 1,
        "reasons": [
          "システムを再構成するための設定だ。",
          "運用中に蓄積する永続データには別途バックアップが必要だ。",
          "どの版を動かすかを決める宣言に含められる。",
          "復旧を担う仕組みの構成は宣言に含められる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 23,
        "category": "GitOps の用語",
        "prompt": "本社と支店で同じ業務サービスを管理している。OpenGitOps の用語集で、実行環境や管理エージェントとともに管理対象のシステムに含まれるものはどれか。",
        "choices": [
          "予約サイトの広告案",
          "支店の賃貸契約",
          "社内研修の参加者数",
          "リポジトリや配布先のアクセス管理方針"
        ],
        "correct": 3,
        "reasons": [
          "顧客向けの宣伝内容だ。",
          "施設に関する契約だ。",
          "研修実績でありシステムの管理規則ではない。",
          "変更と運用を制御するポリシーもシステムの一部だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 24,
        "category": "GitOps の用語",
        "prompt": "倉庫の集計サービスを4台に保つ宣言と、現在2台という観測結果がある。両者を読み取り、運用方針に沿って調整を試みる主体はどれか。",
        "choices": [
          "管理エージェント",
          "設定ファイルそのもの",
          "変更履歴そのもの",
          "承認コメント"
        ],
        "correct": 0,
        "reasons": [
          "目標と実際の状態を照合して動作する。",
          "目標を記述するデータであり処理は実行しない。",
          "過去の版を記録する。",
          "判断の記録であり状態を調整する主体ではない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 25,
        "category": "GitOps の原則",
        "prompt": "ファイルの形式だけで宣言的かを判断しないようにしたい。次のうち、内容が手続き的なものはどれか。",
        "choices": [
          "受付を停止し、設定をコピーしてから再起動する",
          "受付を有効に保つ",
          "受付時間を9時から17時とする",
          "受付の同時処理数を8とする"
        ],
        "correct": 0,
        "reasons": [
          "目標に至る操作を順番に記述している。",
          "目標とする稼働状態を示す。",
          "時間帯という設定値を示す。",
          "必要な処理枠を指定している。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 26,
        "category": "GitOps の原則",
        "prompt": "新旧二つの拠点で機器の管理 API が異なる。同じ目標設定を共用したい。宣言と実装を分ける設計はどれか。",
        "choices": [
          "共通の宣言に片方の API の呼び出し順だけを記録する",
          "拠点ごとに目標値を担当者の記憶に任せる",
          "各端末の作業ログだけを配布する",
          "目標は共通の宣言に置き、実現方法は拠点別の管理処理に任せる"
        ],
        "correct": 3,
        "reasons": [
          "もう一方で同じ手順を使えない。",
          "共通の目標が残らない。",
          "過去の操作と現在の目標は異なる。",
          "同じ目標でも実現に必要な操作は変えられる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 27,
        "category": "GitOps の原則",
        "prompt": "版3の設定に誤りがあり、版2と同じ設定へ戻すことが承認された。版ごとの不変性と経緯の両方を守る方法はどれか。",
        "choices": [
          "版3の内容を同じ番号で差し替える",
          "版3の記録をなくして版2だけ残す",
          "版2の内容を採用した版4を新たに記録する",
          "現場だけ版2に戻して宣言を版3に保つ"
        ],
        "correct": 2,
        "reasons": [
          "同じ版番号が別の内容を指してしまう。",
          "誤りがあった経緯を追えなくなる。",
          "版3と、それを戻した変更の両方を追跡できる。",
          "次の調整で再び版3が目標となる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 28,
        "category": "GitOps の原則",
        "prompt": "毎回レビュー済みの設定を自動取得しているが、試験環境では各ファイルの最後の2版しか保存していない。変更の回数が増えると満たせなくなる原則の要件はどれか。",
        "choices": [
          "目標の自動取得",
          "完全な版履歴の保持",
          "宣言形式による記述",
          "現状の継続的な観測"
        ],
        "correct": 1,
        "reasons": [
          "保存する世代数だけでは取得方法は変わらない。",
          "過去の版が順次失われるためだ。",
          "保存期間と記述形式は独立している。",
          "古い版の保存数から観測頻度は決まらない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 29,
        "category": "GitOps の原則",
        "prompt": "配布処理が「同期開始」の通知を出し、その後は対象環境の状態を読めない設計だ。この情報だけで継続的な調整が成立するといえない理由はどれか。",
        "choices": [
          "通知は必ず手動で送る必要がある",
          "毎回新しいコミットが必要になる",
          "複数環境では宣言を使えない",
          "目標との差が縮まったかを次の判断に使えない"
        ],
        "correct": 3,
        "reasons": [
          "原則は手動通知を要求しない。",
          "目標の版が同じでも差を照合できる。",
          "原則は複数の実行環境にも適用できる。",
          "開始の記録だけでは実際の変化が分からない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 30,
        "category": "GitOps の原則",
        "prompt": "エージェントが望ましい台数への増設を試みたが、設備容量が不足していた。継続的な調整の原則と整合する評価はどれか。",
        "choices": [
          "未達を記録し、方針に従って担当者へ通知しながら観測を続ける",
          "宣言を読めた時点で増設済みとする",
          "目標台数を常に実台数と同じ値にする",
          "最初の失敗で以後の観測を終了する"
        ],
        "correct": 0,
        "reasons": [
          "目標の実現を試みても制約で未達になることがある。",
          "読み取り成功は増設の証拠にはならない。",
          "不足を比較する基準が失われる。",
          "容量回復後の変化に対応できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 31,
        "category": "関連実務",
        "prompt": "GitHub でレビュー必須かつ古い承認を取り消す設定が有効だ。承認後にコードを変更するコミットが追加された。取り込み前に必要な対応はどれか。",
        "choices": [
          "以前の承認をそのまま数える",
          "最新の変更を対象に必要な承認を再取得する",
          "変更者名が同じなら承認を引き継ぐ",
          "レビューの代わりに同期完了を待つ"
        ],
        "correct": 1,
        "reasons": [
          "指定の設定では有効な承認として残らない。",
          "古い差分に対する承認は取り消される。",
          "同じ作成者でも変更内容が更新されている。",
          "同期状態は承認要件を満たさない。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews"
      },
      {
        "number": 32,
        "category": "関連実務",
        "prompt": "マージ済みの設定変更を GitHub の Revert 機能で戻す。競合がなく操作が成功した直後、レビュー担当者が確認する対象はどれか。",
        "choices": [
          "元のプルリクエストの再承認画面",
          "稼働環境の復旧完了証明",
          "元のマージを打ち消す新しいプルリクエスト",
          "履歴から消えた元のコミット"
        ],
        "correct": 2,
        "reasons": [
          "元の変更を再度承認する処理ではない。",
          "新しい提案ができただけでは復旧は確認できない。",
          "取り消しの差分を新たな変更として確認できる。",
          "元の変更履歴は残る。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request"
      },
      {
        "number": 33,
        "category": "関連実務",
        "prompt": "設定変更のレビュー中に、説明の背景だけを質問したい。承認も修正要求も表明しない GitHub のレビュー結果はどれか。",
        "choices": [
          "Approve",
          "Request changes",
          "Revert",
          "Comment"
        ],
        "correct": 3,
        "reasons": [
          "変更を認める判断を示す。",
          "修正を求める意思を示す。",
          "取り込まれた変更を戻すときに使う。",
          "承認や変更要求の判断を伴わず意見を伝えられる。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews"
      },
      {
        "number": 34,
        "category": "GitOps のパターン",
        "prompt": "店舗アプリの稼働版と設定の保存先を比較した。宣言の版は昨日と同じで、朝の時点では一致し、昼に稼働側だけ設定が変わった。昼の差を調べる際、まず照合する記録はどれか。",
        "choices": [
          "昨日より前のレビュー件数",
          "宣言ファイルの文字数だけ",
          "次回リリースの予定日",
          "朝から昼までの稼働側の設定変更記録"
        ],
        "correct": 3,
        "reasons": [
          "今回の変化が起きた時間帯を説明できない。",
          "同一の宣言と現場との差の原因は分からない。",
          "将来の予定は今回の観測結果を示さない。",
          "目標が同じ間に実際の状態が変化した経緯を調べられる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 35,
        "category": "GitOps のパターン",
        "prompt": "開発環境と本番環境で異なる版の稼働が承認されている。両環境の状態を正しく評価する照合方法はどれか。",
        "choices": [
          "それぞれの環境に割り当てた目標と、その環境の実測値を比較する",
          "本番と開発の実測値が違えば常に異常とする",
          "開発環境の実測値を本番の目標とする",
          "両環境の最終更新時刻だけを比べる"
        ],
        "correct": 0,
        "reasons": [
          "環境ごとに承認された違いを区別できる。",
          "意図的な版の違いまで異常扱いになる。",
          "承認した本番の目標が比較に使われない。",
          "時刻が同じでも設定は異なり得る。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 36,
        "category": "GitOps のパターン",
        "prompt": "共同利用する設定で、ある項目を二つの調整処理が別々の目標値に戻し続けている。安定させるためにレビューすべき点はどれか。",
        "choices": [
          "両方の実行頻度を上げる",
          "その項目の管理責任を整理して目標値を統一する",
          "二つの処理を同じ名前にする",
          "両方のログを一つにまとめる"
        ],
        "correct": 1,
        "reasons": [
          "目標の矛盾は解消しない。",
          "同じ項目に相反する目標があると、両方を同時に満たせない。",
          "名称だけでは異なる値が残る。",
          "調査には役立つが目標の不一致は残る。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 37,
        "category": "GitOps のパターン",
        "prompt": "在庫システムを再構築する訓練で、アプリ設定の同期は完了したが過去の在庫履歴が空だった。復旧完了を判定するために追加する確認はどれか。",
        "choices": [
          "同一の設定をもう一度承認する",
          "設定ファイル名を復旧済みに変更する",
          "永続データの復元結果を別に照合する",
          "アプリの台数だけを確認する"
        ],
        "correct": 2,
        "reasons": [
          "再承認しても過去の取引は戻らない。",
          "名称は復元結果の証拠にならない。",
          "構成の一致だけでは業務データの復元を保証できない。",
          "台数から履歴の内容を判断できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 38,
        "category": "ツール",
        "prompt": "Flux の GitRepository で取得先 URL を変えずに、追跡対象のブランチを明示したい。他の参照指定はない。どこで指定するか。",
        "choices": [
          "spec.ref.branch",
          "spec.interval",
          "status.artifact.revision",
          "metadata.name"
        ],
        "correct": 0,
        "reasons": [
          "取得対象のブランチを指定する。",
          "確認の間隔を設定する。",
          "取得結果として記録される版だ。",
          "リソース自体の名前だ。"
        ],
        "reference": "https://fluxcd.io/flux/components/source/gitrepositories/"
      },
      {
        "number": 39,
        "category": "ツール",
        "prompt": "Argo CD の同じ同期フェーズで、設定 A は wave 1、設定 B は wave -1、設定 C は wave 未指定だ。新規作成時の処理順はどれか。",
        "choices": [
          "A、C、B",
          "B、C、A",
          "C、B、A",
          "B、A、C"
        ],
        "correct": 1,
        "reasons": [
          "大きい値からの順序は作成時と逆だ。",
          "未指定は0で、小さい値から処理する。",
          "未指定の0より負の値が先になる。",
          "未指定の0は1より前だ。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 40,
        "category": "ツール",
        "prompt": "Flux で基盤サービスと、それを使うアプリを別の Kustomization に分けた。基盤の準備完了を待ってアプリを反映したい。どの構成が合うか。",
        "choices": [
          "基盤の dependsOn にアプリを指定する",
          "二つの取得間隔を同じにする",
          "基盤に正常性確認を設定し、アプリの dependsOn に基盤を指定する",
          "アプリの名前を辞書順で後にする"
        ],
        "correct": 2,
        "reasons": [
          "依存方向が逆だ。",
          "同じ間隔でも準備完了の順序は保証されない。",
          "基盤側の準備完了をアプリの前提にできる。",
          "名前だけでは依存関係を定義できない。"
        ],
        "reference": "https://fluxcd.io/flux/components/kustomize/kustomizations/"
      }
    ]
  }
};
