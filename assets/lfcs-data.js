window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "運用と配備",
        "prompt": "日報サービスが今動いているかを確認したい。自動起動の設定とは別に、現在の稼働状態を判定するsystemctlの操作はどれか。",
        "choices": [
          "is-enabled",
          "list-timers",
          "cat",
          "is-active"
        ],
        "correct": 3,
        "reasons": [
          "起動時などの有効化設定を調べる。",
          "タイマーの実行予定を表示する。",
          "ユニットの定義ファイルを表示する。",
          "指定したユニットが現在アクティブかを調べる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 2,
        "category": "運用と配備",
        "prompt": "管理者がサービスのユニットファイルを編集した。サービスの再起動とは別に、systemdにユニット定義を読み直させる操作はどれか。",
        "choices": [
          "daemon-reload",
          "reload",
          "status",
          "is-failed"
        ],
        "correct": 0,
        "reasons": [
          "管理側が定義を読み直し依存関係も再構築する。",
          "対応するサービス自身に設定の再読込を要求する。",
          "稼働状況を表示する。",
          "失敗状態かどうかを確認する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 3,
        "category": "運用と配備",
        "prompt": "毎朝6時に集計を開始したい。前回実行からの経過時間ではなく暦に沿って指定するタイマー項目はどれか。",
        "choices": [
          "OnBootSec",
          "OnActiveSec",
          "OnCalendar",
          "OnUnitInactiveSec"
        ],
        "correct": 2,
        "reasons": [
          "OS起動からの時間を指定する。",
          "タイマーの有効化からの時間を指定する。",
          "曜日や時刻などのカレンダー表現を使える。",
          "対象ユニットが非アクティブになってからの時間を指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html"
      },
      {
        "number": 4,
        "category": "運用と配備",
        "prompt": "一度だけデータを整形して終了する処理がある。処理の終了まで起動完了を待たせたい。常駐や準備完了通知を前提にしないサービス種別はどれか。",
        "choices": [
          "simple",
          "oneshot",
          "notify",
          "forking"
        ],
        "correct": 1,
        "reasons": [
          "通常はプロセスを生成した時点で起動済みとみなす。",
          "起動コマンドが終了するまで待つ。",
          "サービスからの準備完了通知を待つ。",
          "親から子へ処理を引き継ぐ方式を想定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"
      },
      {
        "number": 5,
        "category": "運用と配備",
        "prompt": "帳票サービスと集計サービスはどちらも起動予定だ。帳票側に集計の起動処理が済んでから開始する順序だけを指定したい。どの項目を使うか。",
        "choices": [
          "Before",
          "After",
          "Wants",
          "Description"
        ],
        "correct": 1,
        "reasons": [
          "指定ユニットより先に起動する順序になる。",
          "両方が起動対象のとき指定ユニットの後に並べる。",
          "起動対象への追加を求めるが順序は決めない。",
          "人が読む説明文を設定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html"
      },
      {
        "number": 6,
        "category": "ネットワーク",
        "prompt": "systemd-resolvedを使う端末で、社内の印刷サーバー名からIPアドレスを調べたい。resolvectlのどの操作が適切か。",
        "choices": [
          "statistics",
          "status",
          "query",
          "monitor"
        ],
        "correct": 2,
        "reasons": [
          "名前解決に関する統計を表示する。",
          "設定や稼働状況を表示する。",
          "指定した名前を解決して結果を表示する。",
          "処理中の名前解決要求を継続して観察する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html"
      },
      {
        "number": 7,
        "category": "ネットワーク",
        "prompt": "systemd-networkdで管理する端末の固定IPv4アドレスとプレフィックス長を設定したい。.networkファイルのNetworkセクションでどの項目を使うか。",
        "choices": [
          "Address",
          "Gateway",
          "DNS",
          "Domains"
        ],
        "correct": 0,
        "reasons": [
          "端末自身に割り当てるアドレスを指定する。",
          "次に転送するルーターを指定する。",
          "名前解決を担当するサーバーを指定する。",
          "検索や名前解決の振り分けに使うドメインを指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 8,
        "category": "ネットワーク",
        "prompt": "複数の社内サーバーでログの時刻がずれている。timedatectl statusのどの表示が、システム時計の同期済み状態を直接示すか。",
        "choices": [
          "Time zone",
          "RTC time",
          "NTP service",
          "System clock synchronized"
        ],
        "correct": 3,
        "reasons": [
          "現地時刻への換算に使う地域設定だ。",
          "ハードウェア時計の時刻だ。",
          "同期サービスの稼働だけでは同期完了を断定できない。",
          "時計が同期されているかを示す。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/timedatectl.html"
      },
      {
        "number": 9,
        "category": "ネットワーク",
        "prompt": "支店のネットワークだけに静的経路を追加したい。systemd-networkdのRouteセクションで、転送対象のネットワーク範囲を指定する項目はどれか。",
        "choices": [
          "Gateway",
          "Metric",
          "Destination",
          "PreferredSource"
        ],
        "correct": 2,
        "reasons": [
          "経由するルーターを指定する。",
          "経路の優先度に関わる値だ。",
          "宛先をプレフィックスで指定する。",
          "送信元として優先するアドレスだ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 10,
        "category": "ネットワーク",
        "prompt": "社内LANと無線LANを併用する端末で、どの接続にどのDNSサーバーが設定されているかを変更せず確認したい。resolvectlのどの表示が適するか。",
        "choices": [
          "statusによる接続別の状態",
          "statisticsによる統計",
          "queryによる一件の応答",
          "monitorによる要求の流れ"
        ],
        "correct": 0,
        "reasons": [
          "全体と各リンクのDNS設定を確認できる。",
          "問い合わせ数などの集計が中心だ。",
          "一つの解決結果で全接続の設定は分からない。",
          "発生した問い合わせの観察が目的だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html"
      },
      {
        "number": 11,
        "category": "ストレージ",
        "prompt": "LVMで複数の初期化済み物理ボリュームをまとめ、部門ごとの論理ボリュームへ容量を配分する。共通の容量プールに当たるものはどれか。",
        "choices": [
          "物理ボリューム",
          "論理ボリューム",
          "マウントポイント",
          "ボリュームグループ"
        ],
        "correct": 3,
        "reasons": [
          "プールへ供給する個々の領域だ。",
          "プールから切り出された利用単位だ。",
          "ファイルシステムを利用するディレクトリだ。",
          "物理ボリュームの領域をまとめて論理ボリュームに提供する。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_logical_volumes/index"
      },
      {
        "number": 12,
        "category": "ストレージ",
        "prompt": "LVMのボリュームグループから専用の領域を切り出した。通常のファイルシステムを作成する対象となる仮想ブロックデバイスはどれか。",
        "choices": [
          "ボリュームグループ",
          "論理ボリューム",
          "物理エクステント一個",
          "ディレクトリ名"
        ],
        "correct": 1,
        "reasons": [
          "領域を配分する管理単位だ。",
          "割り当てた領域をブロックデバイスとして利用できる。",
          "容量を管理する小さな単位だ。",
          "デバイスを取り付ける場所を示す。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_logical_volumes/index"
      },
      {
        "number": 13,
        "category": "ストレージ",
        "prompt": "月末にしか使わない共有領域を、指定ディレクトリへのアクセス時にマウントしたい。対応するmountユニットと組み合わせるのはどれか。",
        "choices": [
          "automountユニット",
          "timerユニット",
          "swapユニット",
          "targetユニット"
        ],
        "correct": 0,
        "reasons": [
          "対象パスへのアクセスを契機にマウントを開始する。",
          "時間に基づいて起動する。",
          "仮想メモリ用の領域を管理する。",
          "複数のユニットをまとめる役割だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.automount.html"
      },
      {
        "number": 14,
        "category": "ストレージ",
        "prompt": "既存のスワップファイルを管理するsystemdのswapユニットを点検する。利用するファイルの絶対パスを確認する項目はどれか。",
        "choices": [
          "Priority",
          "TimeoutSec",
          "Options",
          "What"
        ],
        "correct": 3,
        "reasons": [
          "複数のスワップ領域を使う順序に関係する。",
          "処理の待ち時間を指定する。",
          "有効化時のオプションを指定する。",
          "対象のデバイスまたはファイルを指す。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.swap.html"
      },
      {
        "number": 15,
        "category": "基本コマンド",
        "prompt": "設定ファイルをGitで管理している。コミット前にステージ済み、未ステージ、追跡されていないファイルの区分をまとめて確認する操作はどれか。",
        "choices": [
          "git log",
          "git status",
          "git branch",
          "git tag"
        ],
        "correct": 1,
        "reasons": [
          "コミット履歴を表示する。",
          "作業ツリーとインデックスの状態を区分して示す。",
          "主にブランチを管理する。",
          "タグを管理する。"
        ],
        "reference": "https://git-scm.com/docs/git-status"
      },
      {
        "number": 16,
        "category": "基本コマンド",
        "prompt": "同じ設定ファイルをステージした後に再編集した。通常のコミットで記録する予定の差分だけを現在のHEADと比較したい。どれを使うか。",
        "choices": [
          "git diff",
          "git diff HEAD",
          "git diff --cached",
          "git log"
        ],
        "correct": 2,
        "reasons": [
          "通常は作業ツリーとインデックスの差分を表示する。",
          "ステージ後の未登録の編集も含む。",
          "インデックスとHEADの差分を表示する。",
          "既に記録された履歴を見る。"
        ],
        "reference": "https://git-scm.com/docs/git-diff"
      },
      {
        "number": 17,
        "category": "基本コマンド",
        "prompt": "前回起動時のジャーナルも保存されている。再起動前の障害を振り返るため、直前の起動分に絞るjournalctlの指定はどれか。",
        "choices": [
          "-b 0",
          "-n 1",
          "-b -1",
          "-f"
        ],
        "correct": 2,
        "reasons": [
          "現在の起動を選ぶ。",
          "末尾の一件に限定する。",
          "現在を基準に一つ前の起動を選ぶ。",
          "新しく追加される記録を追う。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 18,
        "category": "基本コマンド",
        "prompt": "注文サービスのログだけを調べたい。journalctlで対象のsystemdユニット名を指定するオプションはどれか。",
        "choices": [
          "-p",
          "-k",
          "-r",
          "-u"
        ],
        "correct": 3,
        "reasons": [
          "優先度で絞る。",
          "カーネルの記録に絞る。",
          "表示順を逆にする。",
          "指定ユニットに関係する記録に絞る。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 19,
        "category": "ユーザーとグループ",
        "prompt": "経理担当が一時的に集計チームを兼務する。基本グループを変えずに集計チームの所属も持たせる方法はどれか。",
        "choices": [
          "集計チームを補助グループとして追加",
          "基本グループを集計チームに変更",
          "ホームディレクトリ名を変更",
          "ログインシェルを変更"
        ],
        "correct": 0,
        "reasons": [
          "基本の所属と追加の所属を併用できる。",
          "元の基本グループを維持できない。",
          "所属グループは変わらない。",
          "対話環境の変更で所属は変わらない。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-users-and-groups_configuring-basic-system-settings"
      },
      {
        "number": 20,
        "category": "ユーザーとグループ",
        "prompt": "共有の通常ファイルで所有者は読み書き、所属グループは読み取りだけ、その他は権限なしにしたい。拡張ACLがないとき最小の権限表記はどれか。",
        "choices": [
          "600",
          "640",
          "660",
          "644"
        ],
        "correct": 1,
        "reasons": [
          "グループが読み取れない。",
          "所有者は4と2の合計、グループは4、その他は0だ。",
          "グループにも書き込みを許す。",
          "その他にも読み取りを許す。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-file-system-permissions_configuring-basic-system-settings"
      }
    ]
  }
};
