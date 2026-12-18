window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "キャパシティプランニング",
        "prompt": "夜間集計が遅くなった。iostatの拡張統計で、各ディスクの読み取り要求がキューで待った時間と処理時間を合わせて平均何ミリ秒かかったか確認したい。どの列を見るか。",
        "choices": [
          "r/s",
          "r_await",
          "w_await",
          "aqu-sz"
        ],
        "correct": 1,
        "reasons": [
          "毎秒完了した読み取り要求の数を示す。",
          "読み取り要求の待ち時間と処理時間を合わせた平均をミリ秒で示す。",
          "書き込み要求の平均所要時間を示す。",
          "平均キュー長を示し時間の単位ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/iostat.1.html"
      },
      {
        "number": 2,
        "category": "キャパシティプランニング",
        "prompt": "伝票処理が毎週月曜だけ集中する。来月の増員に備えてCPUの余裕を見積もるとき、最も有用な比較はどれか。",
        "choices": [
          "日曜深夜の使用率だけを調べる",
          "全期間の平均使用率だけを使う",
          "CPUの型番だけを比較する",
          "複数週の月曜のピーク時に処理件数とCPU使用率を対応付ける"
        ],
        "correct": 3,
        "reasons": [
          "繁忙時の負荷が分からない。",
          "短いピークが平均に埋もれる。",
          "実際の負荷や余裕は判断できない。",
          "業務量の増加と負荷の関係を繁忙時の条件で評価できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 3,
        "category": "キャパシティプランニング",
        "prompt": "月末処理でメモリ不足を疑った。vmstatの連続した区間のうち、ディスクのスワップ領域からメモリに読み戻す量を示す列はどれか。",
        "choices": [
          "si",
          "so",
          "free",
          "swpd"
        ],
        "correct": 0,
        "reasons": [
          "単位時間あたりのスワップイン量を示す。",
          "スワップ領域へ書き出す逆方向の量である。",
          "空きメモリ量を示す。",
          "使用中のスワップ量であり転送速度ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/vmstat.8.html"
      },
      {
        "number": 4,
        "category": "Linuxカーネル",
        "prompt": "自社端末のカーネル更新前に、現在動作中のカーネルのリリース文字列だけを台帳に記録したい。",
        "choices": [
          "uname -n",
          "uname -s",
          "uname -r",
          "uname -m"
        ],
        "correct": 2,
        "reasons": [
          "ネットワーク上のノード名を表示する。",
          "カーネル名を表示する。",
          "稼働中カーネルのリリースを表示する。",
          "ハードウェアの種類を表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 5,
        "category": "Linuxカーネル",
        "prompt": "自社向けカーネルを構成する。必要な機能をカーネル本体に組み込み、別ファイルのモジュールとしては配布しない。三値の設定項目で選ぶ値はどれか。",
        "choices": [
          "y",
          "m",
          "n",
          "auto"
        ],
        "correct": 0,
        "reasons": [
          "本体に組み込む指定である。",
          "ロード可能なモジュールにする。",
          "その機能を組み込まない。",
          "三値の設定にその選択肢はない。"
        ],
        "reference": "https://docs.kernel.org/kbuild/kconfig-language.html"
      },
      {
        "number": 6,
        "category": "Linuxカーネル",
        "prompt": "保守担当者が未ロードのドライバーについて、モジュールが宣言するパラメーターや説明を導入済みのファイルから確認したい。",
        "choices": [
          "lspci",
          "modinfo",
          "lsmod",
          "dmesg"
        ],
        "correct": 1,
        "reasons": [
          "PCI機器の情報を表示する。",
          "モジュールのメタデータを読める。",
          "現在ロード済みの一覧が対象である。",
          "カーネルのメッセージを表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 7,
        "category": "システムの起動",
        "prompt": "systemdで自社アプリのサービスを保守する。配布元のユニットファイルを直接編集せず、再起動後も残る管理者の設定差分だけを置く場所はどれか。",
        "choices": [
          "/run/systemd/system の一時設定",
          "配布元のユニットファイル本体",
          "利用者のシェル履歴",
          "/etc/systemd/system の対象ユニット用ドロップイン"
        ],
        "correct": 3,
        "reasons": [
          "再起動をまたいだ保持には向かない。",
          "更新時に変更が失われるおそれがある。",
          "サービスの定義として読み込まれない。",
          "配布された定義に管理者の変更を重ねられる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/systemd.unit.5.html"
      },
      {
        "number": 8,
        "category": "システムの起動",
        "prompt": "UEFI機の保守記録にファームウェアの起動エントリとBootOrderを残したい。EFI変数が利用できるLinuxで表示に使うものはどれか。",
        "choices": [
          "lsmod",
          "systemctl get-default",
          "efibootmgr",
          "blkid"
        ],
        "correct": 2,
        "reasons": [
          "カーネルモジュールの一覧を表示する。",
          "systemdの既定ターゲットを表示する。",
          "UEFIの起動項目と順序を確認できる。",
          "ファイルシステムの識別情報を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 9,
        "category": "システムの起動",
        "prompt": "従来のBIOS方式の研修機をネットワークから起動する。SYSLINUX系のうちPXE経由で起動する用途に対応するものはどれか。",
        "choices": [
          "EXTLINUX",
          "initramfs",
          "PXELINUX",
          "ISOLINUX"
        ],
        "correct": 2,
        "reasons": [
          "対応するディスク上のファイルシステムから起動する。",
          "起動初期のルート環境でありPXE用ローダーではない。",
          "PXEによるネットワーク起動向けである。",
          "ISO 9660媒体からの起動向けである。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 10,
        "category": "ファイルシステムとデバイス",
        "prompt": "ホーム領域を必要時にだけ接続するautofs環境で、マウントの起点と参照するマップの対応を記した標準の親マップはどれか。",
        "choices": [
          "/etc/mtab",
          "/etc/hosts",
          "/etc/exports",
          "/etc/auto.master"
        ],
        "correct": 3,
        "reasons": [
          "現在のマウント状況を表す。",
          "名前とIPアドレスを対応付ける。",
          "NFSサーバーが公開する領域を定義する。",
          "起点ごとに使用するマップを指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/auto.master.5.html"
      },
      {
        "number": 11,
        "category": "ファイルシステムとデバイス",
        "prompt": "保守前に有効なスワップ領域がファイルかパーティションかを、使用量や優先度と一緒に確認したい。",
        "choices": [
          "mount",
          "swapon --show",
          "free -h",
          "df -h"
        ],
        "correct": 1,
        "reasons": [
          "マウント状況を示しスワップの優先度は示さない。",
          "使用中の各領域の種類、容量、使用量、優先度を表示する。",
          "スワップの合計は分かるが領域別の優先度は分からない。",
          "マウントしたファイルシステムの容量を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/swapon.8.html"
      },
      {
        "number": 12,
        "category": "ファイルシステムとデバイス",
        "prompt": "外付け媒体を保守する前に、キャッシュされたファイルデータなどの書き出しを明示的に要求したい。この操作の後で別途アンマウントする。",
        "choices": [
          "sync",
          "blkid",
          "du",
          "findmnt"
        ],
        "correct": 0,
        "reasons": [
          "保留されている書き込みをストレージへ反映するよう要求する。",
          "媒体の識別情報を調べる。",
          "ファイルのディスク使用量を集計する。",
          "マウント情報を検索する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 13,
        "category": "高度なストレージ管理",
        "prompt": "LinuxのソフトウェアRAIDで、ミラーの再同期が進んでいるかをprocfsから確認する。どこを見るか。",
        "choices": [
          "/proc/filesystems",
          "/proc/mdstat",
          "/proc/swaps",
          "/proc/mounts"
        ],
        "correct": 1,
        "reasons": [
          "対応するファイルシステムの種類を示す。",
          "MDアレイの状態や再同期の進捗を表示する。",
          "スワップ領域を列挙する。",
          "マウントされた領域を列挙する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 14,
        "category": "高度なストレージ管理",
        "prompt": "既存のボリュームグループから新しい論理ボリュームを確保できるか調べる。グループごとの未割り当て容量をVFree列で確認するコマンドはどれか。",
        "choices": [
          "lvs",
          "df",
          "vgs",
          "pvs"
        ],
        "correct": 2,
        "reasons": [
          "確保済みの論理ボリュームを列挙する。",
          "ファイルシステム内部の空き容量を示す。",
          "ボリュームグループ単位の空き容量を示す。",
          "物理ボリューム単位の情報を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/vgs.8.html"
      },
      {
        "number": 15,
        "category": "ネットワーク構成",
        "prompt": "自社サーバーで、インターフェース別の送受信バイト数やエラー数を確認したい。ipコマンドでリンクの統計を含める表示はどれか。",
        "choices": [
          "ip -s link show",
          "ip route show",
          "ip neigh show",
          "ip rule show"
        ],
        "correct": 0,
        "reasons": [
          "リンクごとの送受信カウンターを表示する。",
          "経路表を表示する。",
          "近隣機器の対応情報を示す。",
          "経路選択に使う規則を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-link.8.html"
      },
      {
        "number": 16,
        "category": "ネットワーク構成",
        "prompt": "社内ネットワークの設計で、複数の物理NICを一つの論理インターフェースにまとめ、一方の故障時だけ待機側に切り替えたい。どのボンディングモードが合うか。",
        "choices": [
          "balance-rr",
          "broadcast",
          "802.3ad",
          "active-backup"
        ],
        "correct": 3,
        "reasons": [
          "複数の回線へ順番に送信する。",
          "各回線に同じパケットを送信する。",
          "スイッチと協調してリンクを集約する方式である。",
          "一つを稼働させ障害時に別の回線へ切り替える。"
        ],
        "reference": "https://docs.kernel.org/networking/bonding.html"
      },
      {
        "number": 17,
        "category": "ネットワーク構成",
        "prompt": "仮想マシンの仮想NIC同士を同一のイーサネットセグメントに収容し、MACアドレスに基づいてフレームを転送したい。",
        "choices": [
          "IPルーティング",
          "DNSリゾルバー",
          "DHCPクライアント",
          "Linuxブリッジ"
        ],
        "correct": 3,
        "reasons": [
          "異なるIPネットワーク間の経路選択を行う。",
          "名前解決を行う。",
          "アドレスなどの設定を受け取る。",
          "仮想スイッチのようにリンク層で転送できる。"
        ],
        "reference": "https://docs.kernel.org/networking/bridge.html"
      },
      {
        "number": 18,
        "category": "ネットワーク構成",
        "prompt": "自社の検証用LANで、物理配線を共用しながら部門ごとにブロードキャストドメインを分ける。IEEE 802.1Qでフレームを区別する情報はどれか。",
        "choices": [
          "VLAN ID",
          "TCPポート番号",
          "IPのTTL",
          "DNSのTTL"
        ],
        "correct": 0,
        "reasons": [
          "タグ内で所属する仮想LANを識別する。",
          "アプリケーションの通信端点を区別する。",
          "経由できるホップ数を制限する。",
          "名前解決結果をキャッシュできる期間を表す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-link.8.html"
      },
      {
        "number": 19,
        "category": "システム保守",
        "prompt": "自社ツールをソースからビルドする。Makefileの依存関係を読み、更新されたソースに応じて必要なターゲットを作り直すものはどれか。",
        "choices": [
          "patch",
          "ldconfig",
          "make",
          "tar"
        ],
        "correct": 2,
        "reasons": [
          "差分をファイルに適用する。",
          "共有ライブラリのリンクやキャッシュを管理する。",
          "依存関係と更新時刻などから必要な処理を選ぶ。",
          "ファイルをアーカイブにまとめる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 20,
        "category": "システム保守",
        "prompt": "日曜に完全バックアップ、月曜から毎日、直前のバックアップ以降の変更だけを保存した。水曜のバックアップ完了時点へ順に復元するために必要な組み合わせはどれか。",
        "choices": [
          "日曜と火曜だけ",
          "日曜と月曜・火曜・水曜の全世代",
          "日曜と水曜だけ",
          "水曜だけ"
        ],
        "correct": 1,
        "reasons": [
          "月曜と水曜の変更が欠ける。",
          "増分方式なので基点と後続の変更を順に反映する。",
          "月曜と火曜だけに保存された変更が欠ける。",
          "変更されていないファイルの基点がない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 21,
        "category": "高度なストレージ管理",
        "prompt": "SSD上のファイルシステムで、削除後に未使用となった領域を定期的に装置へ通知したい。ファイルシステムと装置がdiscardに対応している場合、どのツールがこの目的に合うか。",
        "choices": [
          "blkid",
          "sync",
          "fstrim",
          "findmnt"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムの識別情報を調べる。",
          "保留中の書き込みの反映を要求する。",
          "マウント中のファイルシステムで未使用の範囲についてdiscardを要求する。",
          "マウント先や関連する情報を調べる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/fstrim.8.html"
      },
      {
        "number": 22,
        "category": "キャパシティプランニング",
        "prompt": "集計サーバーでfreeの出力を見ている。回収可能なキャッシュなども考慮し、スワップを使わず新しい処理に回せるメモリの概算を見る列はどれか。",
        "choices": [
          "available",
          "free",
          "total",
          "shared"
        ],
        "correct": 0,
        "reasons": [
          "新たなアプリがスワップなしで使える量を推定する。",
          "現在未使用のメモリだけを示す。",
          "使用中の分も含む総量である。",
          "主にtmpfsなどで共有されている量を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/free.1.html"
      },
      {
        "number": 23,
        "category": "キャパシティプランニング",
        "prompt": "朝の業務開始直後にCPUの混雑を調べる。vmstatのうち実行中または実行可能でCPUを待つプロセスの数を示す列はどれか。",
        "choices": [
          "b",
          "cs",
          "id",
          "r"
        ],
        "correct": 3,
        "reasons": [
          "I/O完了待ちなどでブロックされた数を示す。",
          "単位時間あたりのコンテキスト切り替え回数である。",
          "CPUのアイドル時間の割合を示す。",
          "実行可能なプロセスの数を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/vmstat.8.html"
      },
      {
        "number": 24,
        "category": "Linuxカーネル",
        "prompt": "新しいカーネル用のモジュールを配置した後、モジュール間の依存関係を集計してmodules.depなどの索引を生成するツールはどれか。",
        "choices": [
          "uname",
          "depmod",
          "modinfo",
          "lsmod"
        ],
        "correct": 1,
        "reasons": [
          "実行中のシステムの情報を表示する。",
          "モジュールを調べて依存関係のファイルを生成する。",
          "指定モジュールの情報を表示する。",
          "読み込み済みモジュールを列挙する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/depmod.8.html"
      },
      {
        "number": 25,
        "category": "Linuxカーネル",
        "prompt": "Linuxカーネルのソースツリーに既存の .config を移した。以前の選択を引き継ぎ、新たに追加された設定項目について対話的に答えたい。makeのターゲットはどれか。",
        "choices": [
          "modules_install",
          "oldconfig",
          "olddefconfig",
          "menuconfig"
        ],
        "correct": 1,
        "reasons": [
          "構築済みのモジュールを配置する。",
          "既存の設定を基に新しい項目を問い合わせる。",
          "新しい項目には既定値を採用し対話を省く。",
          "設定全体をメニューで編集するもので、新項目を順次質問する方式ではない。"
        ],
        "reference": "https://docs.kernel.org/kbuild/kconfig.html"
      },
      {
        "number": 26,
        "category": "Linuxカーネル",
        "prompt": "稼働中のLinuxで、カーネル設定の名前と現在値を対応付けて確認したい。sysctlが通常参照する仮想ファイルの階層はどれか。",
        "choices": [
          "/boot/",
          "/lib/modules/",
          "/proc/sys/",
          "/etc/sysctl.d/"
        ],
        "correct": 2,
        "reasons": [
          "起動に使うイメージなどを置く。",
          "リリースごとのモジュールファイルを収める。",
          "実行時のカーネルパラメーターを公開する。",
          "読み込み用の設定断片を置くため、現在値と一致するとは限らない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 27,
        "category": "システムの起動",
        "prompt": "systemdの保守で、配布元の設定に管理者が上書きや追加を行った箇所をまとめて棚卸ししたい。",
        "choices": [
          "systemd-delta",
          "systemctl list-jobs",
          "systemctl get-default",
          "journalctl --list-boots"
        ],
        "correct": 0,
        "reasons": [
          "異なる優先順位の設定ディレクトリ間の差異を調べられる。",
          "現在のジョブを表示する。",
          "既定の起動ターゲットを示す。",
          "記録に残る起動回を列挙する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemd-delta.1.html"
      },
      {
        "number": 28,
        "category": "システムの起動",
        "prompt": "サービスのユニットファイルを手動で更新した。サービス本体の再起動は別途計画し、まずsystemdの管理プロセスにユニット定義を読み直させたい。",
        "choices": [
          "systemctl reload とサービス名",
          "systemctl status とサービス名",
          "systemctl is-enabled とサービス名",
          "systemctl daemon-reload"
        ],
        "correct": 3,
        "reasons": [
          "サービス自身に設定の再読込を依頼する操作である。",
          "状態を表示する。",
          "自動起動に関する有効化状態を調べる。",
          "ユニットファイルを再読込し依存関係を再構成する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 29,
        "category": "システムの起動",
        "prompt": "保守中の起動トラブルを調べる。systemdで、基本システムとローカルファイルシステムを用意し、通常の複数利用者向けサービスを起動せずに保守シェルを提供する標準ターゲットはどれか。",
        "choices": [
          "emergency.target",
          "multi-user.target",
          "graphical.target",
          "rescue.target"
        ],
        "correct": 3,
        "reasons": [
          "最小限のシェル環境で通常のマウントを引き込まない。",
          "複数利用者向けの通常サービスを起動する。",
          "通常サービスに加えてグラフィカルなログインを用意する。",
          "基本サービスとマウントを伴う単一利用者向けの保守環境である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/systemd.special.7.html"
      },
      {
        "number": 30,
        "category": "ファイルシステムとデバイス",
        "prompt": "日報の保存先ディレクトリがどのマウントに含まれるか確認したい。ディレクトリ自体はマウントポイントとは限らない。findmntでパスを渡す指定はどれか。",
        "choices": [
          "--options",
          "--target",
          "--source",
          "--types"
        ],
        "correct": 1,
        "reasons": [
          "マウントオプションで絞り込む。",
          "パスを含むファイルシステムを検索する。",
          "マウント元のデバイスなどを指定する。",
          "ファイルシステムの種類で絞り込む。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/findmnt.8.html"
      },
      {
        "number": 31,
        "category": "ファイルシステムとデバイス",
        "prompt": "保守台帳にext4のファイルシステム情報を転記する。tune2fsの一覧で最後に整合性検査を行った日時を示す項目はどれか。",
        "choices": [
          "Mount count",
          "Check interval",
          "Last checked",
          "Last mount time"
        ],
        "correct": 2,
        "reasons": [
          "マウント回数であり日時ではない。",
          "検査の間隔であり実施日時ではない。",
          "最後に検査した時刻を記録する。",
          "最後にマウントした時刻である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/tune2fs.8.html"
      },
      {
        "number": 32,
        "category": "ファイルシステムとデバイス",
        "prompt": "社内資料のディスクを参照専用にするため、通常のマウント時にファイルシステム経由の書き込みを許可しない指定を選ぶ。どれが該当するか。",
        "choices": [
          "ro",
          "rw",
          "noauto",
          "sync"
        ],
        "correct": 0,
        "reasons": [
          "読み取り専用でマウントする。",
          "読み書きを許可する。",
          "一括マウントの対象にするかを制御する。",
          "書き込みを同期的に扱う指定であり書き込み自体は許可する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 33,
        "category": "高度なストレージ管理",
        "prompt": "同容量の4台を使い、予備ディスクなしでRAID 5を構成する。各2 TBで管理領域を無視した場合、データに使える容量は合計いくらか。",
        "choices": [
          "4 TB",
          "2 TB",
          "6 TB",
          "8 TB"
        ],
        "correct": 2,
        "reasons": [
          "2台分を差し引いておりRAID 6に相当する。",
          "1台分だけでは3台分のデータ領域を数えられない。",
          "分散パリティに1台分を使うため3台分になる。",
          "パリティ分を差し引いていない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 34,
        "category": "高度なストレージ管理",
        "prompt": "LVMの論理ボリュームに格納された業務データを移行する。どの物理デバイス上に各セグメントがあるか一覧で確認したい。",
        "choices": [
          "vgs -o vg_free",
          "pvs -o pv_size",
          "df -h",
          "lvs -o +devices"
        ],
        "correct": 3,
        "reasons": [
          "グループの空き容量だけを表示する。",
          "物理ボリュームのサイズだけを表示する。",
          "ファイルシステムの容量を表示する。",
          "論理ボリュームの表示に配置先デバイスの列を加える。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lvs.8.html"
      },
      {
        "number": 35,
        "category": "高度なストレージ管理",
        "prompt": "従来型のLVMスナップショットで、作成後に元のデータの更新が続いている。スナップショットの失効を防ぐため特に監視すべきものはどれか。",
        "choices": [
          "変更前のブロックを保持する領域の使用率",
          "元のマウント先のファイル数だけ",
          "ホストの稼働時間だけ",
          "元のディスクの回転数だけ"
        ],
        "correct": 0,
        "reasons": [
          "差分領域を使い切るとスナップショットを維持できなくなる。",
          "既存ファイルの上書きでも差分は増える。",
          "経過時間と変更量は一致しない。",
          "変更前データの保存余力を示さない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lvcreate.8.html"
      },
      {
        "number": 36,
        "category": "ネットワーク構成",
        "prompt": "複数の回線を持つ社内サーバーで、特定の宛先への送信にカーネルが選ぶ出力インターフェースを、実際にパケットを送らず確認したい。",
        "choices": [
          "ip neigh show",
          "ip route get に宛先を指定する",
          "ip link show",
          "ip addr show"
        ],
        "correct": 1,
        "reasons": [
          "近隣機器の情報を表示する。",
          "指定した宛先について経路選択の結果を表示する。",
          "リンクの属性を表示するが宛先別の選択は行わない。",
          "割り当てられたアドレスを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "number": 37,
        "category": "ネットワーク構成",
        "prompt": "同一LAN内の管理対象機器について、Linuxの近隣キャッシュでSTALEと表示された。どの解釈が適切か。",
        "choices": [
          "対応情報は有効だが最近の到達確認がない",
          "物理アドレスをまだ取得できていない",
          "到達確認の試行が失敗に終わった",
          "管理者が固定した永久エントリである"
        ],
        "correct": 0,
        "reasons": [
          "必要に応じて再確認される状態であり直ちに障害とは言えない。",
          "解決途中はINCOMPLETEで表される。",
          "その状態はFAILEDで表される。",
          "固定された状態はPERMANENTである。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-neighbour.8.html"
      },
      {
        "number": 38,
        "category": "ネットワーク構成",
        "prompt": "社内機器の二つの回線に同じ宛先プレフィックスへのIPv4経路がある。同じ経路表で、どちらも利用可能、メトリックが100と300でほかの条件は同じ。通常はどの経路が選ばれるか。",
        "choices": [
          "両方とも無効になる",
          "100の経路",
          "300の経路",
          "必ず交互に選ばれる"
        ],
        "correct": 1,
        "reasons": [
          "同じ宛先でも優先度を変えて登録できる。",
          "同じ長さの経路では小さいメトリックが優先される。",
          "数値が大きいほど優先という規則ではない。",
          "異なるメトリックの登録だけでは等コスト分散にならない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "number": 39,
        "category": "システム保守",
        "prompt": "一般的なAutoconfを使う配布ソースで、コンパイラや必要なライブラリの有無を調べ、Makefile.inから環境に合ったMakefileを生成する段階はどれか。",
        "choices": [
          "make install",
          "make clean",
          "tarでの展開",
          "configure"
        ],
        "correct": 3,
        "reasons": [
          "構築済みの成果物を配置する段階である。",
          "ビルドで生じたファイルを整理する。",
          "配布物を取り出すだけで環境に合わせた検査はしない。",
          "対象環境の検査結果を反映してビルド用ファイルを作る。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 40,
        "category": "システム保守",
        "prompt": "予定保守の開始時刻を、これからログインする人にログイン成功後のメッセージとして伝えたい。標準の静的なMOTDを表示する構成で、案内を置くファイルはどれか。",
        "choices": [
          "/etc/hostname",
          "/etc/shells",
          "/etc/motd",
          "/etc/issue"
        ],
        "correct": 2,
        "reasons": [
          "機器のホスト名を記録する。",
          "ログインシェルの一覧を置く。",
          "ログイン後の利用者向けメッセージを置く。",
          "通常はローカルのログイン前に表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/motd.5.html"
      },
      {
        "number": 41,
        "category": "キャパシティプランニング",
        "prompt": "業務開始直後のCPU使用率を調べるため、Linuxのvmstatを5秒間隔で実行した。初回を省略する指定はない。CPU欄の最初の行と2行目の集計期間はどう違うか。",
        "choices": [
          "どちらも直前5秒間",
          "最初は直前5秒間、次は起動後全体",
          "最初は起動後全体、次は直前5秒間",
          "どちらも起動後全体"
        ],
        "correct": 2,
        "reasons": [
          "初回のCPU統計は直前5秒間だけに限定されない。",
          "初回と次回の集計期間が逆である。",
          "初回のCPU統計は起動からの平均で、それ以降は指定した区間の統計になる。",
          "2行目からは直前の測定区間が対象になる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/vmstat.8.html"
      },
      {
        "number": 42,
        "category": "キャパシティプランニング",
        "prompt": "8個の論理CPUを持つサーバーで、平均使用率は低いのに処理が遅い。特定のCPUだけに負荷が集中していないか、全CPUを個別に比較するにはどれを使うか。",
        "choices": [
          "df -h",
          "mpstat -P ALL",
          "free -h",
          "uptime"
        ],
        "correct": 1,
        "reasons": [
          "ファイルシステムの使用量を示す。",
          "全体と各論理CPUの統計を表示する。",
          "メモリとスワップの集計である。",
          "システム全体の負荷平均でありCPU別ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/mpstat.1.html"
      },
      {
        "number": 43,
        "category": "キャパシティプランニング",
        "prompt": "資料庫の空き容量は900 GB。毎月の純増が120 GBで一定のとき、月末に最低300 GBの空きを確保できるのは今から最長何か月か。",
        "choices": [
          "5か月",
          "4か月",
          "6か月",
          "7か月"
        ],
        "correct": 0,
        "reasons": [
          "使える600 GBを月120 GBで割ると5か月になる。",
          "420 GB残るためさらに1か月分の余裕がある。",
          "180 GBしか残らず下限を割る。",
          "60 GBしか残らず予備容量が不足する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 44,
        "category": "Linuxカーネル",
        "prompt": "稼働中のカーネルに対応する外部モジュールを構築する。標準的な配布版で対応する開発用ファイルを導入したとき、/lib/modules/リリース名/ の下でビルド用ツリーを指す名前はどれか。",
        "choices": [
          "modules.dep",
          "modules.alias",
          "kernel",
          "build"
        ],
        "correct": 3,
        "reasons": [
          "依存関係を記すファイルである。",
          "モジュールの別名をまとめたファイルである。",
          "導入済みのカーネルモジュールを格納する。",
          "外部モジュールの構築時に参照するツリーを指す。"
        ],
        "reference": "https://docs.kernel.org/kbuild/modules.html"
      },
      {
        "number": 45,
        "category": "Linuxカーネル",
        "prompt": "新しい機器のドライバーに別のモジュールが必要である。依存関係の索引を使って必要なモジュールも読み込む標準ツールはどれか。",
        "choices": [
          "insmod",
          "depmod",
          "lsmod",
          "modprobe"
        ],
        "correct": 3,
        "reasons": [
          "指定したモジュールを直接挿入し依存関係は自動解決しない。",
          "依存情報を生成するが読み込みは行わない。",
          "読み込み済みの一覧を示す。",
          "依存関係を解決して必要なものを順に扱う。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/modprobe.8.html"
      },
      {
        "number": 46,
        "category": "Linuxカーネル",
        "prompt": "更新前のカーネルで使った構成を調査する。ビルド時にIKCONFIGとIKCONFIG_PROCが有効で必要な機能がロード済みなら、実行中のカーネルの構成を圧縮形式で読める場所はどれか。",
        "choices": [
          "/proc/modules",
          "/proc/version",
          "/proc/config.gz",
          "/proc/cmdline"
        ],
        "correct": 2,
        "reasons": [
          "読み込み中のモジュールを示す。",
          "カーネル版やコンパイラ情報などを示す。",
          "組み込まれたビルド設定を公開する。",
          "起動時に渡した引数を示す。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 47,
        "category": "システムの起動",
        "prompt": "二つのsystemdサービスは両方とも起動対象に入っている。集計側から見て、準備サービスの起動処理が終わってから集計を始める順序だけを指定したい。",
        "choices": [
          "Requires=",
          "After=",
          "Before=",
          "Wants="
        ],
        "correct": 1,
        "reasons": [
          "強い依存を表すが単独では順序を指定しない。",
          "両方が起動する際に指定相手の後に並べる。",
          "指定相手より先に並べるため逆になる。",
          "相手も起動対象にするが単独では順序を決めない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/systemd.unit.5.html"
      },
      {
        "number": 48,
        "category": "システムの起動",
        "prompt": "従来のSysV initを採用した機器の復旧計画で、initdefaultエントリに指定された既定ランレベルを確認したい。",
        "choices": [
          "/etc/inittab",
          "/etc/fstab",
          "/etc/default/grub",
          "/etc/issue"
        ],
        "correct": 0,
        "reasons": [
          "initの動作や既定ランレベルを記述する。",
          "マウント設定の一覧である。",
          "GRUBの設定生成に使う。",
          "ログイン前の表示文を置く。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 49,
        "category": "システムの起動",
        "prompt": "起動時にネットワーク設定が完了してから動かしたいサービスがある。待機用サービスが適切に構成済みの場合、依存関係と起動順の指定に使う同期点はどれか。",
        "choices": [
          "network-online.target",
          "network.target",
          "local-fs.target",
          "timers.target"
        ],
        "correct": 0,
        "reasons": [
          "ネットワーク管理ソフトが接続準備完了と判断するまで待つための同期点である。",
          "ネットワーク管理の開始を示してもアドレス設定の完了までは保証しない。",
          "ローカルのファイルシステムに関する同期点である。",
          "タイマーユニットをまとめるためのターゲットである。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/systemd.special.7.html"
      },
      {
        "number": 50,
        "category": "ファイルシステムとデバイス",
        "prompt": "Btrfsの親サブボリュームの中に独立した子サブボリュームがある。親だけをスナップショットにした場合、子の資料はどう扱われるか。",
        "choices": [
          "子の全ファイルが必ず含まれる",
          "子の最新の内容が常に反映される",
          "子があると親の取得は必ず失敗する",
          "子の内容は含まれず別途取得が必要"
        ],
        "correct": 3,
        "reasons": [
          "通常の配下ディレクトリとは扱いが異なる。",
          "子を自動で参照し続ける仕組みではない。",
          "入れ子そのものは禁止されていない。",
          "スナップショットはサブボリュームの境界を越えて再帰しない。"
        ],
        "reference": "https://btrfs.readthedocs.io/en/latest/Subvolumes.html"
      },
      {
        "number": 51,
        "category": "ファイルシステムとデバイス",
        "prompt": "業務データ用のXFSの下にある論理ボリュームを拡張した。増えた領域を既存のXFSで使うための標準的な操作はどれか。",
        "choices": [
          "xfs_repairで検査する",
          "論理ボリュームを再表示するだけ",
          "マウント状態でxfs_growfsを使う",
          "resize2fsで拡張する"
        ],
        "correct": 2,
        "reasons": [
          "整合性の修復用で容量の拡張用ではない。",
          "下位領域の確認ではXFSのサイズは変わらない。",
          "拡張済みの下位領域に合わせてXFSを広げる。",
          "ext系向けである。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/xfs_growfs.8.html"
      },
      {
        "number": 52,
        "category": "ファイルシステムとデバイス",
        "prompt": "ディスクの管理表で、GPTの区画自体の識別子と、その中のファイルシステムの識別子を別々に記録する。blkidの出力で区画自体を指すものはどれか。",
        "choices": [
          "TYPE",
          "PARTUUID",
          "UUID",
          "LABEL"
        ],
        "correct": 1,
        "reasons": [
          "ファイルシステムの形式を示す。",
          "パーティションに付く識別子である。",
          "この構成ではファイルシステムの識別子である。",
          "ファイルシステムに付けた名前である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/blkid.8.html"
      },
      {
        "number": 53,
        "category": "高度なストレージ管理",
        "prompt": "LVMの容量調査で、グループ全体ではなく各物理ボリュームの未割り当て領域を比較したい。標準のpvs出力でどの列を見るか。",
        "choices": [
          "VG",
          "Fmt",
          "PFree",
          "PSize"
        ],
        "correct": 2,
        "reasons": [
          "所属するボリュームグループ名を示す。",
          "メタデータの形式を示す。",
          "物理ボリュームごとの空き容量を示す。",
          "割り当て済みの領域を含むサイズである。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/pvs.8.html"
      },
      {
        "number": 54,
        "category": "高度なストレージ管理",
        "prompt": "同じ容量のディスクで構成する資料庫で、任意の2台の同時故障に耐えることが必須である。次の標準的な構成のうち要件を満たすものはどれか。",
        "choices": [
          "4台のRAID 6",
          "4台のRAID 5",
          "2台ずつミラーにした4台のRAID 10",
          "4台のRAID 0"
        ],
        "correct": 0,
        "reasons": [
          "二重のパリティにより任意の2台が故障しても復元可能である。",
          "耐えられるのは1台の故障までである。",
          "同じミラーの2台が同時に故障すると維持できない。",
          "冗長性がないため1台の故障にも耐えない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 55,
        "category": "ネットワーク構成",
        "prompt": "IPv6のアドレス更新作業中、ip addrで古いアドレスにdeprecatedと表示された。valid_lftはまだ残っている。通常の送信元選択でどう扱われるか。",
        "choices": [
          "常に新規通信の第一候補になる",
          "既存の通信に使えるが新規通信では優先されにくい",
          "既に無効で即座に削除された",
          "重複アドレス検出の進行中である"
        ],
        "correct": 1,
        "reasons": [
          "利用可能な優先アドレスがあればそちらを選ぶ。",
          "優先期間は終了していても有効期間は残っている。",
          "有効期間の終了とは異なる。",
          "確認中を表す状態はtentativeである。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-address.8.html"
      },
      {
        "number": 56,
        "category": "ネットワーク構成",
        "prompt": "Linux端末に複数の経路表がある。送信元アドレスなどに応じてどの表を調べるか、その規則と優先順位を一覧にしたい。",
        "choices": [
          "ip route show table main",
          "ip link show",
          "ip neigh show",
          "ip rule show"
        ],
        "correct": 3,
        "reasons": [
          "主経路表の中身だけを表示する。",
          "リンクの属性を表示する。",
          "隣接機器の情報を表示する。",
          "ポリシールーティングの規則を表示する。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 57,
        "category": "ネットワーク構成",
        "prompt": "自社LANの端末で、標準的なEthernetのMTUが1500バイトである。IPv4ヘッダー20バイト、UDPヘッダー8バイトで、追加のヘッダーがない場合、断片化なしで送れるUDPデータの最大長はどれか。",
        "choices": [
          "1500バイト",
          "1472バイト",
          "1480バイト",
          "1492バイト"
        ],
        "correct": 1,
        "reasons": [
          "ヘッダー込みのIPパケットの上限である。",
          "1500から20と8を差し引く。",
          "UDPヘッダーの8バイトを含んだ値である。",
          "IPv4ヘッダーの20バイトを引いていない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 58,
        "category": "ネットワーク構成",
        "prompt": "管理端末の無線LANで、現在接続しているアクセスポイントの識別子や信号強度を確認したい。iwで対象の無線インターフェースに対して使う表示はどれか。",
        "choices": [
          "reg get",
          "list",
          "event",
          "link"
        ],
        "correct": 3,
        "reasons": [
          "無線の規制ドメインを確認する。",
          "無線機器の対応機能などを表示する。",
          "発生するイベントを監視するもので現在の接続情報の照会とは異なる。",
          "現在の接続先や受信信号の状態を確認できる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 59,
        "category": "システム保守",
        "prompt": "バックアップの完了通知だけでは業務再開に必要な時間が分からない。復元にかかる時間と資料の利用可否を確かめる方法はどれか。",
        "choices": [
          "隔離した検証先で復元し、所要時間を測って資料の内容を確認する",
          "バックアップの容量だけを比較する",
          "保存先の空き容量だけを確認する",
          "完了通知の到着時刻だけを記録する"
        ],
        "correct": 0,
        "reasons": [
          "復元手順、所要時間、利用できる状態かをまとめて検証できる。",
          "復元時の速度や内容は分からない。",
          "保存余力と復元時間は別の指標である。",
          "バックアップ終了の時刻から復元時間は測れない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 60,
        "category": "システム保守",
        "prompt": "社内ツールの配布元から、現在のソースに対応する統一diff形式の修正ファイルを入手し、内容もレビューした。この差分を作業用コピーに適用するための専用ツールはどれか。",
        "choices": [
          "make",
          "tar",
          "patch",
          "diff"
        ],
        "correct": 2,
        "reasons": [
          "依存関係に従ってビルド処理を進める。",
          "複数ファイルを一つのアーカイブにまとめる。",
          "差分の指示に沿って対象ファイルを更新する。",
          "二つの版を比較し差分を作る。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 61,
        "category": "キャパシティプランニング",
        "prompt": "仮想マシンの処理が遅い時間に、ハイパーバイザーが別の仮想CPUを動かしていたために、この仮想CPUが実行を待った時間の割合をmpstatで調べたい。どの列を見るか。",
        "choices": [
          "%idle",
          "%steal",
          "%usr",
          "%iowait"
        ],
        "correct": 1,
        "reasons": [
          "未処理のディスクI/Oがなくアイドルだった時間の割合である。",
          "ハイパーバイザーが別の仮想CPUを処理する間に待たされた時間の割合である。",
          "ユーザー空間で通常優先度の処理を実行した時間の割合である。",
          "未処理のディスクI/Oがある状態でアイドルだった時間の割合である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/mpstat.1.html"
      },
      {
        "number": 62,
        "category": "Linuxカーネル",
        "prompt": "自社向けLinuxカーネルのモジュールをコンパイルし終えた。構築したモジュールを導入先のモジュール用ディレクトリに配置するmakeターゲットはどれか。",
        "choices": [
          "modules_install",
          "modules",
          "menuconfig",
          "bzImage"
        ],
        "correct": 0,
        "reasons": [
          "構築済みモジュールを導入先へ配置する。",
          "モジュールを構築する段階である。",
          "設定項目を対話的に選ぶ。",
          "圧縮カーネルイメージの構築に使う。"
        ],
        "reference": "https://docs.kernel.org/kbuild/modules.html"
      },
      {
        "number": 63,
        "category": "システムの起動",
        "prompt": "朝の点検で、起動後に失敗状態のまま残っているsystemdユニットを種類を問わず一覧にしたい。",
        "choices": [
          "systemctl list-jobs",
          "systemctl list-timers",
          "systemctl get-default",
          "systemctl --failed"
        ],
        "correct": 3,
        "reasons": [
          "進行中や待機中のジョブが対象になる。",
          "タイマーの予定や実績が対象になる。",
          "既定ターゲットを表示する。",
          "現在failed状態のユニットに絞って表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 64,
        "category": "ファイルシステムとデバイス",
        "prompt": "autofsの間接マップで起点が /資料、キーが sales である。利用者がこのキーの共有領域を参照するパスはどれか。",
        "choices": [
          "/sales",
          "/資料/sales",
          "/sales/資料",
          "/etc/auto.master/sales"
        ],
        "correct": 1,
        "reasons": [
          "起点のディレクトリが含まれていない。",
          "間接マップでは起点の下にキーを連ねる。",
          "起点とキーの順序が逆である。",
          "親マップの設定ファイルは参照用のディレクトリではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/auto.master.5.html"
      },
      {
        "number": 65,
        "category": "キャパシティプランニング",
        "prompt": "昨日の昼休みに処理が遅れた。sysstatがCPU統計を収集しており、昨日の日次ファイルもある。保存された時間帯別のCPU使用率を読み出すにはどれが適切か。",
        "choices": [
          "uname のリリースを調べる",
          "sar の -u と -f で日次ファイルを指定する",
          "現在のtopの先頭画面を見る",
          "free の合計欄を見る"
        ],
        "correct": 1,
        "reasons": [
          "カーネルの版から過去のCPU使用率は分からない。",
          "-uでCPU統計を選び、-fで収集済みデータを読める。",
          "現在の負荷が中心で昨日の履歴は復元できない。",
          "現在のメモリ容量を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/sar.1.html"
      },
      {
        "number": 66,
        "category": "キャパシティプランニング",
        "prompt": "LinuxでCPU使用率が低い時間にもロードアベレージが高い。ディスク処理の待ちが多いという観測と両立する理由はどれか。",
        "choices": [
          "ロードアベレージはCPU使用率の百分率である",
          "ログイン中の人数だけを平均する",
          "メモリ使用量をGB単位で示す",
          "割り込み不能な待ち状態のタスクも集計される"
        ],
        "correct": 3,
        "reasons": [
          "処理対象のタスク数に基づく平均である。",
          "利用者数とタスクの状態は別に集計される。",
          "メモリ容量を示す指標ではない。",
          "実行可能なタスクに加えてディスクI/Oなどを待つD状態も含み得る。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/uptime.1.html"
      },
      {
        "number": 67,
        "category": "Linuxカーネル",
        "prompt": "カーネルの同じソースから複数構成をビルドする。ソースとは別の出力ディレクトリをmakeの引数で明示する指定はどれか。",
        "choices": [
          "O=",
          "ARCH=",
          "CROSS_COMPILE=",
          "V="
        ],
        "correct": 0,
        "reasons": [
          "設定や生成物を置く出力先を指定する。",
          "対象アーキテクチャを選ぶ。",
          "クロス開発ツールの接頭辞などを選ぶ。",
          "ビルド時の表示の詳しさを調整する。"
        ],
        "reference": "https://docs.kernel.org/kbuild/kbuild.html"
      },
      {
        "number": 68,
        "category": "Linuxカーネル",
        "prompt": "運用台帳にカーネルパラメーターの現在値だけを転記する。sysctlに項目名を渡し、出力から項目名を省く指定はどれか。",
        "choices": [
          "-a",
          "-e",
          "-n",
          "-N"
        ],
        "correct": 2,
        "reasons": [
          "利用可能な項目をまとめて列挙する。",
          "不明なキーに関するエラーを抑える指定である。",
          "値だけを表示する。",
          "値を省いて名前だけを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/sysctl.8.html"
      },
      {
        "number": 69,
        "category": "システムの起動",
        "prompt": "systemdの集計サービスを起動するとき、補助サービスも起動対象に加えたい。補助側が起動に失敗しても集計側を動かせる弱い依存関係はどれか。",
        "choices": [
          "Wants=",
          "After=",
          "Before=",
          "Conflicts="
        ],
        "correct": 0,
        "reasons": [
          "相手の起動も要求するが、失敗だけを理由に自分の起動を止めない。",
          "順序を指定するだけで相手を起動対象に加えない。",
          "相手より先という順序だけを指定する。",
          "同時に稼働させない関係を表す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 70,
        "category": "システムの起動",
        "prompt": "起動時の障害調査で、サービスの現在の稼働状態と、自動起動用に有効化されているかを別々に確認したい。順にどのsystemctlサブコマンドを使うか。",
        "choices": [
          "get-default と list-timers",
          "is-active と is-enabled",
          "is-enabled と is-active",
          "is-failed と list-jobs"
        ],
        "correct": 1,
        "reasons": [
          "既定ターゲットとタイマーの情報が対象になる。",
          "前者が現在の活動状態、後者が有効化状態を調べる。",
          "調べる順番が逆である。",
          "失敗状態と進行中のジョブだけでは両方を判定できない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 71,
        "category": "ファイルシステムとデバイス",
        "prompt": "保守計画のレビューで、util-linuxのfsckがどの検査プログラムを呼ぶ予定かを、実際の検査を始めずに表示したい。",
        "choices": [
          "-T",
          "-s",
          "-N",
          "-V"
        ],
        "correct": 2,
        "reasons": [
          "起動時のタイトルを省く。",
          "検査を直列化するが実行は行う。",
          "実行予定の処理を表示するだけで検査を実行しない。",
          "詳細表示を有効にするが検査の実行は止めない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/fsck.8.html"
      },
      {
        "number": 72,
        "category": "ファイルシステムとデバイス",
        "prompt": "既存のディレクトリを別のディレクトリでもマウントとして見せたい。ファイルの複製は不要で、配下の別マウントは含めない。",
        "choices": [
          "再帰的なバインドマウント",
          "シンボリックリンク",
          "ディレクトリのコピー",
          "通常のバインドマウント"
        ],
        "correct": 3,
        "reasons": [
          "配下の別マウントも対象に含める。",
          "パスの参照を作るがマウントにはならない。",
          "別の実体を作るため変更が共有されない。",
          "指定した場所を別の位置にも接続し、配下の別マウントは複製しない。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 73,
        "category": "高度なストレージ管理",
        "prompt": "稼働中のLinuxソフトウェアRAIDについて、アレイ本体を指定して構成メンバーごとの役割と現在の状態を確認するmdadmの操作はどれか。",
        "choices": [
          "--examine",
          "--help",
          "--version",
          "--detail"
        ],
        "correct": 3,
        "reasons": [
          "個々の構成デバイス上のメタデータを調べる。",
          "使用方法を表示する。",
          "管理ツール自体の版を表示する。",
          "稼働中のアレイを対象に詳細を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/mdadm.8.html"
      },
      {
        "number": 74,
        "category": "高度なストレージ管理",
        "prompt": "LVMで1物理エクステントが4 MiBのグループから、通常のリニア論理ボリュームに768エクステントを割り当てた。容量は何GiBか。",
        "choices": [
          "4 GiB",
          "12 GiB",
          "3 GiB",
          "0.75 GiB"
        ],
        "correct": 2,
        "reasons": [
          "その容量には1024エクステント必要になる。",
          "3072 MiBに再度4を掛けている。",
          "4 MiBの768個分は3072 MiBで、1024で割ると3になる。",
          "エクステントを1 MiBとして計算している。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lvm.8.html"
      },
      {
        "number": 75,
        "category": "高度なストレージ管理",
        "prompt": "LVMの構成変更前にvgcfgbackupで保存したものを確認する。このファイルだけでは復元できず、別途バックアップすべきものはどれか。",
        "choices": [
          "論理ボリュームのセグメント配置",
          "論理ボリュームに保存された顧客帳票の本文",
          "ボリュームグループの名称",
          "物理ボリュームの識別子"
        ],
        "correct": 1,
        "reasons": [
          "領域の対応関係は構成メタデータに含まれる。",
          "保存対象はLVMの構成情報であり、ファイルの中身は含まれない。",
          "グループを識別する構成情報に含まれる。",
          "グループを構成する情報として記録される。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/vgcfgbackup.8.html"
      },
      {
        "number": 76,
        "category": "ネットワーク構成",
        "prompt": "端末に新しく設定されたIPv6アドレスにtentativeという表示がある。ネットワーク管理者が把握すべき状態はどれか。",
        "choices": [
          "重複アドレス検出がまだ完了していない",
          "重複検出に失敗したことが確定した",
          "優先期間だけが終了した",
          "物理リンクの速度が確定した"
        ],
        "correct": 0,
        "reasons": [
          "同じアドレスが使われていないか確認中の段階である。",
          "失敗の確定はdadfailedで区別される。",
          "優先期間終了はdeprecatedで示される。",
          "アドレスの状態はリンク速度を示さない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-address.8.html"
      },
      {
        "number": 77,
        "category": "ネットワーク構成",
        "prompt": "自社の集計サーバーで現在のソケット利用状況を把握する。個々の接続先の列挙をせず、プロトコル別の件数などの要約を得るssの指定はどれか。",
        "choices": [
          "-t",
          "-u",
          "-s",
          "-n"
        ],
        "correct": 2,
        "reasons": [
          "TCPに絞るが件数の要約指定ではない。",
          "UDPを対象にする指定である。",
          "ソケット統計のサマリーを表示する。",
          "名前解決をせず数値で表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ss.8.html"
      },
      {
        "number": 78,
        "category": "ネットワーク構成",
        "prompt": "同じLANにある端末でIPv4の接続設定を検算する。192.168.10.78/26 が属するサブネットのネットワークアドレスはどれか。",
        "choices": [
          "192.168.10.64",
          "192.168.10.0",
          "192.168.10.127",
          "192.168.10.128"
        ],
        "correct": 0,
        "reasons": [
          "64個単位で区切るため78は64から127までの区間に入る。",
          "最初の区間は63までである。",
          "該当区間のブロードキャストアドレスである。",
          "次の区間の先頭である。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 79,
        "category": "システム保守",
        "prompt": "配布した資料のバックアップに、内容だけでなく所有者や権限、時刻も残したい。権限と保存先が対応している場合、rsyncの基本的なアーカイブモードを選ぶ短い指定はどれか。",
        "choices": [
          "-r",
          "-t",
          "-v",
          "-a"
        ],
        "correct": 3,
        "reasons": [
          "再帰転送だけでは属性の保持を一括指定できない。",
          "更新時刻だけを保持する指定である。",
          "処理内容の表示を詳しくする。",
          "再帰転送に加えて権限、所有者、グループ、更新時刻などの保持をまとめて指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/rsync.1.html"
      },
      {
        "number": 80,
        "category": "システム保守",
        "prompt": "1本の磁気テープに複数のバックアップを順に書き込む。LinuxのSCSIテープドライバーで、デバイスを閉じても自動的には巻き戻さない、最初の装置の標準的な名前はどれか。",
        "choices": [
          "/dev/sda",
          "/dev/st0",
          "/dev/nst0",
          "/dev/nst1"
        ],
        "correct": 2,
        "reasons": [
          "通常はディスク用でありテープ装置ではない。",
          "閉じたときに自動で巻き戻す。",
          "先頭のnは自動巻き戻しを行わない装置を表す。",
          "自動巻き戻しはしないが2台目を指す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man4/st.4.html"
      },
      {
        "number": 81,
        "category": "キャパシティプランニング",
        "prompt": "月次集計の処理能力を比較する。同じ種類の伝票を旧環境は20分で6000件、新環境は15分で5400件処理した。1分あたりの平均処理件数は旧環境に比べてどう変化したか。",
        "choices": [
          "10%減少",
          "20%増加",
          "25%増加",
          "変化なし"
        ],
        "correct": 1,
        "reasons": [
          "処理した総件数だけを比較しており、所要時間を考慮していない。",
          "毎分300件から360件に増えたので、増加率は60を300で割った20%になる。",
          "計測時間の短縮率と単位時間あたりの処理件数の増加率は異なる。",
          "同じ処理能力なら15分で4500件になる。"
        ],
        "reference": "https://www.lpi.org/ja/our-certifications/exam-201-202-objectives/"
      },
      {
        "number": 82,
        "category": "キャパシティプランニング",
        "prompt": "夜間のディスク負荷を調査する。装置全体の統計に加え、どの集計プロセスが毎秒何KiB読み書きしたかをPIDごとに比較したい。",
        "choices": [
          "iostat -x",
          "mpstat -P ALL",
          "free -k",
          "pidstat -d"
        ],
        "correct": 3,
        "reasons": [
          "装置ごとの詳細な統計が中心でPIDごとの表ではない。",
          "CPUごとの統計を表示する。",
          "メモリ量をKiB単位で表示する。",
          "タスクごとのI/O統計を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/pidstat.1.html"
      },
      {
        "number": 83,
        "category": "Linuxカーネル",
        "prompt": "配布版のカーネル更新に合わせて、登録済みの外部ドライバーを新しいカーネル向けに自動で再ビルドできるようにしたい。対応する仕組みはどれか。",
        "choices": [
          "depmod",
          "udev",
          "DKMS",
          "GRUB"
        ],
        "correct": 2,
        "reasons": [
          "構築済みのモジュールの依存情報を生成する。",
          "機器のイベントに応じてデバイスを管理する。",
          "モジュールのソースとカーネルの版を管理し再構築を支援する。",
          "起動するカーネルを読み込む。"
        ],
        "reference": "https://github.com/dell/dkms"
      },
      {
        "number": 84,
        "category": "Linuxカーネル",
        "prompt": "新しいカーネルで起動する端末に、ルート領域へアクセスするためのドライバーを含む初期RAMファイルシステムを用意したい。対応する配布版でそのイメージを生成するツールはどれか。",
        "choices": [
          "dracut",
          "lsinitrd",
          "modinfo",
          "efibootmgr"
        ],
        "correct": 0,
        "reasons": [
          "起動初期に使うプログラムやモジュールをまとめてinitramfsを生成する。",
          "既存の初期イメージの内容を調べる。",
          "モジュールの情報を表示する。",
          "UEFIの起動エントリを管理する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/dracut.8.html"
      },
      {
        "number": 85,
        "category": "Linuxカーネル",
        "prompt": "機器の保守で、modprobeが特定のモジュールを読み込むときに使用する既定のパラメーターを設定ファイルに記録したい。modprobe.dのどの指示を使うか。",
        "choices": [
          "options",
          "alias",
          "softdep",
          "blacklist"
        ],
        "correct": 0,
        "reasons": [
          "対象モジュールに渡す引数を指定する。",
          "別の名前とモジュール名を対応付ける。",
          "前後で読み込む補助モジュールを指定する。",
          "モジュール内部の別名による選択を抑えるための指定である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/modprobe.d.5.html"
      },
      {
        "number": 86,
        "category": "システムの起動",
        "prompt": "systemdで起動時に一度だけ資料の索引を作る。処理が終了してから後続のユニットへ進むよう、完了を起動の区切りにするサービス種別はどれか。",
        "choices": [
          "Type=forking",
          "Type=oneshot",
          "Type=simple",
          "Type=notify"
        ],
        "correct": 1,
        "reasons": [
          "親プロセスが終了し子が常駐する方式を想定する。",
          "起動コマンドの終了を待って起動処理を完了する。",
          "プロセスの開始段階で後続に進めるため集計完了を待たない。",
          "サービス自身からの準備完了通知を前提とする。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/systemd.service.5.html"
      },
      {
        "number": 87,
        "category": "システムの起動",
        "prompt": "保守対象のsystemdサービスで、配布元の定義と管理者の追加設定をファイルの出所ごとに読みたい。ディスク上の本体とドロップインの内容を続けて表示するサブコマンドはどれか。",
        "choices": [
          "show",
          "status",
          "list-dependencies",
          "cat"
        ],
        "correct": 3,
        "reasons": [
          "管理プロセスが把握するプロパティを表示する。",
          "稼働状況と直近のログなどの概要を示す。",
          "依存するユニットの関係を表示する。",
          "ユニットを構成するファイルのパスと内容を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/systemctl.1.html"
      },
      {
        "number": 88,
        "category": "システムの起動",
        "prompt": "起動時に接続されていないことがある補助ディスクを管理する。systemdの /etc/fstab で、通常の自動マウントは試みつつ、失敗しても起動を続けるための指定はどれか。",
        "choices": [
          "ro",
          "_netdev",
          "nofail",
          "noauto"
        ],
        "correct": 2,
        "reasons": [
          "読み取り専用にするだけで失敗時の依存関係は変わらない。",
          "ネットワークを必要とするマウントとして扱う指定である。",
          "標準の起動ターゲットから必須のマウントとして扱われなくなる。",
          "通常の起動時にマウントを試みるという要件を満たさない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/systemd.mount.5.html"
      },
      {
        "number": 89,
        "category": "ファイルシステムとデバイス",
        "prompt": "保守時間にアンマウント済みのXFSを点検する。修復は結果を確認してから判断するため、xfs_repairで変更を加えずに問題を報告させる指定を選ぶ。",
        "choices": [
          "-f",
          "-P",
          "-n",
          "-v"
        ],
        "correct": 2,
        "reasons": [
          "対象が通常ファイルのイメージであることを示す。",
          "先読みを無効にする指定である。",
          "変更しないモードで検査を行う。",
          "詳細表示にするが変更を防ぐ指定ではない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/xfs_repair.8.html"
      },
      {
        "number": 90,
        "category": "ファイルシステムとデバイス",
        "prompt": "複製を持つBtrfsで、運用中に保存済みブロックを読み出してチェックサムを検査し、正常な複製があれば不良箇所を補いたい。",
        "choices": [
          "scrub",
          "balance",
          "subvolume list",
          "filesystem usage"
        ],
        "correct": 0,
        "reasons": [
          "データやメタデータを検証し、書き込み可能な構成で正常な複製から修復できる。",
          "ブロックグループの再配置が目的である。",
          "サブボリュームを列挙する。",
          "領域の割り当てや使用量を集計する。"
        ],
        "reference": "https://btrfs.readthedocs.io/en/latest/btrfs-scrub.html"
      },
      {
        "number": 91,
        "category": "ファイルシステムとデバイス",
        "prompt": "新規に確保した空の専用領域に対してmkswapが正常終了した。この直後に保証されることはどれか。",
        "choices": [
          "通常のファイルを置けるようになった",
          "スワップ領域として使うための管理情報が作られた",
          "既にページの退避が始まった",
          "次回起動時の有効化が登録された"
        ],
        "correct": 1,
        "reasons": [
          "スワップ領域は一般のファイル保存用ではない。",
          "利用準備の処理で、利用開始は別の操作になる。",
          "有効化と実際の退避は初期化だけでは起きない。",
          "永続的な起動設定は別途必要である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/mkswap.8.html"
      },
      {
        "number": 92,
        "category": "高度なストレージ管理",
        "prompt": "LinuxのソフトウェアRAIDで、稼働中のアレイに予備ディスクを用意する。通常のホットスペアの役割はどれか。",
        "choices": [
          "平常時からデータ容量を増やす",
          "削除前のファイルを世代別に残す",
          "アレイの構成情報だけを置く",
          "メンバー故障時に再構築先として利用する"
        ],
        "correct": 3,
        "reasons": [
          "待機中の予備は通常のデータ容量に加算しない。",
          "世代管理には別のバックアップが必要である。",
          "予備は構成台帳専用の媒体ではない。",
          "交換作業を待たずに冗長性の回復を始められる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/mdadm.8.html"
      },
      {
        "number": 93,
        "category": "高度なストレージ管理",
        "prompt": "LVMで通常の論理ボリュームを100 GiBから増やす。lvextendのサイズ指定で、最終サイズを指定せず今より20 GiB増やす表記はどれか。",
        "choices": [
          "-l +20",
          "-L +20G",
          "-L 20G",
          "-L +120G"
        ],
        "correct": 1,
        "reasons": [
          "20エクステントの追加であり20 GiBを直接表していない。",
          "先頭のプラスにより現在の容量を基準とした追加量になる。",
          "最終サイズ20 GiBを指定するため現在より小さい。",
          "現在の容量にさらに120 GiBを加える。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lvextend.8.html"
      },
      {
        "number": 94,
        "category": "ネットワーク構成",
        "prompt": "端末のIPv6設定で、ルーターを越えて転送されないリンクローカルアドレスだけを一覧にしたい。ip -6 addr show に加える条件はどれか。",
        "choices": [
          "scope host",
          "scope global",
          "deprecated",
          "scope link"
        ],
        "correct": 3,
        "reasons": [
          "端末内だけで使うアドレスを選ぶ。",
          "リンク内に限定されないスコープを選ぶ。",
          "優先期間が終了した状態を選ぶためスコープとは異なる。",
          "同一リンクの範囲で使うアドレスを選ぶ。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-address.8.html"
      },
      {
        "number": 95,
        "category": "ネットワーク構成",
        "prompt": "保守端末の有線インターフェースで、管理上は有効だが物理層からキャリアが報告されていない。ip linkの表示と整合する組み合わせはどれか。",
        "choices": [
          "UPがありLOWER_UPがない",
          "UPとLOWER_UPが両方ある",
          "UPがなくLOWER_UPもない",
          "MTUが1500であることだけ"
        ],
        "correct": 0,
        "reasons": [
          "管理上の有効状態と下位層のリンク状態は別に表される。",
          "下位層もリンクありと報告している。",
          "管理上も無効である。",
          "最大転送単位からリンクの状態は判定できない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-link.8.html"
      },
      {
        "number": 96,
        "category": "ネットワーク構成",
        "prompt": "自社アプリの接続状況を端末内で集計する。ssで名前やサービス名へ変換せず、アドレスとポート番号を数値のまま比較するにはどの指定を選ぶか。",
        "choices": [
          "-4",
          "-t",
          "-n",
          "-s"
        ],
        "correct": 2,
        "reasons": [
          "IPv4に限定するだけで数値表示を指定しない。",
          "TCPを対象にするがポートの表記は指定しない。",
          "名前の解決を行わず数値表示にする。",
          "ソケットの要約統計を出す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ss.8.html"
      },
      {
        "number": 97,
        "category": "ネットワーク構成",
        "prompt": "IPv6の近隣キャッシュを点検している。隣接機器のリンク層アドレスの解決を開始したが、まだ結果を得ていない状態を表すものはどれか。",
        "choices": [
          "REACHABLE",
          "STALE",
          "PERMANENT",
          "INCOMPLETE"
        ],
        "correct": 3,
        "reasons": [
          "到達可能であることを最近確認した状態である。",
          "対応情報は残っているが最近の到達確認がない。",
          "管理者が固定したエントリを示す。",
          "解決処理が進行中で対応情報が未確定である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-neighbour.8.html"
      },
      {
        "number": 98,
        "category": "ネットワーク構成",
        "prompt": "別々の経路表を使うサーバーで、主経路表だけを見ても構成を把握できない。ip route show にどの指定を加えると全経路表が対象になるか。",
        "choices": [
          "table local",
          "table 100",
          "table all",
          "table main"
        ],
        "correct": 2,
        "reasons": [
          "自端末宛てなどのローカル経路表に限定する。",
          "番号100の経路表だけを指定する。",
          "特定の表だけに限定せず各表の経路を表示する。",
          "主経路表に限定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "number": 99,
        "category": "システム保守",
        "prompt": "資料をrsyncでバックアップする前に、転送先を変更せず同期予定の内容を確認したい。詳細表示と併用する指定はどれか。",
        "choices": [
          "--checksum",
          "--dry-run",
          "--progress",
          "--stats"
        ],
        "correct": 1,
        "reasons": [
          "変更の判定方法を変えるが実際の更新は止めない。",
          "転送を模擬して実際の更新を行わない。",
          "進捗を表示するだけで更新は行われる。",
          "統計を表示するだけで模擬実行にはならない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/rsync.1.html"
      },
      {
        "number": 100,
        "category": "システム保守",
        "prompt": "自社ビルドの実行ファイルをGNU installで所定の場所へコピーする。配置先ファイルのアクセス権を数値で明示する指定はどれか。",
        "choices": [
          "-m",
          "-o",
          "-g",
          "-p"
        ],
        "correct": 0,
        "reasons": [
          "配置するファイルのモードを指定する。",
          "所有者を指定する。",
          "所有グループを指定する。",
          "元のアクセス時刻や更新時刻を保持する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/install.1.html"
      }
    ]
  }
};
