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
      }
    ]
  }
};
