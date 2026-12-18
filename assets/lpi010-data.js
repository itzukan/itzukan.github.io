window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "Linuxとオープンソース",
        "prompt": "教材用PCでUbuntuを使っている。配布元の系統ごとに手順書を整理するとき、同じDebian系に分類できるものはどれか。",
        "choices": [
          "Alpine Linux",
          "Raspberry Pi OS",
          "Rocky Linux",
          "openSUSE Leap"
        ],
        "correct": 1,
        "reasons": [
          "独自の系統で、Debian系ではない。",
          "Debianを基にした配布版だ。",
          "Enterprise Linux系に属する。",
          "SUSE系の配布版だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 2,
        "category": "Linuxとオープンソース",
        "prompt": "図書室のPCを今後3年間、同じOSの版で保守したい。更新の提供が必要な期間を満たすか、最初に何を照合するか。",
        "choices": [
          "初版の公開日",
          "配布イメージの容量",
          "既定のデスクトップ名",
          "その版のサポート終了日"
        ],
        "correct": 3,
        "reasons": [
          "開始日だけでは保守の終了日は分からない。",
          "保存場所の見積もりに使う値だ。",
          "操作環境の種類を示す。",
          "運用予定の末日まで必要な保守が続くか判断できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 3,
        "category": "Linuxとオープンソース",
        "prompt": "学校で教材を配り、小テストを作成して受講者の成績を管理したい。学習管理を主目的とするソフトはどれか。",
        "choices": [
          "Moodle",
          "Inkscape",
          "Thunderbird",
          "VLC"
        ],
        "correct": 0,
        "reasons": [
          "コースや小テスト、成績をまとめて管理できる。",
          "ベクター画像を編集する。",
          "電子メールの管理に使う。",
          "音声や動画を再生する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 4,
        "category": "Linuxとオープンソース",
        "prompt": "図書の貸出履歴を表に保存し、SQLで集計したい。データベースサーバーに当たるものはどれか。",
        "choices": [
          "Samba",
          "Git",
          "PostgreSQL",
          "NGINX"
        ],
        "correct": 2,
        "reasons": [
          "ファイルやプリンターの共有に使う。",
          "ファイルの変更履歴を管理する。",
          "表を管理しSQLによる検索や集計を受け付ける。",
          "主にWeb配信や中継を担う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 5,
        "category": "コマンドライン基礎",
        "prompt": "Bashで CITY=Kyoto と設定した。echo '$CITY' で画面に出る文字はどれか。",
        "choices": [
          "Kyoto",
          "CITY",
          "'Kyoto'",
          "$CITY"
        ],
        "correct": 3,
        "reasons": [
          "二重引用符で囲んだ場合はこの値になる。",
          "ドル記号も文字として残る。",
          "引用符自体は取り除かれ、中の変数も展開されない。",
          "単一引用符の中では変数が展開されない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 6,
        "category": "コマンドライン基礎",
        "prompt": "Bashでディレクトリを付けずに外部コマンド名を入力した。実行ファイルを探すディレクトリの並びを指定する変数はどれか。",
        "choices": [
          "PWD",
          "LANG",
          "PATH",
          "HOME"
        ],
        "correct": 2,
        "reasons": [
          "現在の作業場所を表す。",
          "言語などの既定の地域設定に関係する。",
          "検索先をコロン区切りで並べる。",
          "利用者のホームを表す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 7,
        "category": "コマンドライン基礎",
        "prompt": "manの見出しで同じ名前の項目が複数ある。利用者向けのコマンドの説明を読みたいとき、通常選ぶ節番号はどれか。",
        "choices": [
          "5",
          "1",
          "2",
          "3"
        ],
        "correct": 1,
        "reasons": [
          "ファイル形式や規約を扱う。",
          "実行プログラムやシェルコマンドの節だ。",
          "システムコールを扱う。",
          "ライブラリー関数を扱う。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/man.1.html"
      },
      {
        "number": 8,
        "category": "コマンドライン基礎",
        "prompt": "Bashで通常のファイル名展開を使う。day?.txt に一致する名前はどれか。",
        "choices": [
          "day7.txt",
          "day.txt",
          "day12.txt",
          "day7.csv"
        ],
        "correct": 0,
        "reasons": [
          "疑問符はちょうど1文字に一致する。",
          "dayの後ろに1文字足りない。",
          "数字が2文字ある。",
          "拡張子が異なる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 9,
        "category": "データ処理",
        "prompt": "受け取った report.tar の中の名前だけを一覧にしたい。展開せずに確認するGNU tarの操作はどれか。",
        "choices": [
          "--compare",
          "--list",
          "--extract",
          "--create"
        ],
        "correct": 1,
        "reasons": [
          "保存内容とファイルシステム上の実体を比較する。",
          "アーカイブの項目を一覧にする。",
          "中のファイルを取り出す。",
          "新しいアーカイブを作る。"
        ],
        "reference": "https://www.gnu.org/software/tar/manual/html_node/list.html"
      },
      {
        "number": 10,
        "category": "データ処理",
        "prompt": "grep -E で品番 A[12]B に一致する行を選ぶ。各行に次の文字列が一つだけある場合、どれが選ばれるか。",
        "choices": [
          "A2B",
          "A12B",
          "A3B",
          "AB"
        ],
        "correct": 0,
        "reasons": [
          "角括弧の位置に1か2のどちらかが入る。",
          "括弧の部分は2文字を消費しない。",
          "3は指定した集合にない。",
          "中央に1文字必要だ。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 11,
        "category": "データ処理",
        "prompt": "Bashスクリプトを bash report.sh east may と起動した。スクリプト内で $2 が表すものはどれか。",
        "choices": [
          "east",
          "report.sh",
          "bash",
          "may"
        ],
        "correct": 3,
        "reasons": [
          "最初の引数である。",
          "この起動方法では $0 に入る。",
          "シェルの名前で、2番目の引数ではない。",
          "スクリプト名に続く2番目の引数だ。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 12,
        "category": "データ処理",
        "prompt": "Bashのfor文で red blue green を順に処理し、各回に1行ずつ色を表示する。途中で終了しない場合、何行表示されるか。",
        "choices": [
          "2行",
          "4行",
          "3行",
          "1行"
        ],
        "correct": 2,
        "reasons": [
          "最初のredも処理対象になる。",
          "最後の語の後に追加の反復はない。",
          "三つの単語ごとに1回ずつ実行される。",
          "空白で区切った三つの語を一つにはまとめない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 13,
        "category": "データ処理",
        "prompt": "Bashで直前の集計プログラムが正常終了を表す終了ステータスを返した。直後の $? の値は通常どれか。",
        "choices": [
          "2",
          "処理した行数",
          "0",
          "1"
        ],
        "correct": 2,
        "reasons": [
          "0以外なので通常の成功値ではない。",
          "終了ステータスと集計結果は別の情報だ。",
          "シェルでは成功を0で表す。",
          "一般に成功以外の結果を表す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 14,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修用PCに二つのOSを入れ、電源を入れるたびに一方を選んで直接起動する。この構成はどれか。",
        "choices": [
          "クラウドインスタンス",
          "デュアルブート",
          "仮想マシン",
          "コンテナ"
        ],
        "correct": 1,
        "reasons": [
          "クラウド側で用意される実行環境だ。",
          "起動時に使うOSを選択する。",
          "仮想的なハードウェア上でOSを動かす。",
          "通常はホストのカーネルを共有する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 15,
        "category": "Linuxシステム管理基礎",
        "prompt": "Linuxで接続した機器に対応するデバイスファイルを確認したい。通常どのディレクトリを探すか。",
        "choices": [
          "/dev",
          "/etc",
          "/home",
          "/var/log"
        ],
        "correct": 0,
        "reasons": [
          "デバイスを表す特殊ファイルが置かれる。",
          "システム設定の主な保存先だ。",
          "利用者のホームが置かれる。",
          "ログの主な保存先だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 16,
        "category": "Linuxシステム管理基礎",
        "prompt": "動画変換中に各プロセスのCPU使用率がどう変わるか、端末で自動更新しながら比較したい。",
        "choices": [
          "ps",
          "free",
          "uname",
          "top"
        ],
        "correct": 3,
        "reasons": [
          "通常はその時点の一覧を一度表示する。",
          "システム全体のメモリー状況を示す。",
          "カーネルなどの情報を示す。",
          "プロセスごとの使用率を繰り返し更新する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/top.1.html"
      },
      {
        "number": 17,
        "category": "Linuxシステム管理基礎",
        "prompt": "会議室の端末がネットワーク参加時にIPv4アドレスを一定期間借り受け、更新する。この仕組みはどれか。",
        "choices": [
          "DHCP",
          "DNS",
          "NTP",
          "HTTP"
        ],
        "correct": 0,
        "reasons": [
          "アドレスなどの設定を期限付きで配布できる。",
          "名前とアドレスなどの対応を扱う。",
          "時刻を合わせる。",
          "Webの要求や応答を扱う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 18,
        "category": "セキュリティと権限",
        "prompt": "組織の許可を得てSSHの公開鍵認証を使う。担当者に登録を依頼する際、渡すものはどれか。",
        "choices": [
          "秘密鍵のパスフレーズ",
          "接続先のホスト公開鍵",
          "自分の公開鍵",
          "自分の秘密鍵"
        ],
        "correct": 2,
        "reasons": [
          "手元の鍵を保護するための情報だ。",
          "接続先の確認に使う鍵で、利用者を識別しない。",
          "接続先が本人の署名を検証するために登録する。",
          "本人の手元で保護するものだ。"
        ],
        "reference": "https://www.openssh.com/manual.html"
      },
      {
        "number": 19,
        "category": "セキュリティと権限",
        "prompt": "自分の現在のプロセスに適用されているユーザーIDと所属グループのIDをまとめて表示したい。引数なしで使うコマンドはどれか。",
        "choices": [
          "whoami",
          "groups",
          "who",
          "id"
        ],
        "correct": 3,
        "reasons": [
          "実効ユーザー名だけを表示する。",
          "グループ名が中心でユーザーIDは示さない。",
          "ログイン中の利用者を表示する。",
          "利用者とグループの識別情報を表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 20,
        "category": "セキュリティと権限",
        "prompt": "新しい利用者のホームを作成するとき、標準のひな形としてコピーする初期ファイルをまとめる一般的な場所はどこか。",
        "choices": [
          "/tmp",
          "/etc/skel",
          "/etc/group",
          "/etc/passwd"
        ],
        "correct": 1,
        "reasons": [
          "一時ファイルを置く場所だ。",
          "ホーム作成時のひな形を格納する。",
          "ローカルのグループ情報を記録するファイルだ。",
          "アカウントの基本情報を記録するファイルだ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 21,
        "category": "コマンドライン基礎",
        "prompt": "出張先でネットが使えない。導入済みパッケージのREADMEや設定例を探す一般的な場所はどこか。",
        "choices": [
          "/usr/share/doc/",
          "/dev/",
          "/var/log/",
          "/boot/"
        ],
        "correct": 0,
        "reasons": [
          "パッケージごとの文書や例が置かれることがある。",
          "機器を表すファイルを置く。",
          "運用中のログを保存する。",
          "起動に使うファイルを置く。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 22,
        "category": "データ処理",
        "prompt": "Bashで売上ファイルが通常ファイルとして存在する場合だけ集計したい。test のどの条件を使うか。",
        "choices": [
          "-d",
          "-f",
          "-s",
          "-e"
        ],
        "correct": 1,
        "reasons": [
          "ディレクトリかどうかを調べる。",
          "通常ファイルであれば空でも真になる。",
          "サイズが正かを調べるので空のファイルを除いてしまう。",
          "存在だけを調べるのでディレクトリも含む。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 23,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修資料で、IPv4の経路と分けてIPv6の経路表だけを表示したい。どの指定が適切か。",
        "choices": [
          "ip -4 route show",
          "ip -6 addr show",
          "ip -6 route show",
          "ip link show"
        ],
        "correct": 2,
        "reasons": [
          "IPv4の経路を表示する。",
          "IPv6アドレスの割り当てを見る。",
          "対象をIPv6に限定し経路表を表示する。",
          "インターフェースのリンク情報を表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 24,
        "category": "Linuxとオープンソース",
        "prompt": "自作の教材写真に、作者名の表示などを条件として再利用できることを示したい。作品向けのライセンスはどれか。",
        "choices": [
          "GPL",
          "BSDライセンス",
          "パブリックドメイン",
          "CC BY"
        ],
        "correct": 3,
        "reasons": [
          "主にプログラムの利用や再配布に関するライセンスだ。",
          "主にソフトウェア向けの許諾条件だ。",
          "著作権の保護を受けない状態を指し、表示を条件とするライセンス名ではない。",
          "条件に従いクレジットを示すことで作品の共有や翻案ができる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 25,
        "category": "Linuxとオープンソース",
        "prompt": "学校のロゴを拡大しても輪郭が滑らかになるよう、図形をベクター形式で編集したい。適したアプリはどれか。",
        "choices": [
          "Jitsi",
          "Inkscape",
          "GIMP",
          "Firefox"
        ],
        "correct": 1,
        "reasons": [
          "オンライン会議に使う。",
          "線や図形をベクターとして編集できる。",
          "主に画素で構成される画像を編集する。",
          "Webページの閲覧が中心だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 26,
        "category": "Linuxとオープンソース",
        "prompt": "印刷アプリがOSを通じてメモリーの割り当てを受ける。LinuxでメモリーやCPU時間を管理する中核はどれか。",
        "choices": [
          "シェル",
          "テキストエディター",
          "パッケージ管理ツール",
          "カーネル"
        ],
        "correct": 3,
        "reasons": [
          "入力したコマンドを解釈する。",
          "文書や設定ファイルを編集する。",
          "ソフトウェアの導入や更新を扱う。",
          "ハードウェア資源を管理しプログラムに提供する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 27,
        "category": "コマンドライン基礎",
        "prompt": "Bashで同じ名前の機能が組み込みコマンドか外部ファイルかを、実行する前に調べたい。何を使うか。",
        "choices": [
          "type",
          "echo",
          "pwd",
          "history"
        ],
        "correct": 0,
        "reasons": [
          "シェルが名前をどう解釈するか表示する。",
          "引数の文字列を出力する。",
          "作業ディレクトリを示す。",
          "過去の入力履歴を示す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 28,
        "category": "コマンドライン基礎",
        "prompt": "別の作業場所からでも、Bashで自分のホーム直下のnotesを指したい。引用符なしで使う表記はどれか。",
        "choices": [
          "/notes",
          "../notes",
          "~/notes",
          "./notes"
        ],
        "correct": 2,
        "reasons": [
          "ルート直下を指す。",
          "現在の親ディレクトリが基準になる。",
          "先頭のチルダが自分のホームに展開される。",
          "現在の作業場所が基準になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 29,
        "category": "コマンドライン基礎",
        "prompt": "資料フォルダーの中身を列挙せず、フォルダー自身の所有者と権限を長い形式で見たい。GNU lsの指定はどれか。",
        "choices": [
          "ls -d 資料",
          "ls -R 資料",
          "ls -ld 資料",
          "ls -l 資料"
        ],
        "correct": 2,
        "reasons": [
          "名前だけで所有者や権限は示さない。",
          "下の階層まで再帰的に列挙する。",
          "長い形式でディレクトリ自体を表示する。",
          "中の項目を長い形式で表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 30,
        "category": "コマンドライン基礎",
        "prompt": "Bashで商品コードの末尾が数字1文字のものを選びたい。Cロケールで、品名がitemに続いて数字1文字だけのファイルに一致するパターンはどれか。",
        "choices": [
          "item[0-9]",
          "item?",
          "item*",
          "item[09]"
        ],
        "correct": 0,
        "reasons": [
          "指定範囲内の数字1文字を表す。",
          "数字以外の1文字にも一致する。",
          "末尾が空でも複数文字でも一致する。",
          "0と9だけが対象になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 31,
        "category": "データ処理",
        "prompt": "写真と説明文をディレクトリ構造ごと一つのファイルにまとめた。圧縮を指定せず通常のtar形式で保存した場合、何が行われたか。",
        "choices": [
          "必ずgzip圧縮",
          "画像の解像度変更",
          "文字コード変換",
          "アーカイブ化"
        ],
        "correct": 3,
        "reasons": [
          "tar形式だけではgzipの利用は決まらない。",
          "ファイルをまとめても画像の画素数は変わらない。",
          "テキストの符号化を変える処理ではない。",
          "複数の項目を一つにまとめる処理だ。"
        ],
        "reference": "https://www.gnu.org/software/tar/manual/html_node/list.html"
      },
      {
        "number": 32,
        "category": "データ処理",
        "prompt": "商品一覧から、colorとcolourの両方に一致するようgrep -Eでuだけを省略可能にしたい。どれか。",
        "choices": [
          "color?",
          "colou?r",
          "colou+r",
          "colo.r"
        ],
        "correct": 1,
        "reasons": [
          "省略できるのは末尾のrになる。",
          "直前のuが0回または1回現れる。",
          "uが少なくとも1回必要だ。",
          "任意の1文字が必要でcolorには一致しない。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 33,
        "category": "データ処理",
        "prompt": "集計スクリプトの先頭行にある #!/bin/bash は、Linuxでこのファイルを直接実行するとき何を指定するか。",
        "choices": [
          "解釈に使うプログラム",
          "集計結果の保存先",
          "作業ディレクトリ",
          "実行予定時刻"
        ],
        "correct": 0,
        "reasons": [
          "この場合はBashに処理を渡す。",
          "出力先を設定する記法ではない。",
          "現在位置の変更は行わない。",
          "時刻や繰り返しの設定は含まれない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 34,
        "category": "Linuxシステム管理基礎",
        "prompt": "新しい機器を接続した際、カーネルのリングバッファに記録された認識メッセージを閲覧権限のある担当者が確認したい。",
        "choices": [
          "free",
          "ip route show",
          "dmesg",
          "ps"
        ],
        "correct": 2,
        "reasons": [
          "メモリーの使用状況を示す。",
          "経路表を表示する。",
          "カーネルのリングバッファを表示する。",
          "プロセスの一覧を表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 35,
        "category": "Linuxシステム管理基礎",
        "prompt": "文書編集中に電源を切ると、未保存の内容が失われる。実行中のアプリが主な作業領域として使う揮発性の部品はどれか。",
        "choices": [
          "ネットワークカード",
          "RAM",
          "SSD",
          "光学ディスク"
        ],
        "correct": 1,
        "reasons": [
          "通信を担う部品だ。",
          "通常は電源が切れると内容が失われる主記憶だ。",
          "保存したデータを電源なしで保持する。",
          "記録した情報を保持する媒体だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 36,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修PCでホスト名とIPアドレスの静的な対応を直接記録しているローカルファイルはどれか。",
        "choices": [
          "/etc/resolv.conf",
          "/etc/group",
          "/etc/fstab",
          "/etc/hosts"
        ],
        "correct": 3,
        "reasons": [
          "問い合わせ先のDNSサーバーなどを指定する。",
          "ローカルグループの情報を記録する。",
          "ファイルシステムのマウント情報を記録する。",
          "アドレスとホスト名を行ごとに対応付ける。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 37,
        "category": "セキュリティと権限",
        "prompt": "共用端末で、現在ログインしている利用者と各セッションで実行中の作業を一覧にしたい。どれか。",
        "choices": [
          "last",
          "id",
          "passwd",
          "w"
        ],
        "correct": 3,
        "reasons": [
          "ログインやログアウトの履歴が中心だ。",
          "指定した利用者などの識別情報を示す。",
          "パスワードの管理に使う。",
          "ログイン中の利用者と作業の情報を表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 38,
        "category": "セキュリティと権限",
        "prompt": "担当者の交代で、管理者が文書ファイルの所有ユーザーだけを変更する。目的に合うコマンドはどれか。",
        "choices": [
          "chown",
          "chgrp",
          "chmod",
          "groups"
        ],
        "correct": 0,
        "reasons": [
          "新しい所有者名だけを指定して所有ユーザーを変えられる。",
          "所有グループを変更する。",
          "アクセス許可のモードを変更する。",
          "利用者の所属グループを表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 39,
        "category": "セキュリティと権限",
        "prompt": "複数の利用者が書き込める一時ディレクトリで、一般利用者同士が他人のファイルを誤って削除したり改名したりするのを制限する仕組みはどれか。",
        "choices": [
          "隠しファイルの命名",
          "スティッキービット",
          "読み取り権限",
          "グループ名"
        ],
        "correct": 1,
        "reasons": [
          "通常の一覧での見え方が変わるだけだ。",
          "削除や改名をファイル所有者やディレクトリ所有者などに制限する。",
          "ディレクトリでは名前の一覧取得に関係する。",
          "名前だけでは所有者別に削除を制限できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 40,
        "category": "セキュリティと権限",
        "prompt": "許可されたサーバーへ日報を1件送る。SSHを利用し、転送元と転送先を指定してコピーする専用コマンドはどれか。",
        "choices": [
          "cp",
          "mv",
          "scp",
          "ssh-keygen"
        ],
        "correct": 2,
        "reasons": [
          "通常のローカルパス間のコピーで、単体ではSSH接続しない。",
          "ファイルの移動や名前変更に使う。",
          "ローカルとリモートの間でファイルをコピーできる。",
          "認証用の鍵の作成や管理を担う。"
        ],
        "reference": "https://www.openssh.com/manual.html"
      },
      {
        "number": 41,
        "category": "Linuxとオープンソース",
        "prompt": "研究所で多数の計算機を連携させ、一つの大規模な気象シミュレーションを分担させる。最も近い構成はどれか。",
        "choices": [
          "単体のノートPC",
          "デュアルブート",
          "HPCクラスター",
          "組み込みシステム"
        ],
        "correct": 2,
        "reasons": [
          "複数台で処理を分担する構成を表さない。",
          "起動するOSを選ぶ仕組みだ。",
          "複数の計算資源を協調させて大規模計算を行う。",
          "機器に組み込んで特定の機能を担う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 42,
        "category": "Linuxとオープンソース",
        "prompt": "社内の資料配信機が、毎晩別の機器に時刻を問い合わせる。この時刻のやり取りで資料配信機が担う役割はどれか。",
        "choices": [
          "DNSサーバー",
          "時刻同期のクライアント",
          "時刻同期のサーバー",
          "ルーター"
        ],
        "correct": 1,
        "reasons": [
          "名前解決の問い合わせに応答する役割だ。",
          "時刻を要求する側であり、資料配信時とは役割が変わる。",
          "時刻を返す相手側の役割だ。",
          "ネットワーク間の転送が役割だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 43,
        "category": "Linuxとオープンソース",
        "prompt": "学校のPC30台で、導入するパッケージと設定の望ましい状態を共通に記述し、繰り返し適用したい。適する道具はどれか。",
        "choices": [
          "構成管理ツール",
          "テキストエディター",
          "画像編集ソフト",
          "表計算ソフト"
        ],
        "correct": 0,
        "reasons": [
          "複数台の設定を定義に沿ってそろえられる。",
          "定義の編集には使えるが各端末への適用は担わない。",
          "写真や図を加工する。",
          "台帳を作れても設定の適用機能を目的としていない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 44,
        "category": "Linuxとオープンソース",
        "prompt": "Linuxで複数のWindows端末に共有フォルダーを提供したい。SMBによるファイル共有を担うソフトはどれか。",
        "choices": [
          "MariaDB",
          "Apache HTTP Server",
          "GIMP",
          "Samba"
        ],
        "correct": 3,
        "reasons": [
          "表形式のデータを管理する。",
          "HTTPでWebコンテンツを配信する。",
          "画像の編集に使う。",
          "Windows端末からも使えるSMB共有を提供する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 45,
        "category": "コマンドライン基礎",
        "prompt": "Bashの変数 REPORT に値を設定した。今後このシェルから起動する外部プログラムが同じ値を環境変数として受け取れるようにするにはどれか。",
        "choices": [
          "echo REPORT",
          "history",
          "type REPORT",
          "export REPORT"
        ],
        "correct": 3,
        "reasons": [
          "変数名の文字列を表示する。",
          "過去のコマンドを表示する。",
          "コマンド名としての解釈を調べる。",
          "変数を子プロセスの環境に含める。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 46,
        "category": "コマンドライン基礎",
        "prompt": "Bashで昨日この端末に入力した長い集計コマンドを見返したい。履歴に残っている場合、一覧を表示するにはどれか。",
        "choices": [
          "echo",
          "pwd",
          "history",
          "man"
        ],
        "correct": 2,
        "reasons": [
          "渡した引数を出力する。",
          "現在の作業場所を表示する。",
          "シェルが保持する入力履歴を表示する。",
          "コマンドなどの説明書を読む。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 47,
        "category": "コマンドライン基礎",
        "prompt": "作業開始の目印として空のファイルを用意する。書き込み可能な場所で、まだ存在しない名前を指定する場合に適したコマンドはどれか。",
        "choices": [
          "ls",
          "touch",
          "mkdir",
          "cat"
        ],
        "correct": 1,
        "reasons": [
          "名前や属性を一覧表示する。",
          "既定では対象がなければ空のファイルを作る。",
          "ディレクトリを作成する。",
          "引数のファイルを読み出す。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 48,
        "category": "コマンドライン基礎",
        "prompt": "Bashで YEAR=2026 とした。変数の直後に文字列 Q1 を付けて2026Q1と表示したい。変数名の境界が明確な書き方はどれか。",
        "choices": [
          "echo ${YEAR}Q1",
          "echo $YEARQ1",
          "echo YEARQ1",
          "echo $YEAR Q1"
        ],
        "correct": 0,
        "reasons": [
          "波括弧で変数名を区切り、Q1をそのまま続ける。",
          "YEARQ1という別の変数を参照する。",
          "ドル記号がないので文字列のままだ。",
          "二つの引数の間に空白が入る。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 49,
        "category": "データ処理",
        "prompt": "各行が「店舗,商品,数量」の順で、項目内にカンマがない。商品だけを各行から取り出すにはどれか。",
        "choices": [
          "cut -c 2",
          "cut -d , -f 2",
          "cut -d , -f 1",
          "cut -d , -f 3"
        ],
        "correct": 1,
        "reasons": [
          "各行の2文字目を対象にする指定だ。",
          "カンマを区切りにして2番目の項目を選ぶ。",
          "先頭の店舗が選ばれる。",
          "末尾の数量が選ばれる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 50,
        "category": "データ処理",
        "prompt": "引き継いだ記録のファイル名は daily.tar.xz だった。一般的な拡張子の付け方では、tarでまとめた後にどの圧縮形式を使ったと読めるか。",
        "choices": [
          "gzip",
          "bzip2",
          "ZIP",
          "xz"
        ],
        "correct": 3,
        "reasons": [
          "通常は.gzを付ける。",
          "通常は.bz2を付ける。",
          "通常は.zipを付ける。",
          "末尾の.xzがこの形式を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 51,
        "category": "データ処理",
        "prompt": "集計結果は画面に残し、エラーの出力だけを別ファイルへ送る。Bashで標準エラー出力を表す番号はどれか。",
        "choices": [
          "2",
          "0",
          "1",
          "3"
        ],
        "correct": 0,
        "reasons": [
          "診断メッセージなどを送る標準エラーの番号だ。",
          "標準入力を表す。",
          "標準出力を表す。",
          "標準エラー用に予約された番号ではない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 52,
        "category": "データ処理",
        "prompt": "grep -E で A.*Z を使った。文字列AZだけの行が一致したのはなぜか。",
        "choices": [
          "星は必ず1文字を消費するから",
          "最後のZが省略可能だから",
          "任意の文字の繰り返しが0回でもよいから",
          "ドットは常に空文字だから"
        ],
        "correct": 2,
        "reasons": [
          "0回の繰り返しも認められる。",
          "星は直前のドットに掛かり、Zは必要だ。",
          "ドットが任意の1文字、星が直前の要素の0回以上の繰り返しを表す。",
          "ドット単独なら1文字必要だ。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 53,
        "category": "データ処理",
        "prompt": "Bashで集計モードが文字列dailyと等しい場合にだけ日報を作りたい。testで文字列の一致を判定する演算子はどれか。",
        "choices": [
          "=",
          "-eq",
          "!=",
          "-d"
        ],
        "correct": 0,
        "reasons": [
          "二つの文字列が一致するか比較する。",
          "整数同士の等しさを判定する。",
          "文字列が異なるときに真になる。",
          "指定したパスがディレクトリかを調べる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 54,
        "category": "Linuxシステム管理基礎",
        "prompt": "端末の構成表に /dev/nvme0n1p2 とある。末尾のp2は何を表すか。",
        "choices": [
          "第2名前空間",
          "第2パーティション",
          "2台目のコントローラー",
          "容量が2TB"
        ],
        "correct": 1,
        "reasons": [
          "名前空間の番号はこの例ではn1だ。",
          "名前空間を示すn1の後のp2が区画番号だ。",
          "コントローラーの番号はnvmeの直後にある。",
          "名前に容量は含まれない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 55,
        "category": "Linuxシステム管理基礎",
        "prompt": "Linuxで稼働中のカーネルが認識するデバイスの属性や階層を、sysfsを通して参照する標準的な場所はどこか。",
        "choices": [
          "/var/log",
          "/home",
          "/sys",
          "/boot"
        ],
        "correct": 2,
        "reasons": [
          "主にログファイルを置く。",
          "利用者ごとのホームを置く。",
          "sysfsがデバイスなどの属性を公開する。",
          "起動に必要なファイルが置かれる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 56,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修用プログラムの入力に、読み取るたびに値が0のバイトを返す仮想デバイスを使いたい。どれか。",
        "choices": [
          "/dev/null",
          "/dev/urandom",
          "/dev/sda",
          "/dev/zero"
        ],
        "correct": 3,
        "reasons": [
          "読み取ると直ちに終端を返す。",
          "疑似乱数のバイト列を返す。",
          "一般にストレージ装置を表し、決まった値を返す用途ではない。",
          "要求した分のゼロバイト列を返す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 57,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修室のIPv6端末がルーター広告の情報を使い、DHCPv6サーバーからアドレスを借りずに自分のアドレスを構成する。仕組みはどれか。",
        "choices": [
          "手動固定設定",
          "DHCPv4",
          "SLAAC",
          "DNS"
        ],
        "correct": 2,
        "reasons": [
          "管理者がアドレスを直接指定する方式だ。",
          "IPv4向けの設定配布方式だ。",
          "ルーター広告のプレフィックスなどから端末自身がアドレスを構成する。",
          "名前とアドレスの対応などを扱う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 58,
        "category": "セキュリティと権限",
        "prompt": "担当者が先週のログインとログアウトの時刻を確認する。従来のwtmpに記録が残る環境で履歴を表示するコマンドはどれか。",
        "choices": [
          "last",
          "w",
          "id",
          "groups"
        ],
        "correct": 0,
        "reasons": [
          "保存されたセッション履歴を読み出す。",
          "現在ログインしている人と作業を示す。",
          "ユーザーやグループの識別情報を示す。",
          "所属グループを示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 59,
        "category": "セキュリティと権限",
        "prompt": "標準的なローカルアカウント管理で、利用者のホームディレクトリとログインシェルの両方が登録されるファイルはどれか。",
        "choices": [
          "/etc/group",
          "/etc/hosts",
          "/etc/fstab",
          "/etc/passwd"
        ],
        "correct": 3,
        "reasons": [
          "グループの定義を記録する。",
          "名前とIPアドレスの対応を記録する。",
          "ファイルシステムのマウント情報を記録する。",
          "利用者ごとの基本属性として両方の欄がある。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 60,
        "category": "セキュリティと権限",
        "prompt": "提出用ファイルのモードが通常の権限ビットで640だった。所有者でも所有グループのメンバーでもない一般利用者に、末尾の0が示す権限はどれか。",
        "choices": [
          "実行のみ",
          "読み書きも実行もできない",
          "読み取りのみ",
          "読み書き可能"
        ],
        "correct": 1,
        "reasons": [
          "実行だけなら末尾は1になる。",
          "その他の利用者にはどのビットも立っていない。",
          "中央の4が表す所有グループの権限だ。",
          "先頭の6が示す所有者の権限だ。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 61,
        "category": "Linuxとオープンソース",
        "prompt": "学校で使うLinux端末のアプリを、配布元が用意した一覧から選んで更新する。パッケージとその管理情報を提供する場所の名称はどれか。",
        "choices": [
          "ホームディレクトリ",
          "リポジトリ",
          "シェル",
          "カーネル"
        ],
        "correct": 1,
        "reasons": [
          "個人の設定や文書を置く場所だ。",
          "配布するパッケージや索引をまとめて提供する。",
          "入力したコマンドを解釈する。",
          "機器やメモリーなどの資源を管理する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 62,
        "category": "Linuxとオープンソース",
        "prompt": "研究室でパスワード方式のサービスを複数使う。サービスごとに長く異なる値を生成し、保管して使い分けるための専用ツールはどれか。",
        "choices": [
          "ターミナルエミュレーター",
          "ファイル圧縮ソフト",
          "パッケージ管理ツール",
          "パスワードマネージャー"
        ],
        "correct": 3,
        "reasons": [
          "文字端末の操作環境を提供する。",
          "ファイルの容量を減らすことが主な用途だ。",
          "ソフトウェアの導入や更新を管理する。",
          "個別のパスワードの生成と保管を支援する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 63,
        "category": "Linuxとオープンソース",
        "prompt": "出先の端末で、画面を文字だけで表示する環境から設定ファイルを編集したい。端末で使えるテキストエディターはどれか。",
        "choices": [
          "grep",
          "tar",
          "nano",
          "less"
        ],
        "correct": 2,
        "reasons": [
          "条件に一致する行を検索する。",
          "複数のファイルをまとめる。",
          "端末内で文書を開き編集して保存できる。",
          "文書をページ単位で閲覧する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 64,
        "category": "コマンドライン基礎",
        "prompt": "複数の学年別フォルダーが何階層にも分かれている。起点を一つ指定し、その下で名前が名簿.csvのファイルだけを探したい。どのコマンドに名前の条件を渡すか。",
        "choices": [
          "find",
          "pwd",
          "wc",
          "cut"
        ],
        "correct": 0,
        "reasons": [
          "ディレクトリをたどり名前などの条件で絞れる。",
          "現在の作業場所を表示する。",
          "行数や文字数などを数える。",
          "行の一部分を取り出す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 65,
        "category": "コマンドライン基礎",
        "prompt": "GNU lsでバックアップ先の階層を点検する。サブディレクトリの中身もさらに下まで再帰的に表示するオプションはどれか。",
        "choices": [
          "-t",
          "-l",
          "-R",
          "-r"
        ],
        "correct": 2,
        "reasons": [
          "更新時刻を基準に並べる。",
          "権限などを含む長い形式で表示する。",
          "各サブディレクトリに入って一覧を表示する。",
          "表示の並び順を逆にする。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 66,
        "category": "コマンドライン基礎",
        "prompt": "Bashで変数 NAME の値が空白を含む East Hall だった。外部コマンドに値全体を一つの引数として渡す書き方はどれか。",
        "choices": [
          "NAME",
          "\"$NAME\"",
          "'$NAME'",
          "East Hall"
        ],
        "correct": 1,
        "reasons": [
          "変数の値は展開されない。",
          "二重引用符の中で値を展開し、空白での分割を防ぐ。",
          "変数名とドル記号がそのまま渡る。",
          "引用符がないので二つの引数になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 67,
        "category": "コマンドライン基礎",
        "prompt": "書類整理で空になったディレクトリだけを削除したい。中にファイルが残っている場合は失敗する専用コマンドはどれか。",
        "choices": [
          "rmdir",
          "mkdir",
          "touch",
          "mv"
        ],
        "correct": 0,
        "reasons": [
          "空のディレクトリが対象なので中身が残ると削除できない。",
          "ディレクトリを作る。",
          "ファイルの時刻を更新する。",
          "名前や場所を変更する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 68,
        "category": "コマンドライン基礎",
        "prompt": "Bashで現在の場所にある実行可能な集計プログラム report を、PATHの検索順に依存せず相対パスで指定したい。",
        "choices": [
          "/report",
          "report",
          "../report",
          "./report"
        ],
        "correct": 3,
        "reasons": [
          "ルート直下を指定する絶対パスだ。",
          "名前だけではコマンドの検索規則に従う。",
          "親ディレクトリのプログラムを指す。",
          "先頭のドットが現在のディレクトリを示す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 69,
        "category": "データ処理",
        "prompt": "他部署から届いたZIP形式の教材を、Linuxの端末で元のファイルに展開したい。ZIP展開用のコマンドはどれか。",
        "choices": [
          "unzip",
          "gzip",
          "bzip2",
          "xz"
        ],
        "correct": 0,
        "reasons": [
          "ZIP内のファイルを取り出せる。",
          "主にgzip形式の圧縮を行う。",
          "主にbzip2形式の圧縮を行う。",
          "主にxz形式の圧縮を行う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 70,
        "category": "データ処理",
        "prompt": "英字の大文字と小文字を区別せずに、ログから notice を含む行を探したい。GNU grepのどの指定を加えるか。",
        "choices": [
          "-v",
          "-c",
          "-i",
          "-n"
        ],
        "correct": 2,
        "reasons": [
          "一致しない行を選ぶ。",
          "選ばれた行の数を表示する。",
          "大文字と小文字の違いを無視する。",
          "一致した行の番号を添える。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 71,
        "category": "データ処理",
        "prompt": "Bashで引数を渡さずに日報スクリプトを起動した。スクリプト名を除いた引数の個数を確認する特殊パラメーターはどれか。",
        "choices": [
          "$0",
          "$1",
          "$?",
          "$#"
        ],
        "correct": 3,
        "reasons": [
          "スクリプトの名前を示す。",
          "最初の引数の値を表す。",
          "直前の処理の終了ステータスを表す。",
          "位置パラメーターの個数で、今回は0だ。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 72,
        "category": "データ処理",
        "prompt": "Bashで集計結果を受け取るプログラムが標準入力を読む仕様になっている。保存済みの売上ファイルを標準入力に結び付ける記号はどれか。",
        "choices": [
          "2>",
          "<",
          ">",
          ">>"
        ],
        "correct": 1,
        "reasons": [
          "標準エラー出力の送り先を指定する。",
          "指定したファイルから入力を読む。",
          "標準出力の書き込み先を指定する。",
          "標準出力をファイル末尾に追加する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 73,
        "category": "Linuxシステム管理基礎",
        "prompt": "Linuxで機器のドライバーを必要なときにカーネルへ読み込める部品として提供する。何と呼ぶか。",
        "choices": [
          "ブートローダー",
          "カーネルモジュール",
          "シェル変数",
          "デバイスファイル"
        ],
        "correct": 1,
        "reasons": [
          "OSの起動時にカーネルを読み込む。",
          "動作中のカーネルに機能を追加できる単位だ。",
          "シェルで名前と値を対応付ける。",
          "機器にアクセスする窓口で、ドライバーのコードではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 74,
        "category": "Linuxシステム管理基礎",
        "prompt": "systemdのジャーナルから、日報用の report.service に関係するログだけを抽出したい。journalctlに渡す指定はどれか。",
        "choices": [
          "-u report.service",
          "-b",
          "-k",
          "-n 20"
        ],
        "correct": 0,
        "reasons": [
          "指定したユニットに関係する記録を選ぶ。",
          "起動単位で選び、他のサービスも含む。",
          "カーネルのメッセージに絞る。",
          "件数を制限するだけでサービスを区別しない。"
        ],
        "reference": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html"
      },
      {
        "number": 75,
        "category": "Linuxシステム管理基礎",
        "prompt": "Linux端末のDNS設定を読んでいる。従来のリゾルバー設定で nameserver 行に問い合わせ先を記すファイルはどれか。",
        "choices": [
          "/etc/hosts",
          "/etc/passwd",
          "/etc/group",
          "/etc/resolv.conf"
        ],
        "correct": 3,
        "reasons": [
          "ホスト名とアドレスの対応を直接記録する。",
          "利用者の基本情報を管理する。",
          "グループを定義する。",
          "DNSの問い合わせ先などを記述する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html"
      },
      {
        "number": 76,
        "category": "Linuxシステム管理基礎",
        "prompt": "1台のPCでホストOSを動かしたまま、独立したカーネルを持つ別のLinuxを研修用に起動したい。どの仕組みを選ぶか。",
        "choices": [
          "同じOSの別ユーザー",
          "端末の別タブ",
          "仮想マシン",
          "デュアルブート"
        ],
        "correct": 2,
        "reasons": [
          "利用者が違ってもカーネルは共通だ。",
          "操作画面を増やすだけでOSは増えない。",
          "仮想ハードウェア上でゲストOSを起動できる。",
          "通常は起動時にどちらか一方を選ぶ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 77,
        "category": "セキュリティと権限",
        "prompt": "プロジェクトの共用グループをローカルに新設する。利用者アカウントは作らずグループだけを登録するためのコマンドはどれか。",
        "choices": [
          "useradd",
          "groups",
          "chown",
          "groupadd"
        ],
        "correct": 3,
        "reasons": [
          "利用者アカウントの作成が目的だ。",
          "所属グループを表示する。",
          "ファイルの所有者などを変更する。",
          "グループを新たに定義する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 78,
        "category": "セキュリティと権限",
        "prompt": "共有資料の一覧でシンボリックリンクの参照先を確認したい。GNU lsでリンク自体を長い形式で表示したとき、名前の後ろの矢印に続くのは何か。",
        "choices": [
          "ファイルの使用容量",
          "最終閲覧日時",
          "リンクに記録された参照先のパス",
          "リンク作成者の氏名"
        ],
        "correct": 2,
        "reasons": [
          "サイズ欄と参照先は異なる。",
          "矢印の後ろは時刻の欄ではない。",
          "リンクが指す文字列を表示する。",
          "所有者情報は別の欄にある。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 79,
        "category": "セキュリティと権限",
        "prompt": "会社の規則で許可された一つの管理作業を自分のアカウントから行う。設定された許可規則に従って個別のコマンドを別の利用者として実行する仕組みはどれか。",
        "choices": [
          "w",
          "sudo",
          "id",
          "passwd"
        ],
        "correct": 1,
        "reasons": [
          "ログイン中の利用者の状況を示す。",
          "規則で許可された範囲の操作を委任できる。",
          "識別番号やグループ情報を表示する。",
          "パスワードを管理する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 80,
        "category": "セキュリティと権限",
        "prompt": "作業中の一時ファイルを再起動後にも使う予定がある。標準的なLinuxのディレクトリの用途として、再起動をまたぐ一時データ向けなのはどれか。",
        "choices": [
          "/var/tmp",
          "/tmp",
          "/boot",
          "/dev"
        ],
        "correct": 0,
        "reasons": [
          "再起動後も残す用途だが、期限による整理はあり得る。",
          "再起動をまたいで残ることを前提にできない。",
          "起動に必要なファイルを置く。",
          "機器を表す特殊ファイルを置く。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 81,
        "category": "Linuxとオープンソース",
        "prompt": "スマートフォンのAndroidと一般的なデスクトップLinuxを比較した。OSの基盤として両者に共通するものはどれか。",
        "choices": [
          "同じアプリ配布ストア",
          "同じデスクトップ画面",
          "同じパッケージ形式",
          "Linuxカーネル"
        ],
        "correct": 3,
        "reasons": [
          "アプリを入手する仕組みは環境によって異なる。",
          "操作画面はそれぞれの環境で設計される。",
          "アプリの配布形式まで共通とは限らない。",
          "AndroidもLinuxカーネルを基にしている。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 82,
        "category": "Linuxとオープンソース",
        "prompt": "学校で使うソフトの説明に「自由ソフトウェア」とある。ここでいう自由の意味に最も近いものはどれか。",
        "choices": [
          "利用・研究・変更・再配布の自由",
          "販売価格が必ずゼロ",
          "保守費用がずっと無料",
          "ライセンス条件が存在しない"
        ],
        "correct": 0,
        "reasons": [
          "利用者がソフトを扱う権利が中心だ。",
          "対価を取って配布することもできる。",
          "保守契約の料金は別の話だ。",
          "自由を守るために条件を設ける場合もある。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 83,
        "category": "Linuxとオープンソース",
        "prompt": "町の広報で画像の色補正や写真の一部の切り抜きを画素単位で行う。主にラスター画像を加工するソフトはどれか。",
        "choices": [
          "NGINX",
          "GIMP",
          "VLC",
          "Thunderbird"
        ],
        "correct": 1,
        "reasons": [
          "Web配信などを担う。",
          "写真などの画素を直接編集する機能を持つ。",
          "動画や音声の再生が中心だ。",
          "メールを管理する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 84,
        "category": "Linuxとオープンソース",
        "prompt": "部品の棚卸しで、専用の温度計に組み込まれ、測定と表示を担当するLinux搭載機器を分類する。最も適切な分類はどれか。",
        "choices": [
          "HPCクラスター",
          "クラウドインスタンス",
          "組み込みシステム",
          "汎用デスクトップPC"
        ],
        "correct": 2,
        "reasons": [
          "多数の計算資源を連携させる。",
          "クラウドで提供される計算環境だ。",
          "製品の一部として特定の役割を担う。",
          "多様な利用者向け作業を行う機器だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 85,
        "category": "コマンドライン基礎",
        "prompt": "Bashで変数 TEAM に sales を代入する。単独の代入文として正しいものはどれか。",
        "choices": [
          "echo TEAM=sales",
          "TEAM=sales",
          "TEAM = sales",
          "TEAM= sales"
        ],
        "correct": 1,
        "reasons": [
          "文字列を表示するだけだ。",
          "変数名と値を空白なしで等号につなぐ。",
          "TEAMがコマンド名として解釈される。",
          "salesをコマンドとして扱う形になる。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 86,
        "category": "コマンドライン基礎",
        "prompt": "Bashで cd を実行すると、その後のコマンドの作業場所も変わる。この動作にシェル組み込みのcdが適する理由はどれか。",
        "choices": [
          "ホームの設定を毎回書き換えるため",
          "別の端末の現在位置もそろえるため",
          "今使っているシェル自身の作業場所を変更できる",
          "ディレクトリの名前を変更するため"
        ],
        "correct": 2,
        "reasons": [
          "現在位置とホームは別だ。",
          "他の端末のシェルは独立している。",
          "同じシェルが次の入力も処理するため変更が続く。",
          "移動先の名称は変えない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 87,
        "category": "コマンドライン基礎",
        "prompt": "GNU lsで会議資料を更新日時の新しい順に並べたい。既定の名前順から変える指定はどれか。",
        "choices": [
          "-t",
          "-S",
          "-r",
          "-a"
        ],
        "correct": 0,
        "reasons": [
          "既定では最終更新時刻の新しいものから並ぶ。",
          "ファイルサイズ順になる。",
          "単独では既定の名前順を逆にする。",
          "隠しファイルを含める指定だ。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 88,
        "category": "コマンドライン基礎",
        "prompt": "画像を含むフォルダーをサブフォルダーごと複製する。GNU cpで再帰的にコピーする指定はどれか。",
        "choices": [
          "-i",
          "-v",
          "-p",
          "-R"
        ],
        "correct": 3,
        "reasons": [
          "上書き前の確認を指定する。",
          "処理したファイル名を表示する。",
          "時刻などの属性を保存する指定で、再帰の指示ではない。",
          "ディレクトリをたどって中の項目もコピーする。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 89,
        "category": "コマンドライン基礎",
        "prompt": "GNUのコマンドで、マニュアル全体を開かずにそのコマンド自身の短い使い方とオプションを表示したい。一般的な長い形式の指定はどれか。",
        "choices": [
          "--help",
          "--version",
          "--verbose",
          "--quiet"
        ],
        "correct": 0,
        "reasons": [
          "コマンドが用意した使用方法を表示する。",
          "版の情報を表示する。",
          "実際の処理の詳細を出すための指定だ。",
          "通常は出力を抑えるために使う。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 90,
        "category": "データ処理",
        "prompt": "受付順に並ぶ支店名一覧で、連続して同じ支店が登場したときだけ1行にまとめたい。離れて再登場した支店は残す。",
        "choices": [
          "sort",
          "wc -l",
          "uniq",
          "sort -u"
        ],
        "correct": 2,
        "reasons": [
          "並び順が変わり同じ行も残る。",
          "改行数だけを出力する。",
          "隣接する同一行だけをまとめる。",
          "並べ替えて離れた重複も除く。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 91,
        "category": "データ処理",
        "prompt": "商品一覧から、文字列SALEを含まない行を表示したい。GNU grepで選択を反転するオプションはどれか。",
        "choices": [
          "-i",
          "-n",
          "-c",
          "-v"
        ],
        "correct": 3,
        "reasons": [
          "大文字小文字の区別を変える。",
          "行番号を付ける。",
          "選択行の数を出力する。",
          "パターンに一致しない行を選ぶ。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 92,
        "category": "データ処理",
        "prompt": "UTF-8環境で改行なしの「春夏」を数えた。GNU wcでバイト数ではなく2という文字数を得る指定はどれか。",
        "choices": [
          "-w",
          "-m",
          "-c",
          "-l"
        ],
        "correct": 1,
        "reasons": [
          "空白で分かれていないので1語になる。",
          "ロケールに従って文字を数える。",
          "UTF-8ではこの2文字は合計6バイトだ。",
          "改行がないので0になる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 93,
        "category": "データ処理",
        "prompt": "注文行に品番を含むかを調べる。品番の点を正規表現の任意の1文字として扱わず、A.Bという文字列をそのままGNU grepで検索する指定はどれか。",
        "choices": [
          "-i",
          "-n",
          "-F",
          "-E"
        ],
        "correct": 2,
        "reasons": [
          "英字の大文字と小文字の区別をなくす。",
          "行番号を付けるだけで検索方法は変わらない。",
          "パターンを固定文字列として扱う。",
          "拡張正規表現なので点には特別な意味がある。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 94,
        "category": "Linuxシステム管理基礎",
        "prompt": "仮想マシンにLinuxを新規導入する。仮想光学ドライブに接続してインストーラーを起動するために配布元から入手するものはどれか。",
        "choices": [
          "更新履歴のテキスト",
          "チェックサム一覧",
          "パッケージの索引",
          "起動可能なインストール用ISOイメージ"
        ],
        "correct": 3,
        "reasons": [
          "変更の説明だけで起動できない。",
          "ダウンロード内容の照合に使う。",
          "入手できるソフトの情報をまとめたものだ。",
          "光学メディアの内容をファイルとして扱える。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 95,
        "category": "Linuxシステム管理基礎",
        "prompt": "Windowsで作業を続けながら、Microsoftが提供するLinux用サブシステムでUbuntuのシェルを使いたい。機能名はどれか。",
        "choices": [
          "SMB",
          "WSL",
          "UEFI",
          "DHCP"
        ],
        "correct": 1,
        "reasons": [
          "ファイル共有などに使うプロトコルだ。",
          "Windows環境からLinuxのディストリビューションを利用できる。",
          "起動などを担うファームウェアの仕様だ。",
          "ネットワーク設定を配布する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 96,
        "category": "Linuxシステム管理基礎",
        "prompt": "Linuxの起動に使うカーネルイメージや初期RAMディスクのファイルを確認する。一般的な配置場所はどれか。",
        "choices": [
          "/boot",
          "/sys",
          "/home",
          "/var/log"
        ],
        "correct": 0,
        "reasons": [
          "起動時に必要なファイルを置く。",
          "稼働中のカーネルが公開する属性などを示す。",
          "利用者の個人用領域だ。",
          "ログが集まる場所だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 97,
        "category": "Linuxシステム管理基礎",
        "prompt": "研修PCで新しい有線LANケーブルを接続した。PC側でEthernetのフレームを送受信するハードウェアはどれか。",
        "choices": [
          "光学ドライブ",
          "ネットワークインターフェースカード",
          "電源ユニット",
          "SSD"
        ],
        "correct": 1,
        "reasons": [
          "光学メディアを読み書きする。",
          "有線LANへの接続を担い、基板に内蔵される場合もある。",
          "各部に電力を供給する。",
          "データを保存する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 98,
        "category": "セキュリティと権限",
        "prompt": "運用担当者が標準的なOpenSSHの設定で、自分のアカウントに登録済みのログイン用公開鍵を棚卸しする。接続先で確認する一般的なファイルはどれか。",
        "choices": [
          "~/.ssh/known_hosts",
          "/etc/group",
          "/etc/hosts",
          "~/.ssh/authorized_keys"
        ],
        "correct": 3,
        "reasons": [
          "接続先ホストの識別情報を記録する。",
          "グループの情報を保持する。",
          "ホスト名とアドレスを対応付ける。",
          "そのアカウントへの接続に使える公開鍵を記録する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      },
      {
        "number": 99,
        "category": "セキュリティと権限",
        "prompt": "研修用の通常ファイルの権限表示が -rwxr-x--- だった。所有者と所有グループの利用者で許可が異なる操作はどれか。通常のモードビットで考える。",
        "choices": [
          "書き込み",
          "読み取り",
          "実行",
          "許可の差はない"
        ],
        "correct": 0,
        "reasons": [
          "所有者の組にだけwが付く。",
          "両方の組にrがある。",
          "両方の組にxがある。",
          "中央の組には書き込みがない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 100,
        "category": "セキュリティと権限",
        "prompt": "標準的なLinuxでローカルの利用者名と数値のグループIDの対応を確認している。グループ名、GID、追加メンバーの一覧が並ぶファイルはどれか。",
        "choices": [
          "/etc/skel",
          "/etc/resolv.conf",
          "/etc/group",
          "/etc/passwd"
        ],
        "correct": 2,
        "reasons": [
          "ホームにコピーするひな形のディレクトリだ。",
          "名前解決の設定を記録する。",
          "グループ単位の定義とメンバー欄を持つ。",
          "利用者単位で主グループのIDなどを持つ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-010-objectives/"
      }
    ]
  }
};
