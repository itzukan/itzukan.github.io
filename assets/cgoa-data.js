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
      },
      {
        "number": 41,
        "category": "ツール",
        "prompt": "Flux の GitRepository が設定の更新を何分ごとに確認するか、運用表と照合したい。通常の取得間隔を示す項目はどれか。",
        "choices": [
          "spec.ref.branch",
          "spec.interval",
          "status.artifact.revision",
          "spec.url"
        ],
        "correct": 1,
        "reasons": [
          "追跡するブランチを指定する。",
          "ソースの変更を定期的に確認する間隔を指定する。アプリの反映完了までの時間を保証するものではない。",
          "取得した版を示す結果だ。",
          "取得先の場所を指定する。"
        ],
        "reference": "https://fluxcd.io/flux/components/source/gitrepositories/"
      },
      {
        "number": 42,
        "category": "GitOps の用語",
        "prompt": "社内ポータルは Git に記録された版と同じ構成で動いているが、利用者の要求にはエラーを返す。Argo CD の用語で、要求に応えられるかを確認する観点はどれか。",
        "choices": [
          "Sync status",
          "Target state",
          "Sync operation status",
          "Health"
        ],
        "correct": 3,
        "reasons": [
          "目標と実際の構成の一致を表す。",
          "Git に記録した目標そのものだ。",
          "同期処理の成否を表す。",
          "アプリが正常に機能しているかを扱う。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 43,
        "category": "GitOps の用語",
        "prompt": "先ほどの反映処理が正常終了したかを運用日誌に記録する。Argo CD で現在の構成の一致とは区別して、同期操作そのものの成否を表す用語はどれか。",
        "choices": [
          "Sync operation status",
          "Live state",
          "Target state",
          "Health"
        ],
        "correct": 0,
        "reasons": [
          "実行した同期処理の成功や失敗を示す。",
          "現在展開されている内容だ。",
          "目標として記述された内容だ。",
          "アプリの正常性を表す。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 44,
        "category": "GitOps の用語",
        "prompt": "社内の手順書では「同期する」と「同期状態を見る」を使い分けたい。Argo CD の Sync という操作に相当するものはどれか。",
        "choices": [
          "目標との差の有無を表示するだけ",
          "次の版の変更案を起草する",
          "クラスタに設定を反映して目標に近づける",
          "利用者からの応答時間を集計する"
        ],
        "correct": 2,
        "reasons": [
          "一致状態の確認にとどまる。",
          "まだ対象環境へ反映する操作ではない。",
          "実際の状態を目標へ移す処理を指す。",
          "稼働状況の測定だ。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 45,
        "category": "GitOps の用語",
        "prompt": "配布予定の版は v5、稼働環境を調べると v4、最後に成功した同期の記録は v3 だった。Argo CD の Live state として記録する版はどれか。",
        "choices": [
          "v5",
          "v3",
          "v4",
          "三つのうち番号が最大の版"
        ],
        "correct": 2,
        "reasons": [
          "予定された目標を表す。",
          "過去の処理記録であり、現在の観測値とは異なる。",
          "現時点で実際に展開されている版だ。",
          "番号の大小では現在の稼働版を判定できない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 46,
        "category": "GitOps の原則",
        "prompt": "店舗の営業時間を宣言として管理する一方で、管理エージェントの内部では機器ごとに異なる操作命令を使っている。宣言的な管理の原則からどう評価するか。",
        "choices": [
          "目標と実現手順が分離されていれば両立する",
          "内部に操作命令が一つでもあれば違反になる",
          "全機種で命令の順序が同じ場合だけ成立する",
          "機器の設定結果を観測してはならない"
        ],
        "correct": 0,
        "reasons": [
          "目標の記述と実際に操作を行う実装は区別できる。",
          "実現方法まで宣言だけで書くことは求められない。",
          "実装を統一する必要はない。",
          "観測は目標との差を判断するために必要だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 47,
        "category": "GitOps の原則",
        "prompt": "構成ファイルは版管理されているが、配布のたびにテンプレートが無作為な値を作り、その値まで比較対象にしている。同じ版で不要な差が続く理由はどれか。",
        "choices": [
          "版管理をすると必ず値が変わる",
          "差があるなら必ず現場で手作業があった",
          "同期間隔が短ければ値は必ず固定される",
          "同じ入力でも比較する目標の内容が毎回変わる"
        ],
        "correct": 3,
        "reasons": [
          "値を変えているのは生成処理だ。",
          "生成側だけでも差は生じ得る。",
          "頻度を変えても無作為な生成は残る。",
          "再生成時に値が変わると現状との一致が安定しない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/diffing/"
      },
      {
        "number": 48,
        "category": "GitOps の原則",
        "prompt": "設定の保存先が一時的に読めなくなった。前回取得した版と実際の状態は一致している。監査報告として妥当な結論はどれか。",
        "choices": [
          "保存先の最新版とも必ず一致している",
          "前回取得版との一致は確認できたが、保存先の最新版との一致は未確認だ",
          "必ずドリフトが発生している",
          "前回の取得記録はすべて無効になる"
        ],
        "correct": 1,
        "reasons": [
          "新しい版の有無が不明だ。",
          "最後に取得した後の目標変更を確認できていない。",
          "取得不能だけでは差の存在を断定できない。",
          "当時の版と比較した事実は残る。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 49,
        "category": "GitOps の原則",
        "prompt": "社内の配布担当が承認済みの宣言を Git に送信し、その後、各環境のエージェントが Git から自動で読み取る。自動取得の原則で注目する区間はどれか。",
        "choices": [
          "担当者が変更案を Git に送る区間だけ",
          "保存先からエージェントが目標を取得する区間",
          "監視画面から担当者へ通知する区間",
          "アプリが利用者へ応答を送る区間"
        ],
        "correct": 1,
        "reasons": [
          "保存先への書き込みと実行環境への配布は別だ。",
          "運用側が宣言を取りに行けることが重要だ。",
          "通知は目標の取得ではない。",
          "業務通信は宣言の取得経路と異なる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 50,
        "category": "GitOps の原則",
        "prompt": "管理するのは受付サービスの稼働台数だ。エージェントは前回の申請書と最新の申請書だけを比較している。目標を変えずに1台停止した場合を検出するには、何を比較に加えるか。",
        "choices": [
          "申請者の所属",
          "申請書の保存件数",
          "次回の予定台数",
          "現時点で実際に稼働する台数"
        ],
        "correct": 3,
        "reasons": [
          "変更者の情報は台数の実測値ではない。",
          "版数は稼働数を示さない。",
          "将来の予定でも現在の台数は分からない。",
          "宣言間の比較だけでは現場の停止を検出できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 51,
        "category": "GitOps の原則",
        "prompt": "イベント会場の案内端末を一度だけ目標設定に合わせ、以降は管理処理を終了する設計だ。初回に全台一致していても、継続的な調整が必要な理由はどれか。",
        "choices": [
          "その後に端末の状態が変化する可能性がある",
          "同じ目標も毎回別の版で保存する義務がある",
          "一致後も必ず全台を再起動する必要がある",
          "履歴を残すと設定が自動で失効する"
        ],
        "correct": 0,
        "reasons": [
          "目標を更新しなくても実際の状態は変わり得る。",
          "調整のたびに新しい版は必要ない。",
          "一致していれば変更不要な場合がある。",
          "履歴の保存と有効期限は別だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 52,
        "category": "関連実務",
        "prompt": "店舗別の設定変更について GitHub でレビューする。変更した行と削除した行をまとめて確認するタブはどれか。",
        "choices": [
          "Conversation",
          "Checks",
          "Files changed",
          "Commits"
        ],
        "correct": 2,
        "reasons": [
          "議論や全体の経緯が中心だ。",
          "自動検査の結果を見る。",
          "取り込み対象の差分を確認できる。",
          "個々のコミットの一覧が中心だ。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
      },
      {
        "number": 53,
        "category": "関連実務",
        "prompt": "担当者は未完成の設定案を共有したいが、まだ取り込み可能にせず、コードオーナーへの自動レビュー依頼も開始したくない。GitHub で適切な状態はどれか。",
        "choices": [
          "Draft のプルリクエスト",
          "通常のレビュー準備完了状態",
          "マージ済み",
          "承認済みの通常のプルリクエスト"
        ],
        "correct": 0,
        "reasons": [
          "下書きの間はマージできず、コードオーナーへの自動依頼も保留される。",
          "対象ファイルの担当者に自動依頼が出る場合がある。",
          "すでに変更が取り込まれている。",
          "未完成の案を承認済みとして扱う目的ではない。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
      },
      {
        "number": 54,
        "category": "関連実務",
        "prompt": "main へのプルリクエストで、変更ブランチ側の CODEOWNERS も書き換えた。GitHub が今回の自動レビュー依頼先を決めるときに参照するのはどれか。",
        "choices": [
          "変更ブランチの新しい定義だけ",
          "両方の定義のうち新しい日時の方",
          "変更を作成した人のローカル設定",
          "取り込み先 main の CODEOWNERS"
        ],
        "correct": 3,
        "reasons": [
          "取り込み前の変更案は今回の基準ではない。",
          "更新時刻で選択しない。",
          "GitHub 上の依頼先は個人の作業コピーからは決まらない。",
          "依頼先の決定にはベースブランチの定義を使う。"
        ],
        "reference": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners"
      },
      {
        "number": 55,
        "category": "関連実務",
        "prompt": "共有基盤の更新を本番に広げる前に、検証環境で影響を確かめたい。環境ごとの宣言を管理している場合、適切なレビュー順序はどれか。",
        "choices": [
          "両環境へ同時反映してから検証を始める",
          "本番に先に反映して検証環境へコピーする",
          "検証環境に先に反映し、稼働結果を確認して本番の変更案を審査する",
          "検証用の差分が作られた時点で本番の成功とみなす"
        ],
        "correct": 2,
        "reasons": [
          "検証結果を本番反映前に使えない。",
          "検証より先に利用者へ影響する。",
          "先行環境の結果を本番の判断に使える。",
          "実際の稼働結果を確認していない。"
        ],
        "reference": "https://fluxcd.io/flux/guides/repository-structure/"
      },
      {
        "number": 56,
        "category": "GitOps のパターン",
        "prompt": "複数クラスタを一つのリポジトリで管理する。共通アプリ定義は再利用し、各クラスタが採用する構成をレビューしやすくする案はどれか。",
        "choices": [
          "全クラスタで同じファイルを順番に上書きする",
          "クラスタごとのディレクトリから必要な共通定義や差分を参照する",
          "対象クラスタは担当者の記憶だけで選ぶ",
          "共通定義だけを置き個別の違いは記録しない"
        ],
        "correct": 1,
        "reasons": [
          "異なる目標を同時に表せない。",
          "対象クラスタと採用する構成の対応が明示される。",
          "差分から対象を確認できない。",
          "クラスタごとの構成を再現できない。"
        ],
        "reference": "https://fluxcd.io/flux/guides/repository-structure/"
      },
      {
        "number": 57,
        "category": "GitOps のパターン",
        "prompt": "基盤チームとアプリチームで管理者や変更頻度が異なる。定義を別のリポジトリに分ける主な利点はどれか。",
        "choices": [
          "管理責任に応じて変更権限やレビュー範囲を分けやすい",
          "依存関係が必ずなくなる",
          "すべての変更が一つのコミットで確定する",
          "同期状態の確認が不要になる"
        ],
        "correct": 0,
        "reasons": [
          "別々の管理境界を設けられる。",
          "保存先を分けても実行時の依存は残る。",
          "通常はリポジトリごとに履歴を持つ。",
          "どちらも稼働側との照合が必要だ。"
        ],
        "reference": "https://fluxcd.io/flux/guides/repository-structure/"
      },
      {
        "number": 58,
        "category": "GitOps のパターン",
        "prompt": "同期操作の直後に、管理対象のオブジェクトにクラスタ側で既定値が追加され、差分が表示された。まず行うべき調査はどれか。",
        "choices": [
          "同期が成功したので差分を確認しない",
          "すべての差分を手動変更と断定する",
          "設定の履歴が破損したと断定する",
          "宣言と保存後の値を比較し、どの処理が値を補ったか確認する"
        ],
        "correct": 3,
        "reasons": [
          "操作成功と現在の一致は別の情報だ。",
          "クラスタ側の自動処理でも差が生じる。",
          "値の追加だけでは履歴の破損は判断できない。",
          "反映後に別の処理が値を変更すると差が残り得る。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/diffing/"
      },
      {
        "number": 59,
        "category": "GitOps のパターン",
        "prompt": "検証環境は新しいアプリの版を自動で追い、本番では人が更新を承認する。両環境で自動取得を維持するには、どこに承認の判断を置くか。",
        "choices": [
          "本番の各端末が設定を読むたびに人がファイルを渡す",
          "本番用の版を変更する宣言の取り込み前",
          "本番への反映後だけ",
          "検証環境のログを開くときだけ"
        ],
        "correct": 1,
        "reasons": [
          "自動取得の要件から外れる。",
          "承認後の目標は本番側も自動で取得できる。",
          "反映前に採用可否を決められない。",
          "本番で使う版の判断にはならない。"
        ],
        "reference": "https://fluxcd.io/flux/guides/repository-structure/"
      },
      {
        "number": 60,
        "category": "ツール",
        "prompt": "Flux の Kustomization で相互に相手の準備完了を待つ依存関係を作った。どちらも未準備の初回反映で、設計上の問題は何か。",
        "choices": [
          "取得間隔が短い方が必ず先に準備完了する",
          "作成時刻の古い方だけ依存が解除される",
          "両方が待ち続け、どちらも先に進めない",
          "二つが自動的に一つの定義へ統合される"
        ],
        "correct": 2,
        "reasons": [
          "間隔を短くしても前提条件は満たされない。",
          "作成順は準備完了の条件を消さない。",
          "依存関係の循環を解き、先に準備できる単位を作る必要がある。",
          "依存関係の指定は定義の統合ではない。"
        ],
        "reference": "https://fluxcd.io/flux/components/kustomize/kustomizations/"
      },
      {
        "number": 61,
        "category": "ツール",
        "prompt": "Argo CD で同じ同期フェーズにある基盤とアプリの設定を見直している。基盤は wave 0、アプリは wave 2 で、どちらも承認済みの整理対象だ。通常の作成順と比べ、プルーニングの順序はどうなるか。",
        "choices": [
          "基盤が先になる",
          "同じフェーズなら必ず同時になる",
          "アプリが先になる",
          "名前の辞書順だけで決まる"
        ],
        "correct": 2,
        "reasons": [
          "小さい番号が先なのは作成時の順序だ。",
          "同じフェーズでも wave による順序がある。",
          "プルーニングでは大きい番号から処理するため、基盤に依存する側を先に整理できる。",
          "異なる wave の順序はリソース名だけでは決まらない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
      },
      {
        "number": 62,
        "category": "GitOps の用語",
        "prompt": "社内ポータルの更新前に、Argo CD で Git の最新設定と稼働中の内容を比較したい。適用を指示する操作と区別して、この比較を何と呼ぶか。",
        "choices": [
          "Sync",
          "Refresh",
          "Health",
          "Target state"
        ],
        "correct": 1,
        "reasons": [
          "目標に近づけるために反映を行う。",
          "最新の目標と稼働状態を比べて差を調べる。",
          "アプリの正常性を示す。",
          "比較対象となる目標そのものだ。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 63,
        "category": "GitOps の用語",
        "prompt": "Argo CD で受付システムの Deployment と Service をひとまとまりとして管理する。マニフェストで定義したこのリソース群を表す単位はどれか。",
        "choices": [
          "Pod",
          "コミット",
          "同期フェーズ",
          "Application"
        ],
        "correct": 3,
        "reasons": [
          "個々の実行単位であり Service を含めるものではない。",
          "変更履歴の単位で、複数アプリの変更も含み得る。",
          "反映するタイミングの区分だ。",
          "複数の Kubernetes リソースを一つのアプリとして管理できる。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 64,
        "category": "GitOps の用語",
        "prompt": "Argo CD の管理台帳に Application source type の列を追加する。ここに Kustomize と記録したとき、何を表しているか。",
        "choices": [
          "マニフェストを組み立てる方法",
          "配布先のクラスタ名",
          "最後に承認した担当者",
          "同期結果の成否"
        ],
        "correct": 0,
        "reasons": [
          "元のファイルから構成を生成するツールの種類を示す。",
          "生成方法と配布先は別の情報だ。",
          "レビュー記録に属する情報だ。",
          "使用ツールが同じでも結果は異なる。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
      },
      {
        "number": 65,
        "category": "GitOps の用語",
        "prompt": "Kustomize で本番と検証の両方から参照する共通定義を作った。個々の環境の存在を知らずに再利用できる側を何と呼ぶか。",
        "choices": [
          "ベース",
          "オーバーレイ",
          "リビジョン",
          "エージェント"
        ],
        "correct": 0,
        "reasons": [
          "共通定義は複数の環境から参照できる。",
          "共通定義を取り込み個別の違いを加える側だ。",
          "履歴上の版を示す。",
          "設定の取得や調整をするソフトウェアだ。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/"
      },
      {
        "number": 66,
        "category": "GitOps の原則",
        "prompt": "店舗ごとの設定は履歴に残るが、実際の適用時に必要な目標台数を毎回担当者が口頭で指定する。担当交代後も同じ状態を再現するために何を補うか。",
        "choices": [
          "作業開始時刻だけを記録する",
          "機器の一覧を五十音順にする",
          "前回の担当者名だけを保存する",
          "承認対象の宣言に店舗ごとの目標台数を含める"
        ],
        "correct": 3,
        "reasons": [
          "必要な台数は分からない。",
          "順番を変えても目標値は残らない。",
          "担当者に聞かなければ再現できない。",
          "再現に必要な設定値を宣言から取得できる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 67,
        "category": "GitOps の原則",
        "prompt": "今月の設定は版番号付きで保管されているが、同じ番号のファイルを後から違う内容に差し替えられる。版番号だけでは満たせない性質はどれか。",
        "choices": [
          "取得処理の自動化",
          "現状観測の頻度",
          "保存した版の不変性",
          "構成の宣言形式"
        ],
        "correct": 2,
        "reasons": [
          "差し替え可能かどうかと取得方法は別だ。",
          "記録の変更可否では観測間隔は決まらない。",
          "同じ版の参照から常に同じ内容を得られる必要がある。",
          "宣言形式のファイルでも差し替えは起こり得る。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 68,
        "category": "GitOps の原則",
        "prompt": "管理エージェントが目標を取得するたびに、宣言に含まれる未固定の外部設定を読み込む。同じ版を指定しても昨日と異なる結果になった。再現性を高める見直しはどれか。",
        "choices": [
          "主ファイルの取得時刻だけを保存する",
          "外部設定も不変の版で特定し、参照を宣言に含める",
          "同じ外部設定を何度も読み直す",
          "主ファイルを別の名前で複製する"
        ],
        "correct": 1,
        "reasons": [
          "外部設定の内容は特定できない。",
          "再構成に必要な入力の組み合わせを固定できる。",
          "参照先が変化すれば結果も変わる。",
          "外部参照の条件は変わらない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 69,
        "category": "GitOps の原則",
        "prompt": "閉店後に機器を交換したところ、新しい機器は初期状態だった。設定の保存先に新規コミットはない。自動取得の利点を活かす復旧方法はどれか。",
        "choices": [
          "次回の仕様変更まで初期状態で待つ",
          "旧機器の稼働開始時刻だけを転記する",
          "新しい機器の初期値を承認済みの目標とみなす",
          "新しい機器の管理エージェントが既存の承認済み宣言を読み取る"
        ],
        "correct": 3,
        "reasons": [
          "現行の目標は既に存在する。",
          "設定内容を復元できない。",
          "機器の入れ替えだけで目標は変わらない。",
          "意図した変更がなくても必要なときに目標を取得できる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 70,
        "category": "GitOps の原則",
        "prompt": "フロアごとに案内端末を6台稼働させる。最初の調整で4台から5台まで増えた。次の判断に使う情報の組み合わせはどれか。",
        "choices": [
          "目標6台と再観測した5台",
          "目標6台と調整前の4台だけ",
          "増設を依頼した2台と目標6台だけ",
          "申請番号と担当者名だけ"
        ],
        "correct": 0,
        "reasons": [
          "直近の結果を反映すると不足は1台だ。",
          "既に増えた1台を見落とす。",
          "実際に増えた台数が分からない。",
          "現状との差を計算できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 71,
        "category": "GitOps の原則",
        "prompt": "あるシステムは10分ごとに設定を取得し直すが、現場の状態を一度も読み取らない。取得回数を増やすだけでは補えない要件はどれか。",
        "choices": [
          "保存先へのアクセス頻度を上げること",
          "実際の状態を観測し、目標との差に基づいて調整すること",
          "保存先の新版をより早く見つけること",
          "取得処理の実行記録を増やすこと"
        ],
        "correct": 1,
        "reasons": [
          "取得間隔を短くすれば頻度は上がる。",
          "保存先の取得回数だけでは現場の結果は分からない。",
          "取得頻度を上げると検出までの待ち時間を短縮できる。",
          "取得ごとに記録すれば回数に応じて増える。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 72,
        "category": "関連実務",
        "prompt": "変更案には必要な承認がそろっているが、GitHub の必須チェックの一つが失敗している。通常の取り込み条件を満たすには何をするか。",
        "choices": [
          "承認者を一人増やすだけ",
          "別の変更案での成功を根拠にする",
          "失敗原因を修正し、対象の変更で必須チェックの合格を確認する",
          "完了予定日を更新する"
        ],
        "correct": 2,
        "reasons": [
          "失敗した検査の結果は変わらない。",
          "今回の差分の確認にならない。",
          "人による承認と必須チェックは別の条件だ。",
          "管理上の日付と検査結果は別だ。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 73,
        "category": "関連実務",
        "prompt": "GitHub で取り込み前にレビューの会話を解決する設定が有効だ。検査と承認が済んだ後も質問が一つ未解決のまま残った。適切な対応はどれか。",
        "choices": [
          "自動検査だけを再実行する",
          "説明欄の文字数を減らす",
          "別の承認を追加するだけ",
          "質問に対応し、関係者が内容を確認して会話を解決済みにする"
        ],
        "correct": 3,
        "reasons": [
          "会話の状態は変わらない。",
          "レビューの質問への対応にならない。",
          "承認数と未解決の会話は別々に判定される。",
          "未解決の指摘を残さないことが取り込み条件に含まれる。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 74,
        "category": "関連実務",
        "prompt": "監査担当が GitHub で先月末と今月末の設定差分を再確認する。両時点のコミット ID は記録済みだ。動き続けるブランチの影響を避けるには何を比較するか。",
        "choices": [
          "今日の main と今日の開発ブランチ",
          "両月のコミット件数だけ",
          "先月末の ID と現在の main",
          "記録した二つのコミット ID"
        ],
        "correct": 3,
        "reasons": [
          "両時点から更新されている可能性がある。",
          "どの設定が変わったかは分からない。",
          "今月末より後の変更が混ざり得る。",
          "比較対象の履歴上の位置を固定できる。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/comparing-commits"
      },
      {
        "number": 75,
        "category": "GitOps のパターン",
        "prompt": "共通設定を利用する東京店と大阪店のうち、大阪店だけサービス名に接頭辞を付けたい。Kustomize で変更範囲を限定するにはどこに指定するか。",
        "choices": [
          "大阪店のオーバーレイ",
          "共通ベースだけ",
          "東京店のオーバーレイ",
          "両店のオーバーレイに同じ接頭辞"
        ],
        "correct": 0,
        "reasons": [
          "共通定義を取り込んだ後、大阪店向けだけに名前の違いを加えられる。",
          "両店が参照する定義に影響する。",
          "変更したい店舗と逆だ。",
          "大阪店だけという条件を満たさない。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/"
      },
      {
        "number": 76,
        "category": "GitOps のパターン",
        "prompt": "アプリのコードと配布設定を同じリポジトリで管理している。設定の変更者が本番への影響をレビュー時に見分けやすくしたい。どの構成が適切か。",
        "choices": [
          "全環境で同じ設定ファイルを都度上書きする",
          "本番用の設定を識別できる専用ディレクトリに分ける",
          "本番向けかどうかを担当者の記憶だけに頼る",
          "反映した後で初めて対象環境を記録する"
        ],
        "correct": 1,
        "reasons": [
          "保存された差分からどの環境の目標かを区別しにくい。",
          "変更したパスから本番用の定義を特定しやすい。",
          "ほかの人が差分を判断しにくい。",
          "レビュー時の判断に間に合わない。"
        ],
        "reference": "https://fluxcd.io/flux/guides/repository-structure/"
      },
      {
        "number": 77,
        "category": "GitOps のパターン",
        "prompt": "社内サービスを新しいクラスタにも展開する。共通定義を更新したときに複製したファイルの修正漏れを減らしたい。どの設計が合うか。",
        "choices": [
          "同じ定義をクラスタ数だけ手でコピーする",
          "各環境で異なるファイル名にするだけ",
          "共通部分を一つのベースに置き、各クラスタから参照する",
          "共通値を各担当者の手順書だけに記載する"
        ],
        "correct": 2,
        "reasons": [
          "変更のたびに各コピーを直す必要がある。",
          "ファイル間の更新は連動しない。",
          "共有箇所を一元化し、個別の差だけを分離できる。",
          "実際の定義への反映漏れが残る。"
        ],
        "reference": "https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/"
      },
      {
        "number": 78,
        "category": "GitOps のパターン",
        "prompt": "本番は検証に合格した特定のコミットだけを参照する設計だ。検証ブランチに新しい変更が取り込まれたとき、次の承認まで本番を同じ版に保つ方法はどれか。",
        "choices": [
          "本番の参照先を合格済みのコミット SHA に固定しておく",
          "本番で検証ブランチの先頭を追跡する",
          "本番の取得間隔だけを延ばす",
          "ブランチ名を運用日誌に書くだけ"
        ],
        "correct": 0,
        "reasons": [
          "ブランチが進んでも指定のコミットは変わらない。",
          "新しい変更まで目標に入る。",
          "次の取得で新しい版が対象になり得る。",
          "記録だけでは参照設定を固定できない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/tracking_strategies/"
      },
      {
        "number": 79,
        "category": "ツール",
        "prompt": "Argo CD のアプリが Git のどの版を追跡する設定かを調べる。ブランチ名やコミット SHA の指定を確認する項目はどれか。",
        "choices": [
          "repoURL",
          "targetRevision",
          "path",
          "destination.namespace"
        ],
        "correct": 1,
        "reasons": [
          "リポジトリの場所を示す。",
          "取得対象のリビジョンを指定する。",
          "リポジトリ内のディレクトリを示す。",
          "反映先の名前空間を示す。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/tracking_strategies/"
      },
      {
        "number": 80,
        "category": "ツール",
        "prompt": "Flux の GitRepository が取得した設定の一部だけを、クラスタの担当範囲として反映する。Kustomization で取得済み成果物の中の対象ディレクトリを選ぶ項目はどれか。",
        "choices": [
          "spec.interval",
          "spec.dependsOn",
          "spec.path",
          "spec.healthChecks"
        ],
        "correct": 2,
        "reasons": [
          "照合の間隔を決める。",
          "先に準備する別の定義を指定する。",
          "マニフェストを読み込む場所を指定する。",
          "反映後に正常性を確認する対象を指定する。"
        ],
        "reference": "https://fluxcd.io/flux/components/kustomize/kustomizations/"
      },
      {
        "number": 81,
        "category": "関連実務",
        "prompt": "GitHub の保護ブランチで、マージ前に取り込み先の最新の変更を反映する設定を有効にした。検査が通った後で main に別の変更が入った。今回の変更案はどう扱うか。",
        "choices": [
          "変更案を最新の main に追従させ、必要な検査結果を改めて確認する",
          "以前の検査に合格していれば追従しなくてよい",
          "main の変更内容は説明欄に書くだけでよい",
          "レビュー担当者を増やせば追従済みになる"
        ],
        "correct": 0,
        "reasons": [
          "厳格な設定では取り込み先に対して最新であることも条件になる。",
          "過去の検査結果だけでは最新の組み合わせを確認できない。",
          "説明の更新はブランチの内容に反映されない。",
          "レビュー人数とブランチの更新状態は別の条件だ。"
        ],
        "reference": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
      },
      {
        "number": 82,
        "category": "GitOps の用語",
        "prompt": "Flux の設計資料で、望ましい状態の取得元と取得する版の条件をひとまとめに表す用語はどれか。",
        "choices": [
          "Artifact",
          "Source",
          "Health",
          "レビュー"
        ],
        "correct": 1,
        "reasons": [
          "取得処理で生成された成果物だ。",
          "設定の所在と取得条件を定義する。",
          "対象が正常に動くかを表す観点だ。",
          "変更案を人が確認する工程だ。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 83,
        "category": "GitOps の用語",
        "prompt": "Flux で設定を取得した後、別のコンポーネントがその内容を使って反映処理を行う。取得側から渡される成果物を何と呼ぶか。",
        "choices": [
          "Receiver",
          "Interval",
          "Artifact",
          "Digest"
        ],
        "correct": 2,
        "reasons": [
          "外部からの通知を受け取る役割だ。",
          "確認の間隔を表す。",
          "取得した内容を後続の処理が利用できる形にしたものだ。",
          "内容を識別する値であり、ファイル群そのものではない。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 84,
        "category": "GitOps の用語",
        "prompt": "新しいクラスタに Flux 自身の構成を導入し、以降はその設定も GitOps で管理するための初期設定を何と呼ぶか。",
        "choices": [
          "ドリフト",
          "レビュー",
          "ロールバック",
          "ブートストラップ"
        ],
        "correct": 3,
        "reasons": [
          "実際の状態が目標から離れる現象だ。",
          "変更内容を評価する作業だ。",
          "以前の状態へ戻す処理だ。",
          "管理を始めるためのコンポーネントと同期の仕組みを用意する。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 85,
        "category": "GitOps の用語",
        "prompt": "複数のコントローラーや組み合わせ可能な API など、Flux の構成管理を支える道具の集合を指す名前はどれか。",
        "choices": [
          "GitOps Toolkit",
          "GitRepository",
          "HelmRelease",
          "Kustomization"
        ],
        "correct": 0,
        "reasons": [
          "専門のツールやコントローラー、API などの総称だ。",
          "取得元を定義する個別のリソースだ。",
          "個別の Helm リリースの目標を表す。",
          "適用対象のリソース群を扱う定義だ。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 86,
        "category": "GitOps の原則",
        "prompt": "夜間の設定変更が承認された。端末は朝まで停止するため、変更時には設定を受け取れない。起動後の自動取得に必要な前提はどれか。",
        "choices": [
          "変更時だけ内容を含む一回限りの通知を送る",
          "停止中の端末を同期成功として記録する",
          "承認時刻だけを端末に残す",
          "起動後もエージェントが保存先の目標を参照できる"
        ],
        "correct": 3,
        "reasons": [
          "端末が停止している間の通知を取り逃す。",
          "記録だけでは内容を受け取れない。",
          "時刻から目標の内容を復元できない。",
          "変更時刻に依存せず承認済みの宣言を取得できる。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 87,
        "category": "GitOps の原則",
        "prompt": "注文処理の目標は毎分の処理能力を一定以上にすることだ。基盤が必要な台数を計算する前提で、実現方法を基盤に任せる宣言はどれか。",
        "choices": [
          "朝9時にサーバーを二つ追加する",
          "負荷表を開いて担当者に電話する",
          "毎分600件以上を処理できる状態を維持する",
          "前回の増設手順をもう一度実行する"
        ],
        "correct": 2,
        "reasons": [
          "時刻と具体的な操作を指定している。",
          "作業の流れしか示していない。",
          "達成すべき条件を記述している。",
          "処理能力の目標値が含まれていない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 88,
        "category": "GitOps の原則",
        "prompt": "監査で、火曜日に承認された版と水曜日の版の中間にも設定変更があったと分かった。毎晩の最新版だけを保存する仕組みの弱点はどれか。",
        "choices": [
          "宣言形式のファイルを保存できない",
          "日中に追加されて戻された版が履歴に残らない場合がある",
          "担当者がレビューできなくなる",
          "必ず同期が停止する"
        ],
        "correct": 1,
        "reasons": [
          "保存頻度は形式を制限しない。",
          "変更の全履歴と一日一回の記録は一致するとは限らない。",
          "保存間隔からレビュー可否は決まらない。",
          "履歴の欠落と同期の稼働は別の問題だ。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/PRINCIPLES.md"
      },
      {
        "number": 89,
        "category": "GitOps の原則",
        "prompt": "拠点の通信が復旧したとき、保存先の目標は版5から版8へ進んでいた。途中の版に必須の移行作業はなく、現在の目標への一致が要件だ。最初に比較する組はどれか。",
        "choices": [
          "復旧時の実測状態と承認済みの版8",
          "版5と版6だけ",
          "版6と版7だけ",
          "切断前の実測状態と版5だけ"
        ],
        "correct": 0,
        "reasons": [
          "現在の目標に対して必要な調整を判断できる。",
          "現在の目標と現場の状態が含まれない。",
          "過去の変更同士の比較になる。",
          "通信断中の変化を反映できない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 90,
        "category": "GitOps の原則",
        "prompt": "新システムはログを中央に送っているが、設定を調整する処理はその結果を一切参照しない。閉ループの管理に近づける設計はどれか。",
        "choices": [
          "ログの保存期間だけを延ばす",
          "ログの形式だけを統一する",
          "適用後の観測結果を次の調整の判断に戻す",
          "画面の更新間隔だけを短くする"
        ],
        "correct": 2,
        "reasons": [
          "保存しても判断に利用されない。",
          "形式をそろえるだけでは制御につながらない。",
          "前の処理が実際に及ぼした影響を次の制御に使える。",
          "見え方が変わっても調整処理は結果を参照しない。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 91,
        "category": "GitOps の原則",
        "prompt": "設定の宣言は不変の履歴として保存され、エージェントも自動取得している。変更時だけ反映し、以後は対象を観測しない構成で未達の原則はどれか。",
        "choices": [
          "版管理と不変性",
          "継続的な状態調整",
          "自動取得",
          "宣言的な記述"
        ],
        "correct": 1,
        "reasons": [
          "履歴の保持は前提で満たされている。",
          "変更の有無にかかわらず実際の状態を観測し続ける必要がある。",
          "取得はエージェントが行っている。",
          "目標は既に宣言として保存されている。"
        ],
        "reference": "https://github.com/open-gitops/documents/blob/main/GLOSSARY.md"
      },
      {
        "number": 92,
        "category": "関連実務",
        "prompt": "チームは自動テストに合格したコード変更を、人の追加判断を挟まず本番へ自動で展開する。この点を明示する用語はどれか。",
        "choices": [
          "コードレビュー",
          "版管理",
          "手動リリース",
          "継続的デプロイ"
        ],
        "correct": 3,
        "reasons": [
          "変更案の評価を指す。",
          "変更の履歴を扱う。",
          "本番反映に人の操作を必要とする。",
          "テストを通った変更を本番へ自動で反映する。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 93,
        "category": "関連実務",
        "prompt": "予約画面の新版をまず利用者の5%に届け、応答時間とエラー率を確認してから対象を広げる。採用している考え方はどれか。",
        "choices": [
          "プログレッシブデリバリー",
          "全利用者への一括切り替え",
          "コードの静的解析だけ",
          "変更履歴の長期保存だけ"
        ],
        "correct": 0,
        "reasons": [
          "段階的に対象を広げながら影響を観測する。",
          "初回から全員を対象にする。",
          "実際の利用状況は測らない。",
          "保存期間では配布対象を制御できない。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 94,
        "category": "GitOps のパターン",
        "prompt": "同じ設定の取得元を複数の Flux コンポーネントが使いたい。取得処理の重複を減らす構成はどれか。",
        "choices": [
          "処理ごとに同じ内容を個別に取得する",
          "共通の Source が作った成果物を複数の処理から参照する",
          "各担当者が手元のコピーを個別に転送する",
          "共有するのは取得時刻だけにする"
        ],
        "correct": 1,
        "reasons": [
          "取得の重複が残る。",
          "取得元を共有し、反映処理と取得処理を分けられる。",
          "配布作業が増え、版の一致も確認しにくい。",
          "内容自体の重複取得は減らない。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 95,
        "category": "GitOps のパターン",
        "prompt": "Git でレビューした宣言を OCI 成果物として登録し、本番の Flux はレジストリから取得する。Gitless GitOps の構成で本番の取得経路にどんな変化があるか。",
        "choices": [
          "変更レビューができなくなる",
          "版の識別が不要になる",
          "レジストリも不要になる",
          "本番コントローラーが Git サーバーを直接参照せずに済む"
        ],
        "correct": 3,
        "reasons": [
          "成果物の作成前にレビューできる。",
          "取得対象の版を引き続き識別する必要がある。",
          "今回の構成ではレジストリが取得元だ。",
          "目標の取得元を OCI レジストリにできる。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 96,
        "category": "GitOps のパターン",
        "prompt": "同じアプリを複数拠点に配布する。Argo CD でクラスタ名などの一覧を入力にし、共通テンプレートから拠点ごとの Application を生成したい。何を組み合わせるか。",
        "choices": [
          "一つの Application の同期履歴とログ",
          "同期の wave 番号とタイムアウト",
          "ApplicationSet と List ジェネレーター",
          "差分表示と正常性表示"
        ],
        "correct": 2,
        "reasons": [
          "記録は拠点別の定義を生成しない。",
          "処理順や時間を変えても拠点の一覧は展開されない。",
          "列挙した値を使い複数の Application を生成できる。",
          "状態を確認する機能であり定義を生成しない。"
        ],
        "reference": "https://argo-cd.readthedocs.io/en/stable/operator-manual/applicationset/"
      },
      {
        "number": 97,
        "category": "GitOps のパターン",
        "prompt": "監査表に「設定取得済み」と「対象環境に適用済み」を分けて記録する。Flux の Source が新しい成果物を作成した後、後者の判断に必要な追加情報はどれか。",
        "choices": [
          "対象環境の反映処理が適用した版とその結果",
          "取得先の URL だけ",
          "成果物のファイルサイズだけ",
          "レビュー担当者の人数だけ"
        ],
        "correct": 0,
        "reasons": [
          "どの版を実際に反映できたかを区別できる。",
          "取得先から適用結果は分からない。",
          "サイズは対象環境での処理を示さない。",
          "承認状況と適用状況は異なる。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      },
      {
        "number": 98,
        "category": "ツール",
        "prompt": "Flux の OCIRepository が追跡するタグは stable のまま、参照先のダイジェストが変わった。次の正常な取得で何が起こるか。",
        "choices": [
          "タグ名が同じなので取得を見送る",
          "取得間隔が自動で延びる",
          "リソース名が新しい値に変わる",
          "新しい成果物が作られる"
        ],
        "correct": 3,
        "reasons": [
          "同じタグでも参照する内容は変わり得る。",
          "取得間隔は設定で決まる。",
          "取得先の更新でリソース名は変わらない。",
          "ダイジェストの違いで新しい版を識別し、成果物を更新する。"
        ],
        "reference": "https://fluxcd.io/flux/components/source/ocirepositories/"
      },
      {
        "number": 99,
        "category": "ツール",
        "prompt": "Flux で承認済みの変更通知を受け、次の定期確認より早く対象リソースの再照合を促したい。受信した Webhook を再照合のきっかけにするリソースはどれか。",
        "choices": [
          "Artifact",
          "HelmRelease",
          "Receiver",
          "GitRepository の interval"
        ],
        "correct": 2,
        "reasons": [
          "取得結果の内容で、通知の受け口ではない。",
          "Helm リリースの目標を定義する。",
          "通知を受けて対象のリソース群の調整を促す。",
          "定期確認の間隔であり通知を受け取る機能ではない。"
        ],
        "reference": "https://fluxcd.io/flux/components/notification/receivers/"
      },
      {
        "number": 100,
        "category": "ツール",
        "prompt": "Flux で Helm リリースの望ましい状態を宣言し、稼働中のリリースがその内容に合うよう管理したい。どのリソースを使うか。",
        "choices": [
          "HelmRepository",
          "HelmRelease",
          "GitRepository",
          "Receiver"
        ],
        "correct": 1,
        "reasons": [
          "チャートの取得元を定義する。",
          "リリースの状態を宣言と照合して必要な反映を行う対象だ。",
          "Git の取得元を定義する。",
          "通知を受けて再照合を促す役割だ。"
        ],
        "reference": "https://fluxcd.io/flux/concepts/"
      }
    ]
  }
};
