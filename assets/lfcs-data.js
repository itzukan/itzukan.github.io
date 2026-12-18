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
      },
      {
        "number": 21,
        "category": "運用と配備",
        "prompt": "毎朝の集計用OnCalendarタイマーで、サーバー停止中に予定時刻を過ぎた。次にタイマーが有効になったとき、未実行分があれば一度起動したい。使う項目はどれか。",
        "choices": [
          "AccuracySec",
          "RandomizedDelaySec",
          "Persistent",
          "Unit"
        ],
        "correct": 2,
        "reasons": [
          "起動時刻に許す幅を決める。",
          "起動にランダムな遅延を加える。",
          "前回の実行時刻を記録し、停止中に過ぎた予定を補える。",
          "起動対象を指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html"
      },
      {
        "number": 22,
        "category": "運用と配備",
        "prompt": "常駐サービスが終了コード0で自発的に終了したらそのままにし、コード1で異常終了したら再起動したい。標準の終了判定でRestartに指定する値はどれか。",
        "choices": [
          "on-failure",
          "always",
          "on-success",
          "no"
        ],
        "correct": 0,
        "reasons": [
          "失敗時に再起動し、正常終了では起動し直さない。",
          "正常終了でも再起動する。",
          "正常終了したときに再起動する。",
          "異常終了でも自動再起動しない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"
      },
      {
        "number": 23,
        "category": "運用と配備",
        "prompt": "自動再起動するサービスで、一時的な障害の直後に負荷が集中しないよう、次の起動までの待ち時間を決めたい。どの項目か。",
        "choices": [
          "TimeoutStartSec",
          "TimeoutStopSec",
          "RuntimeMaxSec",
          "RestartSec"
        ],
        "correct": 3,
        "reasons": [
          "起動完了を待つ上限だ。",
          "停止処理を待つ上限だ。",
          "稼働を続けられる時間を制限する。",
          "自動再起動に入る前の待機時間だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"
      },
      {
        "number": 24,
        "category": "運用と配備",
        "prompt": "保守前に、あるtargetからどのユニットが依存関係で引き込まれるかをツリーで確認したい。systemctlのどの操作を使うか。",
        "choices": [
          "list-timers",
          "list-dependencies",
          "list-jobs",
          "show-environment"
        ],
        "correct": 1,
        "reasons": [
          "タイマーの予定を一覧にする。",
          "指定ユニットの依存関係をたどって表示する。",
          "現在処理中や待機中のジョブを表示する。",
          "管理プロセスの環境変数を表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 25,
        "category": "運用と配備",
        "prompt": "所要時間が毎回違う集計処理を、前回の終了から15分後に再実行する。処理が終わるとサービスは非アクティブになる。どこに15分を指定するか。",
        "choices": [
          "OnUnitActiveSec",
          "OnUnitInactiveSec",
          "OnBootSec",
          "OnStartupSec"
        ],
        "correct": 1,
        "reasons": [
          "前回の開始側を基準にするため処理時間の影響を受ける。",
          "起動対象が最後に非アクティブになった時点が基準だ。",
          "OSの起動を基準にする。",
          "サービスマネージャーの起動を基準にする。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html"
      },
      {
        "number": 26,
        "category": "ネットワーク",
        "prompt": "systemd-networkdを使う端末で、ネットワーク接続の名前、種類、動作状態をまとめて見たい。どれを使うか。",
        "choices": [
          "resolvectl statistics",
          "systemctl list-timers",
          "timedatectl status",
          "networkctl list"
        ],
        "correct": 3,
        "reasons": [
          "名前解決の統計が対象だ。",
          "定期処理の予定を調べる。",
          "時刻や同期状態を表示する。",
          "接続ごとの種類や状態を一覧表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/networkctl.html"
      },
      {
        "number": 27,
        "category": "ネットワーク",
        "prompt": "仮想マシンを同じ仮想スイッチに収容したい。systemdの.netdevファイルで、イーサネットフレームをポート間で転送する機器のKindはどれか。",
        "choices": [
          "bridge",
          "bond",
          "vlan",
          "dummy"
        ],
        "correct": 0,
        "reasons": [
          "複数のポートをレイヤー2で接続する。",
          "複数のリンクを一つの論理回線として束ねる。",
          "タグで区別する仮想ネットワーク用の機器だ。",
          "仮想の単独インターフェースでポート間を中継しない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.netdev.html"
      },
      {
        "number": 28,
        "category": "ネットワーク",
        "prompt": "宛先プレフィックスが同じ静的経路を同じ経路表に二つ登録した。他の条件が同じとき、Metricが100と300なら通常どちらが優先されるか。",
        "choices": [
          "300の経路",
          "必ず交互に使われる",
          "100の経路",
          "最後に登録した経路"
        ],
        "correct": 2,
        "reasons": [
          "値の大きさは回線の速さを表さない。",
          "異なるメトリックの指定だけで交互にはならない。",
          "小さいメトリックの経路が優先される。",
          "登録順でメトリックの優先関係は決まらない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 29,
        "category": "ネットワーク",
        "prompt": "社内端末で、特定のホスト名だけが社内DNSの登録と異なるIPに解決される。既定のsystemd-resolvedがDNS問い合わせより先に参照できるローカルの静的対応表はどれか。",
        "choices": [
          "/etc/hostname",
          "/etc/services",
          "/etc/fstab",
          "/etc/hosts"
        ],
        "correct": 3,
        "reasons": [
          "主に端末自身のホスト名を設定する。",
          "サービス名とポート番号などの対応表だ。",
          "ファイルシステムの取り付け設定を記録する。",
          "ホスト名とアドレスの対応を端末ごとに記録できる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd-resolved.service.html"
      },
      {
        "number": 30,
        "category": "ネットワーク",
        "prompt": "支店の端末でsystemd-networkdを使い、DHCPv4だけを有効にしたい。NetworkセクションのDHCPに指定する値はどれか。",
        "choices": [
          "yes",
          "ipv6",
          "ipv4",
          "no"
        ],
        "correct": 2,
        "reasons": [
          "IPv4とIPv6の両方を対象にする。",
          "DHCPv6だけを対象にする。",
          "DHCPの対象をIPv4に限定する。",
          "両方のDHCPを無効にする。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 31,
        "category": "ストレージ",
        "prompt": "検証用の論理ボリュームを複数作る。仮想容量を最初に全量確保せず、書き込みに応じて共通プールから領域を割り当てたい。どの方式か。",
        "choices": [
          "シンプロビジョニング",
          "通常の厚い割り当て",
          "ミラーリング",
          "ストライピング"
        ],
        "correct": 0,
        "reasons": [
          "実際に使う分に応じてプールから割り当てるため、空きの監視も必要だ。",
          "作成時に指定容量を確保する。",
          "同じ内容の複製を保つ仕組みだ。",
          "複数の領域にデータを分散する方式だ。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_logical_volumes/index"
      },
      {
        "number": 32,
        "category": "ストレージ",
        "prompt": "LVMのシンプールでデータ領域には余裕があるのに、領域の対応関係を記録する部分の逼迫が疑われる。どの使用率を確認するか。",
        "choices": [
          "Data%",
          "Meta%",
          "各ファイルシステムの使用率",
          "スワップの使用率"
        ],
        "correct": 1,
        "reasons": [
          "データ本体の使用率を示す。",
          "プールのメタデータ領域の使用率を示す。",
          "プールの管理情報の消費量を直接示さない。",
          "メモリ管理の指標だ。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_logical_volumes/index"
      },
      {
        "number": 33,
        "category": "ストレージ",
        "prompt": "アクセス時にマウントする資料庫で、一定時間使われなければ自動的にアンマウントを試みたい。automountユニットのどの項目を使うか。",
        "choices": [
          "TimeoutIdleSec",
          "Where",
          "DirectoryMode",
          "Description"
        ],
        "correct": 0,
        "reasons": [
          "利用のない状態が続いた時間で判定する。",
          "対象となるディレクトリを指定する。",
          "自動作成するディレクトリの権限を決める。",
          "人が読む説明文を付ける。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.automount.html"
      },
      {
        "number": 34,
        "category": "ストレージ",
        "prompt": "二つのスワップ領域のうち、高速な方を先に使いたい。両方に異なる正のPriorityを明示する場合の考え方はどれか。",
        "choices": [
          "高速な方の値を小さくする",
          "同じ値を使う",
          "高速な方の値を大きくする",
          "ファイル名の先頭を数字にする"
        ],
        "correct": 2,
        "reasons": [
          "小さい値は後順位になる。",
          "同順位になり高速な方だけを優先できない。",
          "スワップでは大きな優先度の領域が先に使われる。",
          "名前の並びで明示した優先度は変わらない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.swap.html"
      },
      {
        "number": 35,
        "category": "基本コマンド",
        "prompt": "管理用リポジトリで、最近のコミットの短い識別子と件名を一行ずつ見たい。git logのどの指定を使うか。",
        "choices": [
          "--stat",
          "--oneline",
          "--reverse",
          "--patch"
        ],
        "correct": 1,
        "reasons": [
          "変更したファイルごとの統計を加える。",
          "短縮されたコミットIDと件名を簡潔に表示する。",
          "表示順を反転する。",
          "変更内容を差分として表示する。"
        ],
        "reference": "https://git-scm.com/docs/git-log"
      },
      {
        "number": 36,
        "category": "基本コマンド",
        "prompt": "設定変更のレビュー前に、git diffで比較対象に含まれるファイル名だけを一覧にしたい。どのオプションを付けるか。",
        "choices": [
          "--name-status",
          "--stat",
          "--shortstat",
          "--name-only"
        ],
        "correct": 3,
        "reasons": [
          "名前に加えて変更種別も表示する。",
          "変更量の統計を含める。",
          "集計行だけになり各ファイル名は分からない。",
          "差分本文を省きファイル名だけを出す。"
        ],
        "reference": "https://git-scm.com/docs/git-diff"
      },
      {
        "number": 37,
        "category": "基本コマンド",
        "prompt": "午前9時から9時半までの記録を、日付と時刻を指定してjournalctlで確認したい。開始と終了をそれぞれ指定する組み合わせはどれか。",
        "choices": [
          "-n と -r",
          "-u と -p",
          "-k と -b",
          "--since と --until"
        ],
        "correct": 3,
        "reasons": [
          "件数と並び順を制御する。",
          "ユニットと重要度で絞る。",
          "カーネルの記録と起動単位を選ぶ。",
          "記録を取得する時間範囲を指定できる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 38,
        "category": "基本コマンド",
        "prompt": "journalctlで重要度を単独の値として「-p err」と指定した。ほかの絞り込みがない場合、対象になる記録はどれか。",
        "choices": [
          "errだけ",
          "errとそれより重大な記録",
          "warningとinfoだけ",
          "debugだけ"
        ],
        "correct": 1,
        "reasons": [
          "単独の値は一段階だけに限定する指定ではない。",
          "単独指定では指定レベル以上の重大度が含まれる。",
          "どちらもerrより重大度が低い。",
          "デバッグ情報だけを選ぶ指定ではない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 39,
        "category": "ユーザーとグループ",
        "prompt": "異なる端末で同じ名前のローカルグループを作成した。数値でグループ所有者を記録する共有領域の移行前に、両端末で対応を照合したい識別子はどれか。",
        "choices": [
          "UID",
          "PID",
          "GID",
          "ホームディレクトリ名"
        ],
        "correct": 2,
        "reasons": [
          "ユーザーの識別番号だ。",
          "実行中のプロセスの番号だ。",
          "グループを識別する数値で、同名でも端末ごとに異なる場合がある。",
          "利用者の作業場所でグループ番号ではない。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-users-and-groups_configuring-basic-system-settings"
      },
      {
        "number": 40,
        "category": "ユーザーとグループ",
        "prompt": "共有ディレクトリ内のファイル名を一覧し、各ファイルへパスをたどれるようにしたい。作成や削除は許可しない。拡張ACLがなく、所属グループに必要なディレクトリ権限の最小の組み合わせはどれか。",
        "choices": [
          "読み取りと実行",
          "読み取りだけ",
          "実行だけ",
          "読み取り・書き込み・実行"
        ],
        "correct": 0,
        "reasons": [
          "名前の一覧には読み取り、パスをたどるには実行が必要だ。",
          "名前を一覧できてもパスをたどる権限がない。",
          "既知の名前をたどれても一覧は取得できない。",
          "ディレクトリへの書き込みまで与えるため過剰だ。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-file-system-permissions_configuring-basic-system-settings"
      },
      {
        "number": 41,
        "category": "運用と配備",
        "prompt": "夜間処理に使ったDockerコンテナは終了後も削除せず残している。稼働中と停止中をまとめて一覧にするには、docker container ls に何を付けるか。",
        "choices": [
          "--quiet",
          "--all",
          "--size",
          "--no-trunc"
        ],
        "correct": 1,
        "reasons": [
          "表示をIDだけに絞る。",
          "停止済みも含めて表示する。",
          "容量に関する列を加える。",
          "長い情報の省略をやめる。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/ls/"
      },
      {
        "number": 42,
        "category": "運用と配備",
        "prompt": "定時報告にDockerコンテナのCPUやメモリの使用状況を一度だけ記録したい。docker stats のどの指定なら連続表示を続けずに済むか。",
        "choices": [
          "--all",
          "--no-trunc",
          "--format",
          "--no-stream"
        ],
        "correct": 3,
        "reasons": [
          "表示対象に停止済みも含める。",
          "出力の省略を抑える。",
          "出力の書式を指定する。",
          "最初の統計を表示して終了する。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/stats/"
      },
      {
        "number": 43,
        "category": "運用と配備",
        "prompt": "libvirtで管理する仮想マシンが実行中か一時停止中か、状態だけを直接表示したい。virshのどの操作が適切か。",
        "choices": [
          "domstate",
          "domuuid",
          "domblklist",
          "domiflist"
        ],
        "correct": 0,
        "reasons": [
          "指定した仮想マシンの状態を返す。",
          "固有識別子を表示する。",
          "接続したブロックデバイスを一覧にする。",
          "仮想ネットワークインターフェースを一覧にする。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html"
      },
      {
        "number": 44,
        "category": "運用と配備",
        "prompt": "全支店の端末が午前6時に同時に集計を始めるため、受け付け側に負荷が集中する。systemdタイマーに毎回ランダムな遅延を加える項目はどれか。",
        "choices": [
          "AccuracySec",
          "Persistent",
          "RandomizedDelaySec",
          "OnBootSec"
        ],
        "correct": 2,
        "reasons": [
          "起動をまとめるための許容幅で、均等な分散を目的としない。",
          "停止中に過ぎた予定を補う。",
          "設定した範囲で開始を分散できる。",
          "起動からの経過時間を指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html"
      },
      {
        "number": 45,
        "category": "運用と配備",
        "prompt": "画像処理サービスが同時に開けるファイル記述子の上限を点検したい。systemdのサービス定義で対応する項目はどれか。",
        "choices": [
          "LimitFSIZE",
          "LimitCPU",
          "LimitNOFILE",
          "LimitCORE"
        ],
        "correct": 2,
        "reasons": [
          "作成できるファイルのサイズに関わる。",
          "CPU時間に関わる。",
          "プロセスが開けるファイル記述子数を制限する。",
          "コアダンプのサイズに関わる。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html"
      },
      {
        "number": 46,
        "category": "ネットワーク",
        "prompt": "systemd-networkdとsystemd-timesyncdを使う拠点で、接続ごとに社内の時刻サーバーを指定したい。.networkのNetworkセクションで使う項目はどれか。",
        "choices": [
          "DNS",
          "Domains",
          "Gateway",
          "NTP"
        ],
        "correct": 3,
        "reasons": [
          "名前解決用サーバーを指定する。",
          "名前検索や問い合わせの振り分けに使う。",
          "別ネットワークへの中継先を指定する。",
          "そのリンクで利用する時刻サーバーを指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 47,
        "category": "ネットワーク",
        "prompt": "二本の物理回線を一つのbondとして管理し、通常は一本だけを使って障害時に待機側へ切り替えたい。どのモードが合うか。",
        "choices": [
          "active-backup",
          "balance-rr",
          "broadcast",
          "balance-xor"
        ],
        "correct": 0,
        "reasons": [
          "一つの回線を稼働させ、利用不能になったときに別の回線へ移る。",
          "送信を順番に振り分ける。",
          "全回線に同じ内容を送る。",
          "ハッシュに基づいて送信回線を選ぶ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.netdev.html"
      },
      {
        "number": 48,
        "category": "ネットワーク",
        "prompt": "systemd-resolvedを使う社内端末で、短い名前printerからprinter.example.orgも検索したい。Domainsに設定する値はどれか。",
        "choices": [
          "~example.org",
          "example.org",
          "~.",
          "example.net"
        ],
        "correct": 1,
        "reasons": [
          "チルダ付きは問い合わせの振り分け専用だ。",
          "検索ドメインとして短い名前を補える。",
          "ルートドメインへの振り分け指定だ。",
          "補われるドメインが違う。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 49,
        "category": "ネットワーク",
        "prompt": "社内のWebサイト名に登録されたIPv6アドレスだけをresolvectl queryのレコード型指定で調べたい。どれを指定するか。",
        "choices": [
          "A",
          "MX",
          "NS",
          "AAAA"
        ],
        "correct": 3,
        "reasons": [
          "IPv4アドレスを格納する。",
          "メールの配送先を示す。",
          "そのゾーンのネームサーバーを示す。",
          "IPv6アドレスを格納する型だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html"
      },
      {
        "number": 50,
        "category": "ネットワーク",
        "prompt": "systemd-resolvedを使い、特定のドメインに一致しない通常のDNS問い合わせに、そのリンクのDNSサーバーを使うかを明示したい。.networkで見る項目はどれか。",
        "choices": [
          "DNSDefaultRoute",
          "Gateway",
          "Address",
          "NTP"
        ],
        "correct": 0,
        "reasons": [
          "どの振り分け用ドメインにも該当しない問い合わせに使うかを決める。",
          "IPパケットの中継先を指定する。",
          "端末側のIPアドレスを設定する。",
          "時刻同期先を指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 51,
        "category": "ストレージ",
        "prompt": "請求書の出力先ディレクトリがどのファイルシステム上にあるかを調べたい。ディレクトリ自体はマウントポイントとは限らない。findmntでパスを渡す指定はどれか。",
        "choices": [
          "--source",
          "--types",
          "--target",
          "--output"
        ],
        "correct": 2,
        "reasons": [
          "マウント元のデバイスなどを指定する。",
          "ファイルシステムの種類から絞る。",
          "指定したパスを含むファイルシステムを調べる。",
          "表示する列を選ぶ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/findmnt.8.html"
      },
      {
        "number": 52,
        "category": "ストレージ",
        "prompt": "引き継いだディスクについて、ファイルシステムの種類、ラベル、UUIDをまとめて確認したい。lsblkでファイルシステム情報用の表示を選ぶ指定はどれか。",
        "choices": [
          "--bytes",
          "--fs",
          "--paths",
          "--noheadings"
        ],
        "correct": 1,
        "reasons": [
          "容量の表示単位をバイトにする。",
          "種類やラベル、UUIDなどを一覧にする。",
          "デバイス名をフルパスで表示する。",
          "列の見出しを省略する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 53,
        "category": "ストレージ",
        "prompt": "更新前の論理ボリュームの状態を、更新後もある時点の参照用として残したい。独立したバックアップは別に確保してある。LVMのどの機能が適切か。",
        "choices": [
          "ストライピング",
          "スナップショット",
          "ボリュームグループの拡張",
          "論理ボリュームの名前変更"
        ],
        "correct": 1,
        "reasons": [
          "データを複数の領域へ分散する。",
          "作成時点の内容を参照できる。",
          "割り当てに使える総容量を増やす。",
          "識別名を変えても過去の内容は残らない。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_and_managing_logical_volumes/index"
      },
      {
        "number": 54,
        "category": "ストレージ",
        "prompt": "機器台帳用にlsblkでディスクの容量を取得する。丸められた人間向けの単位ではなく、バイト単位の値を出す指定はどれか。",
        "choices": [
          "--json",
          "--list",
          "--bytes",
          "--noheadings"
        ],
        "correct": 2,
        "reasons": [
          "出力形式をJSONにするだけで単位は決めない。",
          "ツリーではなく一覧で表示する。",
          "サイズをバイト数で表示する。",
          "ヘッダーを非表示にする。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 55,
        "category": "基本コマンド",
        "prompt": "保管中の公開証明書の有効期間を点検する。openssl x509で開始日時と終了日時の両方を表示する指定はどれか。",
        "choices": [
          "-dates",
          "-enddate",
          "-issuer",
          "-serial"
        ],
        "correct": 0,
        "reasons": [
          "notBeforeとnotAfterの両方を表示する。",
          "終了日時だけを表示する。",
          "発行者を表示する。",
          "証明書のシリアル番号を表示する。"
        ],
        "reference": "https://docs.openssl.org/3.0/man1/openssl-x509/"
      },
      {
        "number": 56,
        "category": "基本コマンド",
        "prompt": "ログがディスクをどの程度使っているかを調査する。journalctlで使用中とアーカイブ済みのジャーナルファイルの総使用量を表示する指定はどれか。",
        "choices": [
          "--list-boots",
          "--lines",
          "--follow",
          "--disk-usage"
        ],
        "correct": 3,
        "reasons": [
          "起動ごとの履歴を一覧にする。",
          "表示する記録の件数を指定する。",
          "追加される記録を追う。",
          "ジャーナルファイルが占める容量を合計する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 57,
        "category": "基本コマンド",
        "prompt": "設定変更のコミットIDが分かっている。通常の単一親コミットについて、メッセージと変更内容を一緒に確認したい。IDを渡す基本操作はどれか。",
        "choices": [
          "git show",
          "git status",
          "git branch --list",
          "git tag --list"
        ],
        "correct": 0,
        "reasons": [
          "指定コミットの説明と差分を表示する。",
          "現在の作業ツリーなどの状態を示す。",
          "ブランチ名を一覧にする。",
          "タグ名を一覧にする。"
        ],
        "reference": "https://git-scm.com/docs/git-show"
      },
      {
        "number": 58,
        "category": "基本コマンド",
        "prompt": "複数の設定ファイルがあるサービスについて、元のユニットファイルと追加設定ファイルの内容を続けて読みたい。systemctlのどの操作が適切か。",
        "choices": [
          "is-enabled",
          "list-jobs",
          "is-active",
          "cat"
        ],
        "correct": 3,
        "reasons": [
          "有効化の状態を確認する。",
          "進行中のジョブを一覧にする。",
          "現在の稼働状態を判定する。",
          "ディスク上の本体と追加設定を表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 59,
        "category": "ユーザーとグループ",
        "prompt": "通常ファイル作成時の要求モードが666、umaskが027で、親ディレクトリに既定ACLはない。作成直後の権限はどれか。",
        "choices": [
          "660",
          "640",
          "644",
          "750"
        ],
        "correct": 1,
        "reasons": [
          "グループの書き込みを除く指定が反映されていない。",
          "所有者は読み書き、グループは読み取り、その他は権限なしになる。",
          "その他の読み取りが残っている。",
          "要求していない実行権限は追加されない。"
        ],
        "reference": "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/configuring_basic_system_settings/managing-file-system-permissions_configuring-basic-system-settings"
      },
      {
        "number": 60,
        "category": "ユーザーとグループ",
        "prompt": "チーム共有ディレクトリで、新しいファイルの所有グループを作成プロセスの実効グループIDではなく親ディレクトリのグループに揃えたい。Linuxの通常のグループ継承で使う特殊ビットはどれか。",
        "choices": [
          "スティッキービット",
          "所有者の実行ビット",
          "ディレクトリのsetgid",
          "グループの書き込みビット"
        ],
        "correct": 2,
        "reasons": [
          "共有ディレクトリでの削除などを制限する。",
          "所有者がディレクトリをたどる権限だ。",
          "配下で新規作成するファイルに親の所有グループを継承させる。",
          "書き込みを許すだけでグループ継承は決めない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/inode.7.html"
      },
      {
        "number": 61,
        "category": "運用と配備",
        "prompt": "4論理CPUのサーバーで、集計サービスにCPUQuota=150%を設定した。他に制限がないとき、CPU時間の上限をどう読むか。",
        "choices": [
          "全4個のうち150%なので6個分",
          "必ず1.5個分を確保する",
          "特定のCPU一つに固定する",
          "論理CPU約1.5個分"
        ],
        "correct": 3,
        "reasons": [
          "全体の容量を基準にした割合ではない。",
          "上限を設けるだけで最低量は予約しない。",
          "実行するCPUの番号を指定する設定ではない。",
          "100%をCPU一つ分として時間を制限する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html"
      },
      {
        "number": 62,
        "category": "運用と配備",
        "prompt": "手動起動では読める相対パスの帳票テンプレートが、systemdのサービスでは見つからない。プロセスの開始時の作業ディレクトリを確認する項目はどれか。",
        "choices": [
          "WorkingDirectory",
          "User",
          "StandardOutput",
          "EnvironmentFile"
        ],
        "correct": 0,
        "reasons": [
          "相対パスを解釈する起点になる。",
          "実行するユーザーを指定する。",
          "標準出力の行き先を指定する。",
          "環境変数を読み取るファイルを指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html"
      },
      {
        "number": 63,
        "category": "運用と配備",
        "prompt": "Dockerで動く集計処理の直近50行だけを一度読みたい。docker logsに付ける指定はどれか。",
        "choices": [
          "--since 50m",
          "--timestamps",
          "--tail 50",
          "--follow"
        ],
        "correct": 2,
        "reasons": [
          "過去50分間が対象で行数は一定しない。",
          "時刻を付けて表示する。",
          "末尾から指定した行数を取得する。",
          "新しい出力も継続して待つ。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/logs/"
      },
      {
        "number": 64,
        "category": "運用と配備",
        "prompt": "libvirtで管理する仮想マシンを、今すぐ起動せず次回のホスト起動時に自動で立ち上げる設定にしたい。永続定義済みの仮想マシンに使うvirshの操作はどれか。",
        "choices": [
          "start",
          "autostart",
          "dominfo",
          "list"
        ],
        "correct": 1,
        "reasons": [
          "その場で起動する操作だ。",
          "ホスト起動に合わせた自動起動を設定する。",
          "仮想マシンの情報を表示する。",
          "仮想マシンの一覧を表示する。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html"
      },
      {
        "number": 65,
        "category": "運用と配備",
        "prompt": "月次処理と日次処理が同じ親スライスにある。CPUが混み合ったときだけ日次処理に多めに配分し、空いているときには月次処理も余力を使えるようにしたい。どの項目が合うか。",
        "choices": [
          "CPUQuota",
          "CPUWeight",
          "MemoryHigh",
          "TasksMax"
        ],
        "correct": 1,
        "reasons": [
          "CPU時間に上限を設ける。",
          "競合時の相対的な配分を調整する。",
          "メモリの使用量に関わる。",
          "タスク数の上限を決める。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html"
      },
      {
        "number": 66,
        "category": "ネットワーク",
        "prompt": "社内の画像変換サイトで処理時間の差が大きい。同じ重みの配信先のうち、処理中の接続数が最も少ない先をNGINXで優先したい。どの方式か。",
        "choices": [
          "ラウンドロビン",
          "ip_hash",
          "least_conn",
          "一台だけを常に使用"
        ],
        "correct": 2,
        "reasons": [
          "順番に振り分けるため接続数の差を直接見ない。",
          "接続元IPを基に行き先を選ぶ。",
          "アクティブな接続数を基に振り分ける。",
          "複数の配信先の負荷を比較できない。"
        ],
        "reference": "https://nginx.org/en/docs/http/load_balancing.html"
      },
      {
        "number": 67,
        "category": "ネットワーク",
        "prompt": "NGINXで社内ポータルの特定パスに来たHTTP要求を、別のアプリサーバーへ転送したい。location内で転送先のURLを指定するディレクティブはどれか。",
        "choices": [
          "proxy_pass",
          "proxy_read_timeout",
          "proxy_buffering",
          "proxy_set_header"
        ],
        "correct": 0,
        "reasons": [
          "要求を処理する上流サーバーを指定する。",
          "上流からの読み取りを待つ時間に関わる。",
          "応答をバッファにためるかを決める。",
          "上流へ送るヘッダーを設定する。"
        ],
        "reference": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
      },
      {
        "number": 68,
        "category": "ネットワーク",
        "prompt": "社内アプリの配信先3台の重みを3、1、1とした。すべて正常で重み付きラウンドロビンを使う。長期的に1000件のうち最初の1台へ何件程度が向かうか。",
        "choices": [
          "約333件",
          "300件",
          "750件",
          "600件"
        ],
        "correct": 3,
        "reasons": [
          "全台が同じ重みの場合に近い。",
          "重み3は30%という意味ではない。",
          "残り2台の重みを一つしか数えていない。",
          "重みの合計5のうち3を占めるため約60%だ。"
        ],
        "reference": "https://nginx.org/en/docs/http/load_balancing.html"
      },
      {
        "number": 69,
        "category": "ネットワーク",
        "prompt": "社内LANでIPv6ルーターから通知される情報をsystemd-networkdが受け入れるか確認したい。Networkセクションのどの項目か。",
        "choices": [
          "DNS",
          "NTP",
          "IPv6AcceptRA",
          "Bridge"
        ],
        "correct": 2,
        "reasons": [
          "名前解決用サーバーを指定する。",
          "時刻同期先を指定する。",
          "ルーター広告を受け入れる動作を制御する。",
          "参加させるブリッジを指定する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.network.html"
      },
      {
        "number": 70,
        "category": "ネットワーク",
        "prompt": "端末のIPv6アドレスにscope linkと表示された。社内の別拠点との通信を考える際、この表示をどう読むか。",
        "choices": [
          "同じリンク内で使うアドレス",
          "組織の全拠点で一意なアドレス",
          "端末内だけで使うアドレス",
          "DNSに登録済みのアドレス"
        ],
        "correct": 0,
        "reasons": [
          "有効な範囲が接続中のリンクに限られる。",
          "組織単位の一意性を示していない。",
          "ホスト内だけならscope hostに相当する。",
          "スコープから登録状況は分からない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-address.8.html"
      },
      {
        "number": 71,
        "category": "ストレージ",
        "prompt": "ディスクの接続順が変わっても、同じファイルシステムを起動時にマウントしたい。UUIDが重複していないとき、fstabの第1欄に何を書くか。",
        "choices": [
          "現在の検出順で付いたデバイス名",
          "マウント先のディレクトリ名",
          "ファイルシステムの種類だけ",
          "UUID=に続けて対象の識別子"
        ],
        "correct": 3,
        "reasons": [
          "次回も同じ順番とは限らない。",
          "通常は第2欄に記す。",
          "同じ種類の別の領域と区別できない。",
          "検出順で変わり得るデバイス名に依存しない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/fstab.5.html"
      },
      {
        "number": 72,
        "category": "ストレージ",
        "prompt": "従来のfsckによる起動時のファイルシステム検査について、fstabで検査対象かどうかや検査順を示す欄はどれか。",
        "choices": [
          "第5欄のfs_freq",
          "第6欄のfs_passno",
          "第3欄のfs_vfstype",
          "第2欄のfs_file"
        ],
        "correct": 1,
        "reasons": [
          "dumpによるバックアップ用の値だ。",
          "通常はルートに1、ほかの検査対象に2を指定し、0は検査しない。",
          "ファイルシステムの種類だ。",
          "マウント先を指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/fstab.5.html"
      },
      {
        "number": 73,
        "category": "ストレージ",
        "prompt": "保守後の確認で、現在のマウント一覧とは別に、起動時の設定ファイルにある項目をfindmntで一覧にしたい。どの指定か。",
        "choices": [
          "--fstab",
          "--kernel",
          "--tree",
          "--json"
        ],
        "correct": 0,
        "reasons": [
          "設定ファイルを情報源にする。",
          "カーネルが把握するマウント情報を使う。",
          "階層で表示する指定だ。",
          "出力形式を変更する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/findmnt.8.html"
      },
      {
        "number": 74,
        "category": "ストレージ",
        "prompt": "ディスク交換前に論理セクターと物理セクターのサイズを比較したい。lsblkで入出力の構成情報をまとめて見る指定はどれか。",
        "choices": [
          "--fs",
          "--paths",
          "--nodeps",
          "--topology"
        ],
        "correct": 3,
        "reasons": [
          "ファイルシステムの情報が中心だ。",
          "デバイス名をフルパスで表示する。",
          "依存するデバイスを表示対象から外す。",
          "論理・物理セクターサイズなどを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 75,
        "category": "基本コマンド",
        "prompt": "社内サイトの公開証明書が今から7日以内に期限を迎えるか、openssl x509の終了ステータスで判定したい。どれを使うか。",
        "choices": [
          "-checkend 7",
          "-checkend 604800",
          "-enddate",
          "-subject"
        ],
        "correct": 1,
        "reasons": [
          "判定するのは7秒以内だ。",
          "7日間を秒に直した値で、期間内に期限を迎えると非ゼロになる。",
          "終了日時を表示するだけで7日以内かは判定しない。",
          "証明書の主体を表示する。"
        ],
        "reference": "https://docs.openssl.org/3.0/man1/openssl-x509/"
      },
      {
        "number": 76,
        "category": "基本コマンド",
        "prompt": "週末に何度か再起動したサーバーで、保存済みの各起動のIDと記録の開始・終了時刻を一覧にしたい。journalctlのどの指定か。",
        "choices": [
          "--disk-usage",
          "--reverse",
          "--list-boots",
          "--follow"
        ],
        "correct": 2,
        "reasons": [
          "ジャーナルの使用容量を表示する。",
          "ログの表示順を逆にする。",
          "記録が残っている起動ごとの範囲を確認できる。",
          "新しく届くログの表示を続ける。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 77,
        "category": "基本コマンド",
        "prompt": "手順書の編集前に、現在のGitブランチ名だけを表示したい。通常のブランチをチェックアウトしている。git branchに付ける指定はどれか。",
        "choices": [
          "--all",
          "--remotes",
          "--show-current",
          "--verbose"
        ],
        "correct": 2,
        "reasons": [
          "ローカルとリモート追跡ブランチを一覧にする。",
          "リモート追跡ブランチを表示する。",
          "現在のブランチ名を出力する。",
          "コミット情報などを加えて表示する。"
        ],
        "reference": "https://git-scm.com/docs/git-branch"
      },
      {
        "number": 78,
        "category": "基本コマンド",
        "prompt": "自動点検でサービスのMainPIDの値だけを取得したい。systemctl showにプロパティ名を指定した後、項目名を省くオプションはどれか。",
        "choices": [
          "--all",
          "--no-pager",
          "--no-legend",
          "--value"
        ],
        "correct": 3,
        "reasons": [
          "空のプロパティなども表示対象にする。",
          "ページャーを使わず表示する。",
          "一覧の見出しなどを省く指定だ。",
          "プロパティ名と等号を省いて値を表示する。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html"
      },
      {
        "number": 79,
        "category": "ユーザーとグループ",
        "prompt": "通常ファイルのアクセスACLで、所有者ではない担当者の名前付きユーザー項目が読み書き可、マスクが読み取りのみになっている。担当者の実効権限はどれか。",
        "choices": [
          "読み取りのみ",
          "読み書き両方",
          "書き込みのみ",
          "権限なし"
        ],
        "correct": 0,
        "reasons": [
          "名前付きユーザーの権限はマスクとの共通部分になる。",
          "書き込みはマスクに含まれない。",
          "読み取りは両方の項目で許されている。",
          "共通している読み取りが残る。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/acl.5.html"
      },
      {
        "number": 80,
        "category": "ユーザーとグループ",
        "prompt": "共有ディレクトリの下に今後作られるファイルへ、チーム用の初期アクセス権を継承させたい。作成時に要求される権限の範囲で使うのはどれか。",
        "choices": [
          "親のアクセスACLだけ",
          "親ディレクトリのデフォルトACL",
          "既存ファイルのアクセスACL",
          "親ディレクトリの更新日時"
        ],
        "correct": 1,
        "reasons": [
          "親ディレクトリ自体へのアクセスを決める。",
          "新規オブジェクトのアクセスACLを決める基になる。",
          "ほかの新規ファイルのひな型にはならない。",
          "継承する権限を記録する項目ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/acl.5.html"
      },
      {
        "number": 81,
        "category": "ストレージ",
        "prompt": "台帳の照合中、blkidの結果にUUIDとPARTUUIDが並んでいた。ファイルシステムを作り直さず、パーティション自体の識別子を記録する。どの欄を選ぶか。",
        "choices": [
          "LABEL",
          "TYPE",
          "PARTUUID",
          "UUID"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムに付けた名前だ。",
          "ファイルシステムの種類を示す。",
          "パーティション自体の識別子で、内容の識別子とは区別される。",
          "この表示ではファイルシステム側の識別子だ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/blkid.8.html"
      },
      {
        "number": 82,
        "category": "基本コマンド",
        "prompt": "週報のため、git logで表示するコミットを先頭から最大5件に絞りたい。どの指定を使うか。",
        "choices": [
          "--max-count=5",
          "--skip=5",
          "--oneline",
          "--reverse"
        ],
        "correct": 0,
        "reasons": [
          "表示するコミット数の上限を5件にする。",
          "最初の5件を飛ばす。",
          "各コミットを一行にまとめるが件数は制限しない。",
          "選んだ履歴を逆順で表示する。"
        ],
        "reference": "https://git-scm.com/docs/git-log"
      },
      {
        "number": 83,
        "category": "運用と配備",
        "prompt": "起動時に一度だけ備品台帳を準備するoneshotサービスが正常終了した。処理を常駐させず、systemd上で起動済みの状態を保つ項目はどれか。",
        "choices": [
          "RestartSec",
          "TimeoutStartSec",
          "WorkingDirectory",
          "RemainAfterExit"
        ],
        "correct": 3,
        "reasons": [
          "再起動までの待機時間を決める。",
          "起動処理の制限時間を指定する。",
          "処理を始めるディレクトリを指定する。",
          "有効にすると、起動処理が成功して全プロセスが終了した後もアクティブとみなす。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html"
      },
      {
        "number": 84,
        "category": "運用と配備",
        "prompt": "複数の端末で同じタグのDockerイメージを使っている。手元のイメージ一覧で、取得済みのリポジトリダイジェストも表示する指定はどれか。",
        "choices": [
          "--quiet",
          "--digests",
          "--all",
          "--no-trunc"
        ],
        "correct": 1,
        "reasons": [
          "イメージIDだけを表示する。",
          "内容の識別に使うダイジェストの列を追加する。",
          "中間イメージなどにも表示対象を広げる。",
          "既存の値の省略を抑えるが列は追加しない。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/image/ls/"
      },
      {
        "number": 85,
        "category": "運用と配備",
        "prompt": "管理しているコンテナの設定を定期的に台帳へ転記する。docker container inspectで必要な項目だけをテンプレートで取り出す指定はどれか。",
        "choices": [
          "--size",
          "--tail",
          "--digests",
          "--format"
        ],
        "correct": 3,
        "reasons": [
          "ファイルシステムの容量情報を追加する。",
          "ログの末尾の行数などを選ぶ指定だ。",
          "イメージ一覧にダイジェストを表示する指定だ。",
          "テンプレートで出力項目を選べる。"
        ],
        "reference": "https://docs.docker.com/reference/cli/docker/container/inspect/"
      },
      {
        "number": 86,
        "category": "運用と配備",
        "prompt": "cgroup v2環境で、集計サービスが一定のメモリ量を超えたら回収を促し、処理を抑制したい。一時的な超過を許す管理目標はどれか。",
        "choices": [
          "MemoryHigh",
          "MemoryMax",
          "MemoryLow",
          "CPUWeight"
        ],
        "correct": 0,
        "reasons": [
          "超過時にメモリ回収の圧力を高める。",
          "超過を抑える最終的な上限に使う。",
          "メモリを回収から保護する側の設定だ。",
          "CPUを競合時に配分する設定だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/systemd.resource-control.html"
      },
      {
        "number": 87,
        "category": "運用と配備",
        "prompt": "仮想マシンの保守台帳で、仮想ディスクの接続先名とホスト側の保存先の対応を確認したい。virshのどの操作を選ぶか。",
        "choices": [
          "domiflist",
          "domstate",
          "domblklist",
          "domuuid"
        ],
        "correct": 2,
        "reasons": [
          "仮想ネットワークの接続情報を示す。",
          "仮想マシンの稼働状態を示す。",
          "対象ドメインのブロックデバイスとそのソースを一覧にする。",
          "仮想マシンの識別子を示す。"
        ],
        "reference": "https://libvirt.org/manpages/virsh.html"
      },
      {
        "number": 88,
        "category": "ネットワーク",
        "prompt": "社内ポータルを複数台で運用する。構成が変わらず全台正常の間、同じ接続元IPからの要求を同じ配信先に寄せたい。NGINXのどの指定が合うか。",
        "choices": [
          "least_conn",
          "均等なラウンドロビン",
          "ip_hash",
          "重み付きラウンドロビン"
        ],
        "correct": 2,
        "reasons": [
          "現在の接続数を基に選ぶ。",
          "順番に振り分けるため同じ配信先を維持しない。",
          "接続元IPを基に配信先を選ぶ。",
          "配分比を調整するが接続元には固定しない。"
        ],
        "reference": "https://nginx.org/en/docs/http/load_balancing.html"
      },
      {
        "number": 89,
        "category": "ネットワーク",
        "prompt": "NGINXのproxy_read_timeoutが60秒だ。上流から20秒ごとにデータを受け取り、応答全体には90秒かかる。他の制限がないとき、この設定だけで途中終了するか。",
        "choices": [
          "開始から60秒で必ず終了する",
          "最初の20秒で終了する",
          "受信が3回になると終了する",
          "読み取り間隔が短いので終了しない"
        ],
        "correct": 3,
        "reasons": [
          "応答全体の所要時間を制限する値ではない。",
          "20秒は設定した時間より短い。",
          "回数を制限する設定ではない。",
          "連続する読み取りの間隔を制限する。"
        ],
        "reference": "https://nginx.org/en/docs/http/ngx_http_proxy_module.html"
      },
      {
        "number": 90,
        "category": "ネットワーク",
        "prompt": "社内のプリンターに割り当てたIPアドレスから、登録された名前を確認したい。resolvectl queryにアドレスを渡すと、通常どの問い合わせになるか。",
        "choices": [
          "名前からIPv4アドレスへの正引き",
          "アドレスから名前への逆引き",
          "メール配送先の確認",
          "時刻サーバーとの同期"
        ],
        "correct": 1,
        "reasons": [
          "入力にホスト名を使う向きだ。",
          "アドレスに対応する名前を調べる。",
          "ドメインのMXレコードに関する調査だ。",
          "名前解決とは別の処理だ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html"
      },
      {
        "number": 91,
        "category": "ネットワーク",
        "prompt": "社内サーバーの定時報告で、個々の接続を列挙せずソケットの集計情報だけを確認したい。ssに付ける指定はどれか。",
        "choices": [
          "-s",
          "-n",
          "-t",
          "-u"
        ],
        "correct": 0,
        "reasons": [
          "ソケットの統計概要を表示する。",
          "サービス名などへの変換を抑えて数値で表示する。",
          "TCPを表示対象に選ぶ。",
          "UDPを表示対象に選ぶ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ss.8.html"
      },
      {
        "number": 92,
        "category": "ネットワーク",
        "prompt": "自社端末で、指定した社内宛先への経路を実際にパケットを送らずカーネルに問い合わせたい。ip routeのどの操作が適切か。",
        "choices": [
          "get",
          "show",
          "save",
          "help"
        ],
        "correct": 0,
        "reasons": [
          "指定した宛先に対する経路選択の結果を返す。",
          "経路表の登録内容を一覧にする。",
          "経路表を復元用の形式で出力する。",
          "操作の書式を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "number": 93,
        "category": "ストレージ",
        "prompt": "保守記録のため、現在有効なスワップ領域の名前と使用量を列を選んで表示したい。swaponで使う表示専用の指定はどれか。",
        "choices": [
          "--show=NAME,SIZE",
          "--show=NAME,PRIO",
          "--show=NAME,USED",
          "--show=NAME,TYPE"
        ],
        "correct": 2,
        "reasons": [
          "使用量ではなく全体の容量を示す。",
          "使用量の代わりに優先度を示す。",
          "有効な領域について指定列を表示する。",
          "ファイルかパーティションかなどを示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/swapon.8.html"
      },
      {
        "number": 94,
        "category": "ストレージ",
        "prompt": "起動時のマウント設定を見直した。実際にマウントする前に、findmntでfstabの書式や利用可能性を検査する指定はどれか。",
        "choices": [
          "--fstab",
          "--json",
          "--list",
          "--verify"
        ],
        "correct": 3,
        "reasons": [
          "情報源を設定表に切り替えるだけだ。",
          "表示をJSON形式にする。",
          "階層を使わずに表示する。",
          "設定表を検査し、問題点を報告する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/findmnt.8.html"
      },
      {
        "number": 95,
        "category": "ストレージ",
        "prompt": "新しいSSDの管理台帳で、ブロックデバイスが報告する破棄要求の粒度や最大サイズを調べたい。データの変更を行わないlsblkの表示指定はどれか。",
        "choices": [
          "--fs",
          "--discard",
          "--paths",
          "--bytes"
        ],
        "correct": 1,
        "reasons": [
          "ファイルシステムの種類などを表示する。",
          "破棄要求に関する対応状況を表示する。",
          "デバイス名を絶対パスで示す。",
          "容量の単位をバイトに変える。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 96,
        "category": "基本コマンド",
        "prompt": "監視用の集計処理が、journalctlの出力を一行ずつJSONとして読み込む。出力形式にはどれを選ぶか。",
        "choices": [
          "json-pretty",
          "cat",
          "short",
          "json"
        ],
        "correct": 3,
        "reasons": [
          "読みやすく複数行に整形する。",
          "主にメッセージ本文だけを表示する。",
          "時刻やホスト名を含む通常のテキスト形式だ。",
          "一件の記録を一行のJSONで表す。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 97,
        "category": "基本コマンド",
        "prompt": "公開証明書の更新作業で、手元の証明書全体のSHA-256指紋を管理台帳と比較する。openssl x509でどの指定を使うか。",
        "choices": [
          "-serial",
          "-fingerprint -sha256",
          "-subject",
          "-dates"
        ],
        "correct": 1,
        "reasons": [
          "証明書の通し番号を表示する。",
          "証明書のDER表現から指定した方式で指紋を表示する。",
          "証明書の主体を表示する。",
          "有効期間を表示する。"
        ],
        "reference": "https://docs.openssl.org/3.0/man1/openssl-x509/"
      },
      {
        "number": 98,
        "category": "基本コマンド",
        "prompt": "管理用スクリプトがgit statusの結果を解析する。利用者の色設定などに左右されにくく、形式の安定性が明記された機械処理向けの指定はどれか。",
        "choices": [
          "--porcelain=v1",
          "--long",
          "--branch",
          "--ignored"
        ],
        "correct": 0,
        "reasons": [
          "スクリプト向けに安定した形式で出力する。",
          "人が読むための詳細な表示だ。",
          "ブランチ情報を加える。",
          "無視対象のファイルも表示する。"
        ],
        "reference": "https://git-scm.com/docs/git-status"
      },
      {
        "number": 99,
        "category": "ユーザーとグループ",
        "prompt": "共有ファイルのACL点検で、マスクによる制限がない項目にも実効権限のコメントを表示したい。getfaclのどの指定を使うか。",
        "choices": [
          "--no-effective",
          "--numeric",
          "--all-effective",
          "--omit-header"
        ],
        "correct": 2,
        "reasons": [
          "実効権限のコメントを抑える。",
          "ユーザーやグループを数値で表示する。",
          "実効権限が記載値と同じ場合にもコメントを表示する。",
          "冒頭のファイル情報などを省く。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/getfacl.1.html"
      },
      {
        "number": 100,
        "category": "ユーザーとグループ",
        "prompt": "ローカル利用者の登録情報を点検する。標準的な7フィールドのpasswdレコードで、第6フィールドが示すものはどれか。",
        "choices": [
          "ログインシェル",
          "ホームディレクトリ",
          "ユーザーID",
          "基本グループID"
        ],
        "correct": 1,
        "reasons": [
          "通常は最後の第7フィールドだ。",
          "利用者のホームとなるパスを記録する。",
          "数値のUIDは第3フィールドだ。",
          "数値のGIDは第4フィールドだ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/passwd.5.html"
      }
    ]
  }
};
