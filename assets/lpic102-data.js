window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashを通常の対話型・非ログインシェルとして開くたびに、自分専用の別名を設定したい。標準で直接読み込まれる個人用ファイルはどれか。",
        "choices": [
          "~/.bash_profile",
          "/etc/profile",
          "~/.bashrc",
          "~/.bash_logout"
        ],
        "correct": 2,
        "reasons": [
          "ログイン時に読む個人設定である。",
          "ログイン時のシステム共通設定である。",
          "対話型の非ログインシェルが起動時に読む。",
          "ログインシェルの終了時に使う。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 2,
        "category": "シェルとシェルスクリプト",
        "prompt": "月次処理で検算と帳票作成を順に行う。検算が終了ステータス0を返したときだけ次の処理へ進む接続記号はどれか。",
        "choices": [
          "&&",
          ";",
          "&",
          "パイプ記号"
        ],
        "correct": 0,
        "reasons": [
          "左側が成功した場合だけ右側を実行する。",
          "左側の成否に関係なく次へ進む。",
          "左側をバックグラウンドで動かし、成功を待たない。",
          "標準出力を次へ渡す仕組みで、成功を条件にしない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 3,
        "category": "シェルとシェルスクリプト",
        "prompt": "シェルスクリプトで、既に決まっている三つの支店名を順番に一つずつ変数に入れ、同じ集計を繰り返したい。最も直接的な構文はどれか。",
        "choices": [
          "if",
          "read",
          "test",
          "for"
        ],
        "correct": 3,
        "reasons": [
          "条件で処理を分けるが反復はしない。",
          "入力から値を読み取るだけである。",
          "条件の真偽を終了ステータスで返す。",
          "列挙した値を順に割り当てて反復する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 4,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "X11の端末で、描画を依頼するアプリから見て接続先のXサーバーと画面を示す環境変数はどれか。",
        "choices": [
          "SHELL",
          "DISPLAY",
          "LANG",
          "TERM"
        ],
        "correct": 1,
        "reasons": [
          "利用者のシェルを示す。",
          "Xクライアントが表示先を特定する。",
          "言語などの既定値を決める。",
          "端末の種類を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 5,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "複数のキーを同時に押すのが難しい社員が、修飾キーと文字キーを順番に押してショートカットを使いたい。どの支援機能を選ぶか。",
        "choices": [
          "スクリーンリーダー",
          "固定キー",
          "スローキー",
          "バウンスキー"
        ],
        "correct": 1,
        "reasons": [
          "画面の情報を音声などで伝える。",
          "修飾キーを離してから次のキーを押せる。",
          "一定時間押し続けた入力だけを受け取る。",
          "短時間に繰り返された同じキーの入力を抑える。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 6,
        "category": "管理業務",
        "prompt": "ローカルアカウントの台帳と照合するため、ユーザー名、UID、ホームディレクトリ、ログインシェルが同じ行にあるファイルを確認したい。",
        "choices": [
          "/etc/skel",
          "/etc/shells",
          "/etc/passwd",
          "/etc/group"
        ],
        "correct": 2,
        "reasons": [
          "新規ホームに配るひな型のディレクトリである。",
          "有効なログインシェルのパスを列挙する。",
          "利用者ごとに識別番号やホーム、シェルを記録する。",
          "グループ名やGIDなどを記録する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 7,
        "category": "管理業務",
        "prompt": "標準的なユーザー用crontabで毎週月曜の午前6時30分に日報を集計する。時刻指定の5欄はどれか。",
        "choices": [
          "30 6 * * 1",
          "6 30 * * 1",
          "30 6 1 * *",
          "30 6 * 1 *"
        ],
        "correct": 0,
        "reasons": [
          "分、時、日、月、曜日の順で曜日1は月曜になる。",
          "時の欄に範囲外の30を置いている。",
          "毎月1日の指定になる。",
          "1月の毎日を指定している。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/crontab.5.html"
      },
      {
        "number": 8,
        "category": "管理業務",
        "prompt": "定期処理とは別に、明日の指定時刻に一度だけ資料の集計を予約したい。対応するデーモンは稼働中である。",
        "choices": [
          "atq",
          "sleep",
          "date",
          "at"
        ],
        "correct": 3,
        "reasons": [
          "予約済みのジョブを一覧表示する。",
          "実行中の処理を一定時間待たせる。",
          "日付や時刻を扱うがジョブは登録しない。",
          "指定時刻に一度だけ行うジョブを登録できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 9,
        "category": "管理業務",
        "prompt": "LC_ALLを設定していない環境で、メッセージの言語を維持したまま日付や曜日の表示形式だけを地域に合わせたい。",
        "choices": [
          "LC_COLLATE",
          "LC_MESSAGES",
          "LC_TIME",
          "LC_NUMERIC"
        ],
        "correct": 2,
        "reasons": [
          "文字列の照合順序を扱う。",
          "メッセージの言語に関わる。",
          "日時の表記に対応する区分である。",
          "小数点などの数値表記を扱う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 10,
        "category": "重要なシステムサービス",
        "prompt": "chronydを使う端末で、現在の参照先やシステム時刻のずれなど、同期状態の概要を読み取りたい。",
        "choices": [
          "uptime",
          "chronyc tracking",
          "hwclock --show",
          "date"
        ],
        "correct": 1,
        "reasons": [
          "起動後の経過時間や平均負荷を表示する。",
          "参照IDや時刻差、同期状態をまとめて表示する。",
          "ハードウェア時計の値を読む。",
          "現在のシステム日時だけでは同期状態を判断できない。"
        ],
        "reference": "https://chrony-project.org/doc/4.6/chronyc.html"
      },
      {
        "number": 11,
        "category": "重要なシステムサービス",
        "prompt": "systemd-journaldでStorage=autoを使用中。再起動後もログを残す運用で、永続保存のために存在を確認すべきディレクトリはどれか。",
        "choices": [
          "/run/log/journal",
          "/etc/systemd",
          "/var/spool/mail",
          "/var/log/journal"
        ],
        "correct": 3,
        "reasons": [
          "揮発性のジャーナルを置く。",
          "設定ファイルの配置先である。",
          "ローカルメールの格納に使う。",
          "autoではこのディレクトリがあれば永続保存を選ぶ。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journald.conf.html"
      },
      {
        "number": 12,
        "category": "重要なシステムサービス",
        "prompt": "メール配送が遅れている。Sendmail互換の管理コマンドで、配送待ちのメッセージを一覧にするものはどれか。",
        "choices": [
          "mailq",
          "newaliases",
          "lpq",
          "logger"
        ],
        "correct": 0,
        "reasons": [
          "配送キューに残るメッセージを表示する。",
          "別名のデータベースを更新する。",
          "印刷待ちのジョブを確認する。",
          "システムログへメッセージを送る。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 13,
        "category": "重要なシステムサービス",
        "prompt": "CUPSを使う事務所で、新しい印刷ジョブを送らずに現在のシステム既定のプリンターを確認したい。",
        "choices": [
          "lpstat -d",
          "lpstat -o",
          "lpstat -p",
          "lpstat -v"
        ],
        "correct": 0,
        "reasons": [
          "既定の宛先を表示する。",
          "未完了の印刷ジョブを表示する。",
          "プリンターの状態を表示する。",
          "プリンターが使用する機器の情報を表示する。"
        ],
        "reference": "https://www.cups.org/doc/man-lpstat.html"
      },
      {
        "number": 14,
        "category": "ネットワークの基礎",
        "prompt": "在庫データの転送で、アプリからは順序を保った信頼性のあるバイトストリームとして扱いたい。どのプロトコルが該当するか。",
        "choices": [
          "UDP",
          "ICMP",
          "ARP",
          "TCP"
        ],
        "correct": 3,
        "reasons": [
          "データグラムを扱い、順序と再送を保証しない。",
          "ネットワークの状態やエラーの通知に使う。",
          "同じリンク上でIPv4アドレスに対応する機器のアドレスを調べる。",
          "順序の制御と再送を備えたストリームを提供する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 15,
        "category": "ネットワークの基礎",
        "prompt": "IPv4のネットワーク設計書にある /26 を、ドット区切りのサブネットマスクに直すとどれか。",
        "choices": [
          "255.255.255.0",
          "255.255.255.192",
          "255.255.255.128",
          "255.255.255.224"
        ],
        "correct": 1,
        "reasons": [
          "先頭24ビットだけが1になる。",
          "先頭24ビットに加え末尾の上位2ビットが1で、128と64の和になる。",
          "先頭25ビットが1になる。",
          "先頭27ビットが1になる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 16,
        "category": "ネットワークの基礎",
        "prompt": "社内端末の設定確認で、既定ゲートウェイを含むIPv4の経路表を読みたい。どの表示を選ぶか。",
        "choices": [
          "ip -4 addr show",
          "ip neigh show",
          "ip -4 route show",
          "ip link show"
        ],
        "correct": 2,
        "reasons": [
          "割り当て済みIPv4アドレスを表示する。",
          "近隣機器のアドレス対応を示す。",
          "IPv4の経路と既定経路があればその中継先を示す。",
          "インターフェースのリンク情報を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 17,
        "category": "ネットワークの基礎",
        "prompt": "Linuxの名前解決で、ローカルファイルとDNSのどちらを先に参照するかを決めるhosts行はどこにあるか。",
        "choices": [
          "/etc/hosts",
          "/etc/resolv.conf",
          "/etc/hostname",
          "/etc/nsswitch.conf"
        ],
        "correct": 3,
        "reasons": [
          "名前とアドレスの対応を書く。",
          "問い合わせ先のDNSサーバーなどを指定する。",
          "端末自身のホスト名を置く。",
          "データベースごとに参照する情報源と順序を指定する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html"
      },
      {
        "number": 18,
        "category": "セキュリティ",
        "prompt": "保守担当者に承認済みの一部の管理操作だけを認め、本人ごとの記録を残す。最小権限に沿うsudoの運用はどれか。",
        "choices": [
          "個人IDごとに必要な操作と実行先ユーザーを限定する",
          "共通の管理IDだけで記録する",
          "担当者に全管理操作を一律に認める",
          "個人IDには閲覧だけを認め管理作業も禁止する"
        ],
        "correct": 0,
        "reasons": [
          "担当範囲と記録の主体を対応付けられる。",
          "個人ごとの追跡が難しい。",
          "業務で必要な権限を超える。",
          "承認済みの作業まで実行できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 19,
        "category": "セキュリティ",
        "prompt": "運用台帳の更新で、ローカル利用者のパスワード有効期限と最終変更日を変更せず確認したい。",
        "choices": [
          "last",
          "who",
          "chage -l",
          "id"
        ],
        "correct": 2,
        "reasons": [
          "ログイン履歴を表示する。",
          "現在ログイン中の利用者を表示する。",
          "対象者の有効期限などの情報を表示する。",
          "UIDや所属グループを表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 20,
        "category": "セキュリティ",
        "prompt": "社内の配布文書に作成者が電子署名を付けた。受け手が署名を検証するために、本人との対応を確認して用意する鍵はどれか。",
        "choices": [
          "作成者の秘密鍵",
          "作成者の公開鍵",
          "受け手の公開鍵",
          "受け手の秘密鍵"
        ],
        "correct": 1,
        "reasons": [
          "署名する側が保管し他者に渡さない。",
          "作成者の秘密鍵で付けた署名の検証に使える。",
          "受け手宛てに暗号化するときに使う鍵である。",
          "受け手宛てに暗号化した内容の復号などに使う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 21,
        "category": "シェルとシェルスクリプト",
        "prompt": "新しい利用者のホームを作成する際に、共通の初期設定ファイルをひな型としてコピーしたい。標準的なひな型ディレクトリはどれか。",
        "choices": [
          "/etc/profile.d",
          "/etc/skel",
          "/usr/share/doc",
          "/etc/default"
        ],
        "correct": 1,
        "reasons": [
          "システム共通の初期化スクリプトを置く場所として使われる。",
          "新規ホームへ配るファイルやディレクトリを用意できる。",
          "パッケージの文書を置く。",
          "各種プログラムの既定設定を置くために使われる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 22,
        "category": "管理業務",
        "prompt": "部署名の変更で、既存のローカルグループのGIDを維持したまま名前だけを変更したい。どのコマンドが適切か。",
        "choices": [
          "groupadd",
          "groups",
          "groupdel",
          "groupmod"
        ],
        "correct": 3,
        "reasons": [
          "別のグループを新設する操作になる。",
          "利用者が所属するグループを表示する。",
          "既存のグループを削除する操作になる。",
          "名前の変更を指定すれば同じGIDのグループを引き続き使える。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 23,
        "category": "重要なシステムサービス",
        "prompt": "日報システムのログを週ごとに切り替え、古い世代を圧縮して一定数だけ残したい。どのツールに設定するか。",
        "choices": [
          "logrotate",
          "logger",
          "journalctl",
          "mailq"
        ],
        "correct": 0,
        "reasons": [
          "切り替え周期、保持世代数、圧縮を管理できる。",
          "ログへメッセージを送るためのもの。",
          "ジャーナルを参照するが任意のテキストログの世代管理は行わない。",
          "配送待ちメールを表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 24,
        "category": "ネットワークの基礎",
        "prompt": "自社のWebサイトをIPv6にも対応させた。DNSでホスト名に登録したIPv6アドレスを確認する際、digで指定するレコード種別はどれか。",
        "choices": [
          "MX",
          "A",
          "AAAA",
          "NS"
        ],
        "correct": 2,
        "reasons": [
          "メールの配送先を示す。",
          "IPv4アドレスを表す。",
          "ホスト名に対応するIPv6アドレスを格納する。",
          "ゾーンを担当するネームサーバーを示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 25,
        "category": "シェルとシェルスクリプト",
        "prompt": "Bashで自分の設定ファイルに追加した関数を、今開いているシェルで使いたい。ファイルを現在のシェルで読み込む組み込みコマンドはどれか。",
        "choices": [
          "bash",
          "cat",
          "export",
          "source"
        ],
        "correct": 3,
        "reasons": [
          "別のBashでファイルを実行しても親に関数は残らない。",
          "内容を表示するだけで定義は読み込まない。",
          "既存の変数などを子プロセスに渡すための指定である。",
          "現在のシェルで内容を実行するので関数が残る。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 26,
        "category": "ユーザーインターフェースとデスクトップ",
        "prompt": "Linuxのデスクトップ環境を比較する。GNOMEやKDE Plasmaと同じく、パネルやウィンドウ管理などをまとめて提供するものはどれか。",
        "choices": [
          "VNC",
          "Xfce",
          "Wayland",
          "Xorg"
        ],
        "correct": 1,
        "reasons": [
          "離れた端末から画面を共有する仕組みである。",
          "複数の要素で構成されるデスクトップ環境である。",
          "画面表示に関する通信プロトコルである。",
          "Xサーバーの実装である。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 27,
        "category": "管理業務",
        "prompt": "利用者別のcrontabを運用している。今の利用者が登録した定期処理を編集せず一覧で確認するオプションはどれか。",
        "choices": [
          "-r",
          "-u",
          "-l",
          "-e"
        ],
        "correct": 2,
        "reasons": [
          "登録内容を削除するため閲覧には使わない。",
          "操作対象の利用者を指定するもので、一覧表示の指定ではない。",
          "登録済みの内容を標準出力に表示する。",
          "編集用のエディターを開く。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/crontab.1.html"
      },
      {
        "number": 28,
        "category": "管理業務",
        "prompt": "東京の社員が海外支店の会議時刻を確認する。システム全体の設定を変えず、起動する日時表示プログラムにだけ現地のタイムゾーンを渡したい。",
        "choices": [
          "TZ",
          "LC_TIME",
          "LANG",
          "PATH"
        ],
        "correct": 0,
        "reasons": [
          "そのプロセスが使うタイムゾーンを指定できる。",
          "日時の表示形式を選ぶが時差は指定しない。",
          "言語や地域の既定値を決める。",
          "実行ファイルを探す場所を列挙する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 29,
        "category": "管理業務",
        "prompt": "古い帳票の文字コードと変換先の文字コードは判明している。テキストを別の文字コードへ変換する専用ツールはどれか。",
        "choices": [
          "localedef",
          "file",
          "iconv",
          "locale"
        ],
        "correct": 2,
        "reasons": [
          "ロケール定義をコンパイルする。",
          "ファイルの形式などを識別するが変換は行わない。",
          "変換元と変換先の文字コードを指定して変換できる。",
          "現在のロケールなどを表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/iconv.1.html"
      },
      {
        "number": 30,
        "category": "重要なシステムサービス",
        "prompt": "社内メールで、窓口宛てのローカルメールを担当者に振り分ける別名表を更新した。従来のSendmail互換環境で別名データベースを再構築するものはどれか。",
        "choices": [
          "mailq",
          "lpstat",
          "logrotate",
          "newaliases"
        ],
        "correct": 3,
        "reasons": [
          "配送待ちのメールを表示する。",
          "印刷システムの状態を確認する。",
          "ログの世代交代を管理する。",
          "編集した別名表を配送時に参照する形式に反映する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 31,
        "category": "重要なシステムサービス",
        "prompt": "rsyslogの振り分け規則で、記録元の種類と重要度を区別したい。mail.info の mail が表すものはどれか。",
        "choices": [
          "ファシリティ",
          "重要度",
          "転送先ホスト",
          "保存世代数"
        ],
        "correct": 0,
        "reasons": [
          "メール処理など、メッセージの発生元の分類を示す。",
          "重要度を指定する側はinfoである。",
          "配送先は規則の出力側で指定する。",
          "保持するログの世代数を示す記法ではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 32,
        "category": "重要なシステムサービス",
        "prompt": "電源を切っている間も時刻を保持する機器の時計と、Linuxが稼働中に管理する時刻を比較したい。機器の時計を直接読み取るものはどれか。",
        "choices": [
          "timedatectl list-timezones",
          "hwclock --show",
          "date -u",
          "uptime"
        ],
        "correct": 1,
        "reasons": [
          "利用可能なタイムゾーンを列挙する。",
          "ハードウェアクロックの時刻を表示する。",
          "システム時刻をUTCで表示する。",
          "稼働時間や負荷などを示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 33,
        "category": "ネットワークの基礎",
        "prompt": "端末を新しい社内LANにつなぐと、IPv4アドレスや既定ゲートウェイが期限付きで自動設定された。この貸し出しを管理する仕組みはどれか。",
        "choices": [
          "ARP",
          "DHCP",
          "DNS",
          "NTP"
        ],
        "correct": 1,
        "reasons": [
          "同じリンク上でIPv4アドレスに対応する機器のアドレスを調べる。",
          "アドレスのリースや追加の設定情報を提供する。",
          "名前とアドレスなどの対応を提供する。",
          "時刻の同期に使う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 34,
        "category": "ネットワークの基礎",
        "prompt": "NetworkManagerで管理しているノートPCで、接続中のものに限らず保存済みの接続プロファイルを端末から一覧表示したい。",
        "choices": [
          "nmcli connection show",
          "nmcli device status",
          "ip link show",
          "ip route show"
        ],
        "correct": 0,
        "reasons": [
          "既定では非アクティブなものも含め接続プロファイルを表示する。",
          "ネットワーク機器ごとの状態を表示する。",
          "リンクの属性を確認する。",
          "現在の経路表を表示する。"
        ],
        "reference": "https://networkmanager.dev/docs/api/latest/nmcli.html"
      },
      {
        "number": 35,
        "category": "ネットワークの基礎",
        "prompt": "IPv6対応の自作アプリを同じ端末内で動作確認する。IPv4の127.0.0.1に相当するIPv6ループバックアドレスはどれか。",
        "choices": [
          "::",
          "ff02::1",
          "2001:db8::1",
          "::1"
        ],
        "correct": 3,
        "reasons": [
          "未指定アドレスを表す。",
          "同一リンク上の全ノードを示すマルチキャストである。",
          "文書用のアドレス範囲に含まれる。",
          "自分自身を指すIPv6のループバックアドレスである。"
        ],
        "reference": "https://www.rfc-editor.org/rfc/rfc4291.html"
      },
      {
        "number": 36,
        "category": "ネットワークの基礎",
        "prompt": "社内の機器台帳を整備する。IPアドレスから対応するホスト名を逆引きするとき、DNSで名前を指すレコードはどれか。",
        "choices": [
          "MX",
          "TXT",
          "PTR",
          "A"
        ],
        "correct": 2,
        "reasons": [
          "メール配送先を指定する。",
          "文字列情報を保持する。",
          "逆引き用の名前からホスト名を参照する。",
          "名前にIPv4アドレスを対応付ける。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 37,
        "category": "セキュリティ",
        "prompt": "共有端末で通常ユーザーが起動するシェルの資源管理を見直す。Bashのulimitで、プロセスが同時に開けるファイル記述子数の上限に対応する指定はどれか。",
        "choices": [
          "-n",
          "-t",
          "-s",
          "-f"
        ],
        "correct": 0,
        "reasons": [
          "開けるファイル記述子数に対応する。",
          "CPU時間の上限を扱う。",
          "スタックサイズを扱う。",
          "作成するファイルのサイズを扱う。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 38,
        "category": "セキュリティ",
        "prompt": "社内サーバーの定期点検で、不要になった常駐サービスが現在も動作し、次回起動時の自動起動も有効だと分かった。依存関係と廃止承認を確認済みの場合、両方に対応する方針はどれか。",
        "choices": [
          "自動起動だけを無効にする",
          "ログの保存期間だけを短くする",
          "稼働中のサービスを停止し自動起動も無効にする",
          "現在のサービスを停止するだけにする"
        ],
        "correct": 2,
        "reasons": [
          "現在のプロセスは停止しない。",
          "サービスの稼働状態は変わらない。",
          "今の稼働と次回起動時の設定をそれぞれ管理できる。",
          "次回の自動起動設定が残る。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 39,
        "category": "セキュリティ",
        "prompt": "SSHで初めて社内の新サーバーに接続する際、管理者から別の信頼できる経路で受け取った指紋と照合する対象はどれか。",
        "choices": [
          "接続先のポート番号",
          "サーバーのホスト公開鍵",
          "利用者の公開鍵",
          "利用者のログイン名"
        ],
        "correct": 1,
        "reasons": [
          "サービスの通信先を示す番号で身元を証明しない。",
          "接続先の身元を確認するために指紋を比較する。",
          "利用者の認証に使う鍵で接続先の鍵とは異なる。",
          "アカウントの識別子で鍵の指紋ではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 40,
        "category": "セキュリティ",
        "prompt": "担当者が自分の端末でパスフレーズ付きSSH鍵を使っている。秘密鍵のファイルを配布せず、同じ作業セッション内で署名処理を引き受ける常駐プログラムはどれか。",
        "choices": [
          "ssh-add",
          "ssh-keygen",
          "scp",
          "ssh-agent"
        ],
        "correct": 3,
        "reasons": [
          "エージェントへ鍵を登録するクライアントである。",
          "鍵の生成や指紋の確認に使う。",
          "ファイルの転送に使う。",
          "メモリ上で鍵を管理して署名要求を処理する。"
        ],
        "reference": "https://man.openbsd.org/ssh-agent.1"
      }
    ]
  }
};
