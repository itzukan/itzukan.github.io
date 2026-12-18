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
      },
      {
        "number": 21,
        "category": "Linux基礎",
        "prompt": "端末で現在の場所が /home/aya だ。ここから相対パスで reports に移動する。通常のディレクトリだけで構成されている場合、移動後の場所はどこか。",
        "choices": [
          "/reports",
          "/home/aya/reports",
          "/home/reports",
          "/home/aya"
        ],
        "correct": 1,
        "reasons": [
          "先頭にスラッシュがあるとルートが起点になる。",
          "相対パスは現在の場所を起点にする。",
          "一度親へ上がった場合の場所だ。",
          "移動前の場所だ。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 22,
        "category": "Linux基礎",
        "prompt": "ファイル名を変えずに残しつつ、資料を整理するための空のディレクトリを一つ新設したい。使うコマンドはどれか。",
        "choices": [
          "cd",
          "ls",
          "cat",
          "mkdir"
        ],
        "correct": 3,
        "reasons": [
          "作業場所を変更する。",
          "中身を一覧にする。",
          "ファイルの内容を出力する。",
          "指定した名前でディレクトリを作る。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 23,
        "category": "Linux基礎",
        "prompt": "売上一覧を作るコマンドの標準出力を、次の集計コマンドの標準入力へ直接渡したい。シェルのどの記号でつなぐか。",
        "choices": [
          "縦棒のパイプ（|）",
          "セミコロン（;）",
          "スラッシュ（/）",
          "アスタリスク（*）"
        ],
        "correct": 0,
        "reasons": [
          "左の出力を右の入力へつなぐ。",
          "順番に実行するだけで出力は渡さない。",
          "パスの区切りに使う。",
          "ファイル名のパターンなどに使う。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 24,
        "category": "Linux基礎",
        "prompt": "設定用のディレクトリで、先頭がドットのファイルも含めて一覧にしたい。lsにどれを付けるか。",
        "choices": [
          "-l",
          "-t",
          "-a",
          "-r"
        ],
        "correct": 2,
        "reasons": [
          "詳細な形式に変えるだけだ。",
          "更新時刻で並べる。",
          "通常は省略されるドットで始まる名前も表示する。",
          "並び順を反転する。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 25,
        "category": "システム管理基礎",
        "prompt": "サーバーの起動後に、失敗状態になっているsystemdユニットをまとめて点検したい。どの指定が適切か。",
        "choices": [
          "systemctl list-timers",
          "systemctl list-jobs",
          "systemctl --failed",
          "systemctl get-default"
        ],
        "correct": 2,
        "reasons": [
          "タイマーの時刻を調べる。",
          "処理中や待機中のジョブを調べる。",
          "失敗状態に絞った一覧を表示する。",
          "既定の起動ターゲットを表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 26,
        "category": "システム管理基礎",
        "prompt": "二つの拠点で同じ瞬間に記録したログがちょうど9時間ずれて見える。片方はUTC、もう片方は現地時刻の表示かもしれない。timedatectlで最初に比較する項目はどれか。",
        "choices": [
          "NTP service",
          "System clock synchronized",
          "RTC in local TZ",
          "Time zone"
        ],
        "correct": 3,
        "reasons": [
          "同期サービスの稼働状況で表示地域は分からない。",
          "同期済みでも表示する地域は異なり得る。",
          "ハードウェア時計の扱いで、地域名そのものではない。",
          "現地時刻の表示に使われる地域設定を確認できる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html"
      },
      {
        "number": 27,
        "category": "システム管理基礎",
        "prompt": "毎週月曜日の朝に集計サービスを起動したい。systemdで時刻を管理するユニットと実処理を担うユニットの組み合わせはどれか。",
        "choices": [
          "timerで予定を管理しserviceで集計する",
          "serviceで予定を管理しtimerで集計する",
          "mountで予定を管理しswapで集計する",
          "targetだけで曜日を指定する"
        ],
        "correct": 0,
        "reasons": [
          "起動のタイミングと実行する処理を分けられる。",
          "二つの役割が逆だ。",
          "どちらも記憶領域に関係する。",
          "targetはユニットをまとめるためのものだ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html"
      },
      {
        "number": 28,
        "category": "システム管理基礎",
        "prompt": "社内端末の経路表でdefaultと記された経路がある。通常の単一の経路表で、これが使われるのはどんな場合か。",
        "choices": [
          "宛先に完全一致する専用経路があるとき",
          "宛先にもっと具体的な一致がないとき",
          "名前解決で名前が見つからないとき",
          "ファイルの保存先が未指定のとき"
        ],
        "correct": 1,
        "reasons": [
          "その場合は専用経路が優先される。",
          "より長いプレフィックスに一致しない宛先を受け持つ。",
          "経路表はホスト名の登録を調べない。",
          "ネットワークの経路と保存先は別だ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "number": 29,
        "category": "クラウド基礎",
        "prompt": "昼休みだけ注文が増える。負荷の指標に応じてEC2の稼働台数を増減し、閑散時には減らしたい。何を使うか。",
        "choices": [
          "負荷分散だけ",
          "予算の通知だけ",
          "オブジェクトの版管理",
          "EC2 Auto Scaling"
        ],
        "correct": 3,
        "reasons": [
          "既存の受付先へ振り分けるだけでは台数は増えない。",
          "通知だけでは処理能力は変わらない。",
          "ファイルの履歴を保持する機能だ。",
          "グループの台数を需要に応じて調整できる。"
        ],
        "reference": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
      },
      {
        "number": 30,
        "category": "クラウド基礎",
        "prompt": "受付用サーバーは既に3台ある。利用者には一つの入口を案内し、正常なサーバーへ要求を配りたい。何を用意するか。",
        "choices": [
          "ロードバランサー",
          "仮想ディスク",
          "費用レポート",
          "バックアップ"
        ],
        "correct": 0,
        "reasons": [
          "正常性を確認して稼働中の宛先へ振り分けられる。",
          "データを保存する領域だ。",
          "利用額の分析に使う。",
          "復旧用のデータを残すが要求は配らない。"
        ],
        "reference": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
      },
      {
        "number": 31,
        "category": "クラウド基礎",
        "prompt": "商品写真をバケットに保管し、アプリからキーを指定して画像単位で取り出す。どのストレージ方式が合うか。",
        "choices": [
          "ブロックストレージ",
          "共有ファイルシステム",
          "オブジェクトストレージ",
          "プロセス内メモリ"
        ],
        "correct": 2,
        "reasons": [
          "仮想ディスクのようにブロック単位で扱う。",
          "ディレクトリとファイルをたどって扱う。",
          "S3ではバケット内のオブジェクトをキーで識別する。",
          "処理終了後も残す保管先には向かない。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
      },
      {
        "number": 32,
        "category": "クラウド基礎",
        "prompt": "先月のAWS費用が前月より増えた。過去の実績をサービス別にまとめ、増加の大きいサービスを見つけたい。どれが適切か。",
        "choices": [
          "予算超過のメールだけ",
          "AWS Cost Explorer",
          "EC2の台数だけ",
          "S3のファイル数だけ"
        ],
        "correct": 1,
        "reasons": [
          "通知だけではサービス別の増減を比較できない。",
          "期間やサービスで費用を集計して推移を比較できる。",
          "他サービスの料金を含めて調べられない。",
          "ファイル数だけで全体の利用料金は分からない。"
        ],
        "reference": "https://docs.aws.amazon.com/cost-management/latest/userguide/cost-explorer-what-is.html"
      },
      {
        "number": 33,
        "category": "セキュリティ基礎",
        "prompt": "保管中のデータと送信中のデータを区別して点検する。S3のサーバー側暗号化が直接保護するものはどれか。",
        "choices": [
          "端末とS3の間の通信経路",
          "保存されたオブジェクトの内容",
          "利用者の本人確認",
          "誤更新前の版の保持"
        ],
        "correct": 1,
        "reasons": [
          "通信中の保護にはHTTPSなどを使う。",
          "サービス側でデータを暗号化して保管する。",
          "認証の仕組みが担当する。",
          "履歴を残す機能はバージョニングだ。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "number": 34,
        "category": "セキュリティ基礎",
        "prompt": "EC2上の集計アプリが、許可された保存先だけにアクセスする。固定のアクセスキーをアプリ内に保存せず必要な権限を渡すにはどうするか。",
        "choices": [
          "担当者の個人アカウントを共有する",
          "全サービスを管理できるロールを割り当てる",
          "必要な操作に絞ったIAMロールを割り当てる",
          "保存先の名称だけ変更する"
        ],
        "correct": 2,
        "reasons": [
          "人の作業とアプリの処理を区別しづらい。",
          "集計に必要な範囲を超える。",
          "一時的な認証情報でアプリに必要な権限を渡せる。",
          "名前を変えても権限は付与されない。"
        ],
        "reference": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
      },
      {
        "number": 35,
        "category": "セキュリティ基礎",
        "prompt": "AWSでアプリ用サーバーからデータベースへの接続を管理する。データベース側のセキュリティグループで、必要な通信だけを許可する設計はどれか。",
        "choices": [
          "接続元をアプリ用グループ、宛先ポートを必要な番号に限定",
          "接続元だけを限定して全ポートを許可",
          "ポートだけを限定して全接続元を許可",
          "受信許可を一つも設けない"
        ],
        "correct": 0,
        "reasons": [
          "同じVPC内で通信元と用途の両方を絞れる。",
          "不要な用途まで許す。",
          "アプリ以外も接続元に含む。",
          "必要な新規接続も受け付けられない。"
        ],
        "reference": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "number": 36,
        "category": "DevOps基礎",
        "prompt": "Dockerで日報アプリのコンテナを作り直しても、生成した帳票を同じホストで引き続き使いたい。Dockerが管理する保存領域を選ぶならどれか。",
        "choices": [
          "コンテナの書き込み層だけ",
          "プロセス内の変数",
          "一時的なメモリ上の領域",
          "名前付きボリューム"
        ],
        "correct": 3,
        "reasons": [
          "コンテナの削除とともに失われる。",
          "プロセスの終了で失われる。",
          "停止をまたぐ保管には向かない。",
          "コンテナと別の寿命を持ち、作り直した後も取り付けられる。"
        ],
        "reference": "https://docs.docker.com/engine/storage/volumes/"
      },
      {
        "number": 37,
        "category": "DevOps基礎",
        "prompt": "作業用ブランチで帳票の修正が終わった。GitHubで統合前の差分について、行単位でレビューを依頼したい。何を作るか。",
        "choices": [
          "プルリクエスト",
          "リリースタグ",
          "作業用ディレクトリ",
          "マイルストーン"
        ],
        "correct": 0,
        "reasons": [
          "変更案を示し、差分へのコメントや承認を集められる。",
          "特定の版を識別する目印だ。",
          "ファイルの置き場所でレビューの場にはならない。",
          "関連する作業のまとまりを追跡する。"
        ],
        "reference": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
      },
      {
        "number": 38,
        "category": "DevOps基礎",
        "prompt": "公開前の注文画面を、利用者の注文や売上に影響を与えずに本番に近い条件で確認したい。どこに配備するか。",
        "choices": [
          "実注文を受け付ける本番環境",
          "ソースコードの保管場所だけ",
          "課題管理画面",
          "テストデータと検証用の接続先を使うステージング環境"
        ],
        "correct": 3,
        "reasons": [
          "確認操作が実データに影響し得る。",
          "動作中のサービスを確認できない。",
          "作業状況を追う場所でアプリの実行環境ではない。",
          "本番から分離して配備後の確認ができる。"
        ],
        "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments"
      },
      {
        "number": 39,
        "category": "アプリケーションと開発支援",
        "prompt": "来月のリリースに向けて、複数のIssueとプルリクエストをまとめ、期限と進捗を追いたい。GitHubのどの機能が合うか。",
        "choices": [
          "単一のコミットID",
          "マイルストーン",
          "行コメント",
          "個人の通知設定"
        ],
        "correct": 1,
        "reasons": [
          "一件の変更履歴を識別する。",
          "複数の作業を同じ達成目標に関連付けられる。",
          "差分の特定箇所について議論する。",
          "受け取る連絡を調整する。"
        ],
        "reference": "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones"
      },
      {
        "number": 40,
        "category": "セキュリティ基礎",
        "prompt": "毎晩のバックアップから実際に資料を戻せるか確認したい。業務中のデータを変えずに、復旧の可否を最も直接確認する方法はどれか。",
        "choices": [
          "保存件数を数える",
          "完了メールだけを確認する",
          "隔離した検証先に復元して内容を照合する",
          "保管費用を調べる"
        ],
        "correct": 2,
        "reasons": [
          "件数だけでは読み出せるか分からない。",
          "保存処理の成功と復元の成否は別に確認する。",
          "元の資料を保ったまま復元処理とデータの利用可否を確かめられる。",
          "料金は復元の成功を示さない。"
        ],
        "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
      },
      {
        "number": 41,
        "category": "Linux基礎",
        "prompt": "端末で「月次 報告」という空白を含む一つのディレクトリへ移動したい。シェルが名前を二つの引数に分けない書き方はどれか。",
        "choices": [
          "cd 月次 報告",
          "cd 月次/報告",
          "cd 月次報告",
          "cd \"月次 報告\""
        ],
        "correct": 3,
        "reasons": [
          "空白が引数の区切りになる。",
          "二階層のパスになる。",
          "空白のない別の名前だ。",
          "引用符で囲むと空白を含めて一つの引数になる。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 42,
        "category": "Linux基礎",
        "prompt": "作業用ディレクトリにある通常ファイルのうち、ファイル名の末尾が .csv のものを対象にしたい。ドットで始まる名前はない。使うパターンはどれか。",
        "choices": [
          "*.csv",
          "csv*",
          "*.csv*",
          "*.txt"
        ],
        "correct": 0,
        "reasons": [
          "任意の名前の後に .csv が続くものに一致する。",
          "先頭がcsvの名前を選ぶ。",
          ".csvの後ろに文字が続く名前も含む。",
          "末尾が .txt のものを選ぶ。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 43,
        "category": "Linux基礎",
        "prompt": "日報ファイルを閉じた後、同じディレクトリ内で名前だけ変更したい。変更後の名前はまだ使われていない。どのコマンドを使うか。",
        "choices": [
          "cp",
          "ls",
          "mv",
          "mkdir"
        ],
        "correct": 2,
        "reasons": [
          "元の名前のファイルも残る。",
          "一覧を表示する。",
          "同じ場所で新しい名前を指定すると改名できる。",
          "新しいディレクトリを作成する。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 44,
        "category": "Linux基礎",
        "prompt": "二つの短いテキストファイルを、指定した順に続けて端末に表示したい。内容を並べ替えずに表示するコマンドはどれか。",
        "choices": [
          "sort",
          "cat",
          "pwd",
          "ls"
        ],
        "correct": 1,
        "reasons": [
          "行を並べ替える。",
          "引数の順にファイルの内容を標準出力へ送る。",
          "現在のディレクトリを表示する。",
          "ファイル名などの情報を表示する。"
        ],
        "reference": "https://documentation.ubuntu.com/desktop/en/latest/tutorial/the-linux-command-line-for-beginners/"
      },
      {
        "number": 45,
        "category": "システム管理基礎",
        "prompt": "Ubuntuで画像処理ツールの正確なパッケージ名が分からない。パッケージ一覧は更新済みで、インストール前にキーワードで候補を探したい。どの操作か。",
        "choices": [
          "apt install",
          "apt search",
          "apt update",
          "apt upgrade"
        ],
        "correct": 1,
        "reasons": [
          "指定したパッケージの導入を行う。",
          "名前や説明から候補を検索できる。",
          "配布元から一覧を更新する。",
          "導入済みパッケージの更新を行う。"
        ],
        "reference": "https://documentation.ubuntu.com/server/how-to/software/package-management/"
      },
      {
        "number": 46,
        "category": "システム管理基礎",
        "prompt": "新しいディスクを接続した。変更を加える前に、ディスクとその下のパーティションの親子関係をツリーで見たい。どれを使うか。",
        "choices": [
          "ls",
          "ps",
          "lsblk",
          "ip address show"
        ],
        "correct": 2,
        "reasons": [
          "通常はディレクトリの内容を表示する。",
          "プロセスを表示する。",
          "ブロックデバイスを階層で確認できる。",
          "ネットワークのアドレスを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 47,
        "category": "システム管理基礎",
        "prompt": "資料用ディスクは手動で取り付けると使えるが、再起動後には所定の場所で使えない。従来のファイルシステム設定表で、起動時の取り付け先を確認するファイルはどれか。",
        "choices": [
          "/etc/fstab",
          "/etc/hosts",
          "/etc/passwd",
          "/etc/hostname"
        ],
        "correct": 0,
        "reasons": [
          "対象のファイルシステムやマウント先を記録する。",
          "ホスト名とIPアドレスを対応付ける。",
          "ローカル利用者の登録情報を記録する。",
          "端末自身のホスト名を記録する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/fstab.5.html"
      },
      {
        "number": 48,
        "category": "システム管理基礎",
        "prompt": "異動でチームのメンバーが頻繁に変わる。共有資料のアクセス権を一人ずつ全ファイルに設定し直す手間を減らし、個人の識別も保ちたい。どの管理方法が合うか。",
        "choices": [
          "全員で一つのアカウントを使う",
          "利用者全員に資料を公開する",
          "個人ごとに資料を複製する",
          "個人アカウントをチーム用グループに所属させる"
        ],
        "correct": 3,
        "reasons": [
          "作業した個人の区別が難しくなる。",
          "チーム外にも範囲が広がる。",
          "版の管理や更新作業が増える。",
          "資料側でグループに権限を設定し、所属の変更で管理できる。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-users-and-groups_configuring-basic-system-settings"
      },
      {
        "number": 49,
        "category": "クラウド基礎",
        "prompt": "EC2の仮想サーバーで自社が管理するLinuxを使っている。AWSの責任共有モデルで、利用者側が計画する作業はどれか。",
        "choices": [
          "データセンターの入館管理",
          "物理サーバーの部品交換",
          "ゲストOSの更新",
          "施設の非常用電源の保守"
        ],
        "correct": 2,
        "reasons": [
          "施設の物理管理はAWSが担う。",
          "基盤のハードウェアはAWSが管理する。",
          "仮想マシン内のOSは利用者側が管理する。",
          "設備の維持はAWSの範囲だ。"
        ],
        "reference": "https://aws.amazon.com/compliance/shared-responsibility-model/"
      },
      {
        "number": 50,
        "category": "クラウド基礎",
        "prompt": "注文データをSQLで扱いたい。データベースサーバーの準備や自動バックアップなどの運用負担を減らせるAWSのマネージドサービスはどれか。",
        "choices": [
          "Amazon RDS",
          "Amazon S3",
          "Amazon EC2に自分でDBを導入",
          "Amazon CloudFront"
        ],
        "correct": 0,
        "reasons": [
          "リレーショナルデータベースの管理作業を支援する。",
          "オブジェクトの保存が主な役割だ。",
          "DBの導入や保守を自分で担う部分が増える。",
          "コンテンツ配信を担う。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
      },
      {
        "number": 51,
        "category": "クラウド基礎",
        "prompt": "海外の利用者に同じ商品画像を配信している。利用者に近い配信拠点に画像をキャッシュして待ち時間を減らすサービスはどれか。",
        "choices": [
          "AWS Budgets",
          "Amazon RDS",
          "AWS IAM",
          "Amazon CloudFront"
        ],
        "correct": 3,
        "reasons": [
          "予算を管理する。",
          "リレーショナルデータベースを管理する。",
          "利用主体と権限を管理する。",
          "エッジ拠点からキャッシュしたコンテンツを配信できる。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
      },
      {
        "number": 52,
        "category": "クラウド基礎",
        "prompt": "S3に保管する商品画像について、画像本体を変えずに撮影部署名を付加情報としてアップロード時に保存したい。どれを使うか。",
        "choices": [
          "Content-Length",
          "ユーザー定義メタデータ",
          "Last-Modified",
          "ストレージクラス"
        ],
        "correct": 1,
        "reasons": [
          "データの長さを示す。",
          "利用者が独自のキーと値を付けられる。",
          "最終更新日時を示す。",
          "保管方式を選ぶための情報だ。"
        ],
        "reference": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html"
      },
      {
        "number": 53,
        "category": "セキュリティ基礎",
        "prompt": "社内サイトの公開証明書を更新する準備として、証明書を発行した認証局の名前を確認したい。見る項目はどれか。",
        "choices": [
          "Issuer",
          "Subject",
          "Not After",
          "Serial Number"
        ],
        "correct": 0,
        "reasons": [
          "証明書の発行者を示す。",
          "証明書の対象を示す。",
          "有効期間の終了を示す。",
          "同じ発行者が発行した証明書を区別する番号だ。"
        ],
        "reference": "https://docs.openssl.org/3.0/man1/openssl-x509/"
      },
      {
        "number": 54,
        "category": "セキュリティ基礎",
        "prompt": "Linuxの通常ファイルで、所有者には読み書き、同じグループには読み取り、それ以外には何も許可しない。実行権限も不要なとき、対応する権限表示はどれか。",
        "choices": [
          "rw-r--r--",
          "rw-rw----",
          "r--r-----",
          "rw-r-----"
        ],
        "correct": 3,
        "reasons": [
          "その他にも読み取りを許す。",
          "グループに書き込みまで許す。",
          "所有者の書き込みが不足する。",
          "所有者は読み書き、グループは読み取りのみで、その他は権限なしだ。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-file-system-permissions_configuring-basic-system-settings"
      },
      {
        "number": 55,
        "category": "DevOps基礎",
        "prompt": "開発者が交代しても同じ手順でコンテナイメージをビルドしたい。ベースイメージやファイルのコピーなどを記述して管理するものはどれか。",
        "choices": [
          "コンテナの実行ログ",
          "Dockerfile",
          "ボリューム",
          "イメージのタグ"
        ],
        "correct": 1,
        "reasons": [
          "実行時の出力でビルド手順の定義ではない。",
          "イメージを組み立てる命令を記述する。",
          "データを保持する領域だ。",
          "イメージを参照する名前で手順は記述しない。"
        ],
        "reference": "https://docs.docker.com/build/concepts/dockerfile/"
      },
      {
        "number": 56,
        "category": "DevOps基礎",
        "prompt": "開発用のWebアプリとデータベースを別々のコンテナとして動かす。サービス間のネットワークや保存領域も一つの構成で共有したい。何を使うか。",
        "choices": [
          "git status",
          "単一のイメージタグ",
          "Docker Compose",
          "ログファイル"
        ],
        "correct": 2,
        "reasons": [
          "ファイルの変更状況を確認する。",
          "一つのイメージの参照だけでは構成全体を表せない。",
          "複数のサービスやネットワーク、ボリュームをまとめて定義できる。",
          "実行結果を残すもので配備構成は定義しない。"
        ],
        "reference": "https://docs.docker.com/compose/intro/compose-application-model/"
      },
      {
        "number": 57,
        "category": "DevOps基礎",
        "prompt": "リリースした時点のコミットにv1.2という目印を付け、次の開発でブランチが進んでもその版を参照したい。Gitの何を使うか。",
        "choices": [
          "現在の作業ブランチだけ",
          "差分表示",
          "タグ",
          "作業ツリー"
        ],
        "correct": 2,
        "reasons": [
          "新しいコミットに伴って参照先が進む。",
          "変更点を見る機能で目印を保存しない。",
          "特定の時点を名前で参照できる。",
          "編集中のファイルは変化する。"
        ],
        "reference": "https://git-scm.com/book/en/v2/Git-Basics-Tagging"
      },
      {
        "number": 58,
        "category": "DevOps基礎",
        "prompt": "GitHub Actionsでテスト結果のHTMLを、実行環境が終了した後もチームがダウンロードできるようにしたい。保管期間を決めて残す対象はどれか。",
        "choices": [
          "ランナーの一時ファイルだけ",
          "環境変数の名前だけ",
          "ブランチ名",
          "ワークフローの成果物"
        ],
        "correct": 3,
        "reasons": [
          "実行環境の破棄後に取得できる保証がない。",
          "HTMLファイルの内容は保持されない。",
          "コードの参照で実行結果の保存先ではない。",
          "実行中に生成したファイルを保存し、後から取得できる。"
        ],
        "reference": "https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts"
      },
      {
        "number": 59,
        "category": "アプリケーションと開発支援",
        "prompt": "写真の注文受付後、時間のかかる印刷用画像の生成は別の処理に任せたい。混雑時にも依頼をいったん蓄えて順次処理できる仕組みはどれか。",
        "choices": [
          "メッセージキュー",
          "同期処理の完了まで受付画面を待たせる",
          "DNSの設定変更",
          "画面の配色変更"
        ],
        "correct": 0,
        "reasons": [
          "受付側が依頼を入れ、処理側が取り出すことで両者の速度差を吸収できる。",
          "受付が画像生成の完了に依存する。",
          "名前解決では処理依頼を蓄えられない。",
          "処理の分担や順番待ちは変わらない。"
        ],
        "reference": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html"
      },
      {
        "number": 60,
        "category": "アプリケーションと開発支援",
        "prompt": "新しい予約機能の開発を、画面、通知、テストの三つの作業に分けたい。大きなIssueとの親子関係を明示し、それぞれ担当者を決めて追跡するにはどうするか。",
        "choices": [
          "一つのコメントに担当者名だけ列挙する",
          "親IssueにサブIssueを追加する",
          "リリースタグを三つ作る",
          "親Issueのタイトルだけ変更する"
        ],
        "correct": 1,
        "reasons": [
          "独立した作業単位として状態を追えない。",
          "各作業を独立したIssueとして扱い、親との関係も残せる。",
          "コードの時点を示す機能で作業の親子関係は表せない。",
          "個別の作業項目は作成されない。"
        ],
        "reference": "https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues"
      }
    ]
  }
};
