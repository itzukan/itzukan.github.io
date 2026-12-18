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
      }
    ]
  }
};
