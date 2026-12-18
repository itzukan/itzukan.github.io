window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Linux基礎",
        "prompt": "端末でいくつかのフォルダーを移動した後、現在いるディレクトリの絶対パスを表示したい。どのコマンドを使うか。",
        "choices": [
          "ls",
          "cd",
          "pwd",
          "mkdir"
        ],
        "correct": 2,
        "reasons": [
          "通常はディレクトリの中身を一覧にする。",
          "作業ディレクトリを変更する。",
          "現在の作業ディレクトリのパスを表示する。",
          "新しいディレクトリを作る。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 2,
        "category": "Linux基礎",
        "prompt": "提出用の資料を別のフォルダーに複製し、元のファイルも残したい。新しい通常ファイルとして複製するコマンドはどれか。",
        "choices": [
          "cp",
          "mv",
          "cat",
          "pwd"
        ],
        "correct": 0,
        "reasons": [
          "内容をコピーして元のファイルを残す。",
          "移動すると元の場所からファイルがなくなる。",
          "単独では内容を標準出力に表示する。",
          "現在の作業場所を表示する。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 3,
        "category": "Linux基礎",
        "prompt": "集計プログラムの処理状況を調べるため、psの出力からその実行中のプロセスを識別する番号を読みたい。どの列を見るか。",
        "choices": [
          "PPID",
          "USER",
          "TIME",
          "PID"
        ],
        "correct": 3,
        "reasons": [
          "親プロセスの識別番号だ。",
          "実行主体となるユーザーを表す。",
          "消費したCPU時間を示す。",
          "個々のプロセスに付く識別番号だ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/ps.1.html"
      },
      {
        "number": 4,
        "category": "Linux基礎",
        "prompt": "自分のLinux端末で、有線と無線の各インターフェースに割り当てられたIPアドレスを一覧にしたい。どれを使うか。",
        "choices": [
          "pwd",
          "ip address show",
          "ps",
          "date"
        ],
        "correct": 1,
        "reasons": [
          "作業ディレクトリを表示する。",
          "各インターフェースのアドレス情報を表示する。",
          "プロセスの状態を表示する。",
          "日時を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-address.8.html"
      },
      {
        "number": 5,
        "category": "システム管理基礎",
        "prompt": "Ubuntuでパッケージを選ぶ前に、配布元から手元のパッケージ一覧だけを更新したい。APTのどの操作か。",
        "choices": [
          "apt upgrade",
          "apt update",
          "apt install",
          "apt search"
        ],
        "correct": 1,
        "reasons": [
          "導入済みパッケージの更新を行う。",
          "配布元のパッケージ情報を取得する。",
          "指定したパッケージを導入する。",
          "手元の情報からパッケージを検索する。"
        ],
        "reference": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
      },
      {
        "number": 6,
        "category": "システム管理基礎",
        "prompt": "社内の印刷サービスについて、現在の状態と直近のログを人がまとめて読みたい。systemctlのどの操作が適切か。",
        "choices": [
          "enable",
          "restart",
          "list-timers",
          "status"
        ],
        "correct": 3,
        "reasons": [
          "自動起動の設定に使う。",
          "サービスを再起動する。",
          "タイマーの予定を調べる。",
          "稼働状態やプロセスの情報と、参照可能な最近のログを表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 7,
        "category": "システム管理基礎",
        "prompt": "処理を実行しながら、新しくジャーナルに届く記録を同じ画面で読み続けたい。journalctlにどれを付けるか。",
        "choices": [
          "--follow",
          "--reverse",
          "--disk-usage",
          "--list-boots"
        ],
        "correct": 0,
        "reasons": [
          "新しい記録が入るたびに表示を続ける。",
          "記録を新しい順に表示する。",
          "保存に使っている容量を表示する。",
          "記録の残っている起動履歴を一覧にする。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 8,
        "category": "システム管理基礎",
        "prompt": "社内サイトの名前をIPアドレスに変換できるか確認したい。systemd-resolvedが稼働する端末で、ホスト名を渡して調べる操作はどれか。",
        "choices": [
          "ip address show",
          "systemctl list-timers",
          "resolvectl query",
          "journalctl --disk-usage"
        ],
        "correct": 2,
        "reasons": [
          "端末自身のアドレスを調べる。",
          "定期処理の実行予定を調べる。",
          "指定した名前の解決結果を確認できる。",
          "ログの使用容量を調べる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html"
      },
      {
        "number": 9,
        "category": "クラウド基礎",
        "prompt": "既存の業務アプリをクラウドに移す。担当者がゲストOSを選んで更新し、必要なソフトを導入できる仮想サーバーが欲しい。AWSではどれを選ぶか。",
        "choices": [
          "Amazon S3",
          "AWS Lambda",
          "AWS Budgets",
          "Amazon EC2"
        ],
        "correct": 3,
        "reasons": [
          "ファイルなどをオブジェクトとして保存する。",
          "関数を実行する基盤で、常設のゲストOSを管理する用途とは異なる。",
          "費用や使用量の予算を管理する。",
          "仮想サーバーを用意してゲストOSを管理できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
      },
      {
        "number": 10,
        "category": "クラウド基礎",
        "prompt": "一つのAWSリージョン内で、特定のアベイラビリティーゾーンが停止しても別の場所で受付を続けたい。配置先の選び方はどれか。",
        "choices": [
          "同じゾーンで台数だけ増やす",
          "同じサーバーで処理を二つ起動する",
          "異なるゾーンに受付サーバーを分散する",
          "同じゾーンでディスクだけ増やす"
        ],
        "correct": 2,
        "reasons": [
          "ゾーン全体の停止が全台に及ぶ。",
          "サーバー自体の停止にも影響される。",
          "一つのゾーンに依存せず、正常な側に振り分ける構成を取れる。",
          "受付処理の別の稼働場所はできない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html"
      },
      {
        "number": 11,
        "category": "クラウド基礎",
        "prompt": "写真が保存されたときだけ短時間の縮小処理を行う。サーバーの準備や保守をサービス側に任せ、イベントに応じて関数を動かしたい。どれが適切か。",
        "choices": [
          "AWS Lambda",
          "Amazon EC2の常時稼働",
          "Amazon S3のバージョニング",
          "AWS Budgets"
        ],
        "correct": 0,
        "reasons": [
          "イベントを契機に関数を実行できる。",
          "仮想サーバーの運用管理が必要になる。",
          "過去の内容を残す機能で画像を加工しない。",
          "費用などの管理に使う。"
        ],
        "reference": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
      },
      {
        "number": 12,
        "category": "クラウド基礎",
        "prompt": "月末を待たず、今月の予測費用が予算を超えそうなときに担当者が通知を受けたい。AWS Budgetsで何を設定するか。",
        "choices": [
          "実績費用が予算を超えた場合だけ通知",
          "予測費用に対するしきい値通知",
          "前月の請求書だけを保存",
          "利用サービスの名前だけを一覧化"
        ],
        "correct": 1,
        "reasons": [
          "実際に超えるまで条件を満たさない。",
          "実績が予算に届く前でも予測に基づき通知できる。",
          "当月の予測に連動しない。",
          "金額の予測や通知条件がない。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html"
      },
      {
        "number": 13,
        "category": "セキュリティ基礎",
        "prompt": "棚卸し担当者は、指定された保管場所の一覧と内容を確認するだけでよい。最小権限の考え方に合うのはどれか。",
        "choices": [
          "対象を限定し必要な一覧と読み取りだけを許可",
          "全社の保管場所に読み取りを許可",
          "対象の書き換えも許可",
          "対象の一覧だけを許可"
        ],
        "correct": 0,
        "reasons": [
          "作業に必要な範囲と操作に絞れる。",
          "担当外の情報まで対象になる。",
          "確認業務に更新は必要ない。",
          "内容の確認まで行えない。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
      },
      {
        "number": 14,
        "category": "セキュリティ基礎",
        "prompt": "日々更新する価格表をS3の同じキーで保存する。更新前の版も残し、誤って上書きしたときに前の内容を取り出したい。どの設定が合うか。",
        "choices": [
          "保存先の表示名だけを変える",
          "最新版だけを毎回同じ場所に上書きする",
          "更新前からバージョニングを有効にする",
          "費用の通知を有効にする"
        ],
        "correct": 2,
        "reasons": [
          "過去の版を保持する仕組みは増えない。",
          "履歴がなければ前の版を選べない。",
          "同じキーでも版ごとの内容を保持できる。",
          "金額の通知はデータの履歴を作らない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"
      },
      {
        "number": 15,
        "category": "セキュリティ基礎",
        "prompt": "管理画面へのサインインで、パスワードに加えて別の種類の要素でも本人を確認したい。どの構成が当てはまるか。",
        "choices": [
          "同じパスワードを二回入力する",
          "パスワードと手元の認証器を組み合わせる",
          "秘密の質問を二つ用意する",
          "利用者名の文字数を増やす"
        ],
        "correct": 1,
        "reasons": [
          "同じ要素を繰り返している。",
          "知識と所持という異なる要素を利用する。",
          "どちらも記憶している情報に依存する。",
          "識別名の長さは認証要素を増やさない。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
      },
      {
        "number": 16,
        "category": "DevOps基礎",
        "prompt": "開発チームが同じアプリの実行環境を配布し、そこから複数の実行単位を起動したい。Dockerのイメージとコンテナの関係はどれか。",
        "choices": [
          "イメージは実行中のプロセスだけを指す",
          "起動のたびにイメージが消える",
          "コンテナごとに物理サーバーが必要",
          "一つのイメージから複数のコンテナを起動できる"
        ],
        "correct": 3,
        "reasons": [
          "停止中でも配布用のイメージは保持できる。",
          "同じひな型を繰り返し利用できる。",
          "同じホスト上で複数のコンテナを動かせる。",
          "イメージは実行に必要な内容をまとめたひな型だ。"
        ],
        "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
      },
      {
        "number": 17,
        "category": "DevOps基礎",
        "prompt": "コード変更のたびに、統合前に自動テストを走らせたい。GitHub Actionsでこの目的に合う運用はどれか。",
        "choices": [
          "月末だけ手作業で確認",
          "本番配備後に初めてテスト",
          "ファイル名だけを記録",
          "プルリクエストの作成や更新でテストを実行"
        ],
        "correct": 3,
        "reasons": [
          "変更時点では結果が出ない。",
          "統合前の確認に間に合わない。",
          "動作の正しさは検証できない。",
          "変更ごとに結果をレビューに使える。"
        ],
        "reference": "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions"
      },
      {
        "number": 18,
        "category": "DevOps基礎",
        "prompt": "安定版の履歴を進めずに、新しい帳票の変更を別の開発ラインとして記録したい。Gitで使う仕組みはどれか。",
        "choices": [
          "コミットの一覧表示",
          "作業用ブランチ",
          "差分表示",
          "ファイル名の変更だけ"
        ],
        "correct": 1,
        "reasons": [
          "既存履歴を読むだけだ。",
          "安定版とは別の参照を進めて変更を記録できる。",
          "内容の違いを調べる操作だ。",
          "履歴を分ける仕組みにはならない。"
        ],
        "reference": "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
      },
      {
        "number": 19,
        "category": "アプリケーションと開発支援",
        "prompt": "利用者から、集計画面で日付を指定できるようにしてほしいと依頼された。GitHubで要望と担当者、議論を一件にまとめて追跡する単位はどれか。",
        "choices": [
          "コミットID",
          "リリース用タグ",
          "Issue",
          "ワークフローの実行ログ"
        ],
        "correct": 2,
        "reasons": [
          "特定の変更を識別する値だ。",
          "公開版などの目印に使う。",
          "要望の記録、担当者の割り当て、コメントでの相談に使える。",
          "自動処理の経過や結果を記録する。"
        ],
        "reference": "https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues"
      },
      {
        "number": 20,
        "category": "アプリケーションと開発支援",
        "prompt": "MITライセンスのライブラリを丸ごと含めてアプリを配布する。ライセンスの条件として配布物に残すものはどれか。",
        "choices": [
          "著作権表示と許諾文",
          "著者名だけ",
          "社内の作業チケットだけ",
          "ライブラリ名だけ"
        ],
        "correct": 0,
        "reasons": [
          "複製を配布する際に両方の表示を含める条件がある。",
          "許諾文などが不足する。",
          "利用者にライセンスの表示が届かない。",
          "名称だけでは必要な表示を満たさない。"
        ],
        "reference": "https://choosealicense.com/licenses/mit/"
      }
    ]
  }
};
