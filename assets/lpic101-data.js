window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "システムアーキテクチャ",
        "prompt": "増設したPCI Express接続のネットワークカードについて、機器の種類やメーカーをPCIバス上の一覧で確認したい。適切なコマンドはどれか。",
        "choices": [
          "lsmod",
          "lsblk",
          "lspci",
          "lsusb"
        ],
        "correct": 2,
        "reasons": [
          "読み込み済みのカーネルモジュールを表示する。",
          "ブロックデバイスを一覧にする。",
          "PCIバスと接続機器の情報を一覧にする。",
          "USBバス上の機器を表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 2,
        "category": "システムアーキテクチャ",
        "prompt": "起動時に、実際のルートファイルシステムを使えるようにするため、必要なドライバーなどを含んだ初期の作業環境をメモリー上に展開する。この仕組みはどれか。",
        "choices": [
          "initramfs",
          "fstab",
          "swap",
          "シェル履歴"
        ],
        "correct": 0,
        "reasons": [
          "初期ユーザー空間を用意して本来のルートへの切り替えを助ける。",
          "ファイルシステムのマウント設定を記述するファイルだ。",
          "メモリー管理のために確保する退避領域だ。",
          "端末で入力したコマンドを記録する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 3,
        "category": "システムアーキテクチャ",
        "prompt": "systemdを使う研修機で、次回の通常起動時に目標となる既定ターゲットを変更せずに調べたい。どれを使うか。",
        "choices": [
          "systemctl list-timers",
          "systemctl get-default",
          "systemctl list-jobs",
          "systemctl --failed"
        ],
        "correct": 1,
        "reasons": [
          "タイマーと実行予定などを表示する。",
          "既定の起動ターゲット名を表示する。",
          "現在処理中のジョブを表示する。",
          "失敗状態のユニットを一覧にする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 4,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "ログが急増してもルートファイルシステムの空き容量をログだけで使い切らないようにしたい。ログはすべて /var/log 以下に保存する。適した配置はどれか。",
        "choices": [
          "同じ領域内でログの名前だけを変える",
          "/home だけを別領域にする",
          "スワップ領域を大きくする",
          "容量を分けた別ファイルシステムを /var/log にマウントする"
        ],
        "correct": 3,
        "reasons": [
          "使用する空き容量は共通のままだ。",
          "対象のログはルート側に残る。",
          "ログファイルの保存先は分離されない。",
          "ログに使う領域をルートから分離できる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 5,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "起動時に複数のカーネルから使用する版をメニューで選べるようにしている。Linuxでこの選択とカーネルの読み込みを担うブートローダーはどれか。",
        "choices": [
          "RPM",
          "GRUB 2",
          "systemd",
          "Bash"
        ],
        "correct": 1,
        "reasons": [
          "ソフトウェアパッケージを管理する。",
          "起動項目を選び、指定したカーネルなどを読み込む。",
          "通常はカーネル起動後のサービス管理を担う。",
          "コマンドを解釈するシェルだ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 6,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "Debian系の端末で、導入済みパッケージの台帳に登録されたファイルのパスから、そのファイルを提供したパッケージ名を調べたい。dpkgのどの指定を使うか。",
        "choices": [
          "-s",
          "-l",
          "-S",
          "-L"
        ],
        "correct": 2,
        "reasons": [
          "指定したパッケージの状態を表示する。",
          "パッケージ名などの一覧を表示する。",
          "パスのパターンから所有パッケージを検索する。",
          "逆にパッケージ名からファイルを列挙する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/dpkg.1.html"
      },
      {
        "number": 7,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "RPMで管理する端末の棚卸しで、インストール済みパッケージをすべて列挙したい。どの指定が適切か。",
        "choices": [
          "rpm -ql パッケージ名",
          "rpm -qi パッケージ名",
          "rpm -qf パス",
          "rpm -qa"
        ],
        "correct": 3,
        "reasons": [
          "指定したパッケージのファイルを列挙する。",
          "一つのパッケージの詳しい情報を表示する。",
          "そのファイルを提供したパッケージを調べる。",
          "照会モードで全パッケージを対象にする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 8,
        "category": "GNUとUnixのコマンド",
        "prompt": "店舗名と売上額が別のファイルにあり、行の順番はそろっている。対応する行を横に並べ、タブ区切りの表にするコマンドはどれか。",
        "choices": [
          "paste",
          "cat",
          "sort",
          "split"
        ],
        "correct": 0,
        "reasons": [
          "各ファイルの同じ行番号の内容を既定でタブ区切りにする。",
          "通常はファイルを縦につなげる。",
          "行の順序を並べ替える。",
          "一つのファイルを複数に分ける。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 9,
        "category": "GNUとUnixのコマンド",
        "prompt": "大きなテキストを社内の確認用に、先頭から1000行ずつ別ファイルへ分けたい。最後だけ1000行未満でもよい。どれを使うか。",
        "choices": [
          "head -n 1000",
          "tail -n 1000",
          "wc -l",
          "split -l 1000"
        ],
        "correct": 3,
        "reasons": [
          "最初の1000行だけを表示する。",
          "最後の1000行だけを表示する。",
          "改行数を数えるだけだ。",
          "行数を基準に分割し、残りも別のファイルにする。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 10,
        "category": "GNUとUnixのコマンド",
        "prompt": "集計結果を次のコマンドに渡しながら、同じ内容を記録ファイルにも保存したい。パイプの途中に置くのに適したコマンドはどれか。",
        "choices": [
          "wc",
          "tee",
          "cut",
          "uniq"
        ],
        "correct": 1,
        "reasons": [
          "行数や文字数などを数える。",
          "標準入力を標準出力と指定ファイルの両方に書く。",
          "指定した列などを抽出する。",
          "連続する同じ行をまとめる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 11,
        "category": "GNUとUnixのコマンド",
        "prompt": "拡張子のない古い資料がテキストか画像か、内容の特徴を使って種類を推定したい。最も適したコマンドはどれか。",
        "choices": [
          "file",
          "ls -l",
          "basename",
          "du"
        ],
        "correct": 0,
        "reasons": [
          "ファイルの特徴を検査し種類を推定する。",
          "権限やサイズなどの属性を表示する。",
          "パスから末尾の名前を取り出す。",
          "ディスクの使用量を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/file.1.html"
      },
      {
        "number": 12,
        "category": "GNUとUnixのコマンド",
        "prompt": "ジョブ制御が有効なBashで、自分がこのシェルから開始したバックグラウンド処理のジョブ番号と状態を一覧にしたい。",
        "choices": [
          "uptime",
          "free",
          "jobs",
          "history"
        ],
        "correct": 2,
        "reasons": [
          "稼働時間や平均負荷を示す。",
          "メモリーの使用状況を示す。",
          "現在のシェルが管理するジョブを表示する。",
          "入力履歴であり実行状態の一覧ではない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 13,
        "category": "GNUとUnixのコマンド",
        "prompt": "長時間の集計中に、ディスクの空き容量を表示するコマンドを一定間隔で繰り返し、端末で最新の結果を見たい。どの道具を使うか。",
        "choices": [
          "watch",
          "time",
          "which",
          "tee"
        ],
        "correct": 0,
        "reasons": [
          "指定したコマンドを繰り返して表示を更新する。",
          "実行に要した時間などを測定する。",
          "コマンドの実行ファイルの場所を探す。",
          "一度受け取った出力を複数の宛先に書く。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/watch.1.html"
      },
      {
        "number": 14,
        "category": "GNUとUnixのコマンド",
        "prompt": "ほかの通常処理を優先するため、新しく始める集計を通常より大きいnice値で起動する。通常のCPUスケジューリングで期待できる効果はどれか。",
        "choices": [
          "集計の優先度が上がる",
          "使用メモリーが一定量に制限される",
          "完了時刻が保証される",
          "競合時に集計の相対的なCPU優先度が下がる"
        ],
        "correct": 3,
        "reasons": [
          "nice値の増減と優先度の関係が逆だ。",
          "nice値はメモリー上限を指定しない。",
          "相対的な優先度だけでは期限を保証できない。",
          "nice値が大きいほどほかの処理にCPUを譲る方向になる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 15,
        "category": "GNUとUnixのコマンド",
        "prompt": "viの挿入モードでメモを入力し終えた。保存操作に進む前に通常モードへ戻るための基本キーはどれか。",
        "choices": [
          "Tab",
          "Backspace",
          "Esc",
          "Enter"
        ],
        "correct": 2,
        "reasons": [
          "タブや設定に応じた空白を入れる。",
          "設定に応じて直前の文字などを消す。",
          "挿入モードを終えて通常モードへ戻る。",
          "挿入モードでは改行を入力する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 16,
        "category": "デバイスとファイルシステム",
        "prompt": "ディスクの接続順が変わっても同じファイルシステムをマウントしたい。重複のないファイルシステム固有の識別子を使うならどれか。",
        "choices": [
          "ファイルシステムの種類",
          "UUID",
          "現在のデバイス名",
          "マウント先のパス"
        ],
        "correct": 1,
        "reasons": [
          "同じ形式の領域が複数あり得る。",
          "デバイス名の割り当て順から独立して対象を指定できる。",
          "接続順などによって名前が変わり得る。",
          "接続する場所であり、対象の識別子ではない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 17,
        "category": "デバイスとファイルシステム",
        "prompt": "マウント済みのディスクを保守する前に、現在のファイルシステムの種類とラベル、UUIDをブロックデバイスのツリーと一緒に見たい。",
        "choices": [
          "df -h",
          "du -s",
          "ls -a",
          "lsblk -f"
        ],
        "correct": 3,
        "reasons": [
          "主に容量や空き容量を表示する。",
          "指定した階層のディスク使用量を合計する。",
          "隠し項目を含む名前の一覧を表示する。",
          "デバイスの親子関係とファイルシステムの情報をまとめて表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/lsblk.8.html"
      },
      {
        "number": 18,
        "category": "デバイスとファイルシステム",
        "prompt": "既定ACLのない場所で通常ファイルを作る。アプリが要求したモードは0666、umaskは0027である。実際の作成時のモードはどれか。",
        "choices": [
          "0640",
          "0666",
          "0750",
          "0600"
        ],
        "correct": 0,
        "reasons": [
          "所有者は読み書き、グループは読み取り、その他は権限なしになる。",
          "マスクによる制限を反映していない。",
          "元の要求にない実行権限は追加されない。",
          "グループの読み取りまで外している。"
        ],
        "reference": "https://man7.org/linux/man-pages/man2/umask.2.html"
      },
      {
        "number": 19,
        "category": "デバイスとファイルシステム",
        "prompt": "同じファイルシステム内で一つの通常ファイルに二つのハードリンク名がある。一方の名前だけを変更した。もう一方の名前から参照する内容はどうなるか。",
        "choices": [
          "空のファイルになる",
          "同じ実体を引き続き参照する",
          "元の名前が見つからず読めなくなる",
          "変更時に独立したコピーになる"
        ],
        "correct": 1,
        "reasons": [
          "名前を変えてもデータは初期化されない。",
          "両方の名前が同じinodeを指している。",
          "もう一方は元のパス文字列に依存しない。",
          "名前の変更だけでは実体を複製しない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/inode.7.html"
      },
      {
        "number": 20,
        "category": "デバイスとファイルシステム",
        "prompt": "標準的なLinux環境で、コマンドの実行ファイルだけでなく関連するマニュアルやソースの場所も標準の探索先からまとめて調べたい。",
        "choices": [
          "pwd",
          "uname",
          "whereis",
          "which"
        ],
        "correct": 2,
        "reasons": [
          "現在の作業場所を表示する。",
          "OSやカーネルなどの情報を表示する。",
          "実行ファイル、ソース、マニュアルを種類別に探せる。",
          "通常はPATH上の実行ファイルを探す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/whereis.1.html"
      },
      {
        "number": 21,
        "category": "システムアーキテクチャ",
        "prompt": "機器を接続した後、ドライバーの調査で現在カーネルに読み込まれているモジュールの名前と使用数を一覧にしたい。",
        "choices": [
          "uname -r",
          "lsmod",
          "lsusb",
          "lspci"
        ],
        "correct": 1,
        "reasons": [
          "稼働中のカーネルのリリースを表示する。",
          "読み込み済みのモジュールと使用数などを表示する。",
          "USB機器を一覧にする。",
          "PCI機器を一覧にする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 22,
        "category": "システムアーキテクチャ",
        "prompt": "systemdの永続ジャーナルに前回の起動記録が残っている。前回起動してから次に再起動するまでのログを選ぶ指定はどれか。",
        "choices": [
          "journalctl -b 0",
          "journalctl -n 1",
          "journalctl -f",
          "journalctl -b -1"
        ],
        "correct": 3,
        "reasons": [
          "現在の起動分を示す。",
          "末尾の1件に絞る。",
          "追加されるログを追い続ける。",
          "現在から一つ前の起動を指定する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 23,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "共有ライブラリの調査で、動的リンカーのキャッシュに登録されているライブラリ名とパスを変更せずに表示したい。",
        "choices": [
          "lsmod",
          "which ldconfig",
          "ldconfig -p",
          "ldd 実行ファイル"
        ],
        "correct": 2,
        "reasons": [
          "カーネルモジュールを一覧にする。",
          "コマンドの場所を調べる。",
          "現在のキャッシュ内容を表示する。",
          "指定したプログラムの依存関係を調べる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 24,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "Debian系でまだ導入していないパッケージの名前と説明を、取得済みの索引からキーワードで検索したい。",
        "choices": [
          "apt-cache search",
          "dpkg -L",
          "dpkg -S",
          "apt-cache depends"
        ],
        "correct": 0,
        "reasons": [
          "キャッシュしたパッケージ情報から名前や説明を探す。",
          "導入済みパッケージが提供するファイルを一覧にする。",
          "登録済みのファイルパスから提供元を探す。",
          "指定したパッケージの依存関係を調べる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 25,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "RPM系のシステムで、導入済みのあるパッケージについて、版や説明を含む詳細情報を読みたい。名前に先立って使う指定はどれか。",
        "choices": [
          "rpm -qf",
          "rpm -qa",
          "rpm -qi",
          "rpm -ql"
        ],
        "correct": 2,
        "reasons": [
          "ファイル名からパッケージを探す。",
          "全導入パッケージを列挙する。",
          "指定したパッケージの情報を表示する。",
          "パッケージ内のファイル名を列挙する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 26,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "複数の仮想マシンをテンプレートから作る。初回起動時に各マシンのメタデータを使ってホスト名などを設定する仕組みはどれか。",
        "choices": [
          "cloud-init",
          "GRUB",
          "ldconfig",
          "tar"
        ],
        "correct": 0,
        "reasons": [
          "インスタンスごとの情報に基づき初期設定を行う。",
          "起動するカーネルなどを選ぶ。",
          "共有ライブラリのキャッシュなどを管理する。",
          "複数のファイルをまとめる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 27,
        "category": "GNUとUnixのコマンド",
        "prompt": "集計用のコマンドが一時的に使う環境変数を、起動するプログラムに渡したい。現在のシェルに設定を残さず、環境を調整してコマンドを実行する外部ツールはどれか。",
        "choices": [
          "which",
          "env",
          "pwd",
          "uname"
        ],
        "correct": 1,
        "reasons": [
          "実行ファイルの場所を探す。",
          "指定した環境でプログラムを起動できる。",
          "現在の作業場所を表示する。",
          "システム情報を表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 28,
        "category": "GNUとUnixのコマンド",
        "prompt": "売上個数が1行に一つずつ記録されている。2、10、3を数として小さい順に並べるGNU sortの指定はどれか。",
        "choices": [
          "-r",
          "-u",
          "-f",
          "-n"
        ],
        "correct": 3,
        "reasons": [
          "逆順にするだけでは数値比較にならない。",
          "同じ値の重複をまとめる。",
          "英字の大文字と小文字を区別しない。",
          "数値として比較するので2、3、10の順になる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 29,
        "category": "GNUとUnixのコマンド",
        "prompt": "帳票の半角英小文字を対応する大文字に置き換えたい。標準入力の文字を一文字ずつ対応する別の文字に変換する専用コマンドはどれか。",
        "choices": [
          "tr",
          "cut",
          "paste",
          "wc"
        ],
        "correct": 0,
        "reasons": [
          "変換元と変換先の文字集合を対応付ける。",
          "行から指定した範囲を取り出す。",
          "複数の入力を行ごとに横に並べる。",
          "文字数や行数などを集計する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 30,
        "category": "GNUとUnixのコマンド",
        "prompt": "findで報告書を整理する。名前の末尾だけでなく、通常ファイルという種類に絞る条件はどれか。",
        "choices": [
          "-type d",
          "-type l",
          "-type b",
          "-type f"
        ],
        "correct": 3,
        "reasons": [
          "ディレクトリを選択する。",
          "シンボリックリンクを選択する。",
          "ブロックデバイスを選択する。",
          "通常ファイルを選択する。"
        ],
        "reference": "https://www.gnu.org/software/findutils/manual/html_mono/find.html"
      },
      {
        "number": 31,
        "category": "GNUとUnixのコマンド",
        "prompt": "集計プログラムの結果と診断文を分けて扱いたい。Bashの通常のパイプで次のコマンドの標準入力につながるのは、前のコマンドのどの出力か。",
        "choices": [
          "終了ステータスだけ",
          "標準出力だけ",
          "標準エラー出力だけ",
          "両方の出力"
        ],
        "correct": 1,
        "reasons": [
          "終了値は出力データとは別に扱う。",
          "追加の指定がなければ標準出力が次段に渡る。",
          "診断用の出力は自動ではパイプにつながらない。",
          "まとめるには別途指定が必要だ。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 32,
        "category": "GNUとUnixのコマンド",
        "prompt": "ジョブ制御を使うBashで、自分が中断した対話型エディターの作業を、同じ端末で入力できる状態に戻したい。",
        "choices": [
          "jobs",
          "ps",
          "fg",
          "bg"
        ],
        "correct": 2,
        "reasons": [
          "ジョブの状態を表示するだけだ。",
          "プロセスの情報を表示する。",
          "対象のジョブをフォアグラウンドに戻す。",
          "バックグラウンドで再開するため端末入力に適さない。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 33,
        "category": "GNUとUnixのコマンド",
        "prompt": "自分が既に実行中の集計処理について、再起動せずにnice値を大きくして他の通常処理にCPUを譲りたい。どのコマンドを使うか。",
        "choices": [
          "uptime",
          "renice",
          "nice",
          "time"
        ],
        "correct": 1,
        "reasons": [
          "稼働時間や負荷の情報を表示する。",
          "既存プロセスのnice値を変更できる。",
          "指定したnice値の調整を伴って新たにコマンドを実行する。",
          "処理にかかる時間などを測る。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/renice.1.html"
      },
      {
        "number": 34,
        "category": "GNUとUnixのコマンド",
        "prompt": "売上記録から行頭が店舗コードTOKで始まる行だけをgrepで選びたい。基本正規表現で行頭を表す記号はどれか。",
        "choices": [
          ".",
          "*",
          "^",
          "$"
        ],
        "correct": 2,
        "reasons": [
          "通常は任意の1文字に一致する。",
          "直前の要素の0回以上の繰り返しを表す。",
          "パターンの先頭に置くと行頭に一致する。",
          "パターン末尾では行末を表す。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 35,
        "category": "GNUとUnixのコマンド",
        "prompt": "viの通常モードで、現在の行を変更せずに丸ごとコピーし、後で別の行の下に貼り付けたい。コピーする操作はどれか。",
        "choices": [
          "p",
          "u",
          "i",
          "yy"
        ],
        "correct": 3,
        "reasons": [
          "既に取り込んだ内容を貼り付ける。",
          "直前の編集を取り消す。",
          "挿入モードへ切り替える。",
          "現在の行を行単位でヤンクする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 36,
        "category": "デバイスとファイルシステム",
        "prompt": "新しい大容量ディスクをUEFI環境で利用する。従来のMBRの基本パーティション数の制限に縛られず、多数の区画を定義できるパーティションテーブル形式はどれか。",
        "choices": [
          "GPT",
          "ext4",
          "XFS",
          "swap"
        ],
        "correct": 0,
        "reasons": [
          "多数のパーティションを定義できる現行の形式だ。",
          "区画内などに作るファイルシステムだ。",
          "ファイルシステムの一種だ。",
          "メモリー管理に使う領域の用途を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 37,
        "category": "デバイスとファイルシステム",
        "prompt": "ext4の保守計画を立てるため、予約ブロック数や最終検査日時などのスーパーブロック情報を一覧で読みたい。設定を変更しない指定はどれか。",
        "choices": [
          "du -s",
          "ls -i",
          "tune2fs -l",
          "df -h"
        ],
        "correct": 2,
        "reasons": [
          "ディレクトリなどの使用量を合計する。",
          "ファイルのinode番号を示す。",
          "対象のファイルシステムの現在の設定や情報を表示する。",
          "主に使用量と空き容量を読みやすい単位で示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/tune2fs.8.html"
      },
      {
        "number": 38,
        "category": "デバイスとファイルシステム",
        "prompt": "Linuxで現在のプロセスから見えているマウントの一覧を、起動時の設定ファイルと区別して確認したい。通常参照できるものはどれか。",
        "choices": [
          "/proc/cpuinfo",
          "/proc/self/mounts",
          "/etc/fstab",
          "/etc/hosts"
        ],
        "correct": 1,
        "reasons": [
          "CPUの情報を提供する。",
          "現在のプロセスが属するマウント名前空間の状態を示す。",
          "マウントの設定であり現在の状態と一致するとは限らない。",
          "名前とアドレスの対応を記録する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/proc_pid_mounts.5.html"
      },
      {
        "number": 39,
        "category": "デバイスとファイルシステム",
        "prompt": "部署の共用ディレクトリで、新規ファイルの所有グループを作成者の主グループにかかわらず親ディレクトリから引き継がせたい。Linuxで親に設定する特殊ビットはどれか。",
        "choices": [
          "setgid",
          "スティッキービット",
          "所有者の実行ビット",
          "その他の読み取りビット"
        ],
        "correct": 0,
        "reasons": [
          "ディレクトリに設定すると新しいファイルが親のグループを継承する。",
          "共有場所での削除や改名を制限する。",
          "所有者によるディレクトリの通過などに関係する。",
          "名前の一覧を読む権限に関係する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/inode.7.html"
      },
      {
        "number": 40,
        "category": "デバイスとファイルシステム",
        "prompt": "ファイル名の一部を手掛かりに、あらかじめ作成したファイル名データベースから資料を高速に検索したい。直前の追加分は反映されていなくてもよい。",
        "choices": [
          "find",
          "grep",
          "which",
          "locate"
        ],
        "correct": 3,
        "reasons": [
          "通常は指定した階層をその場でたどる。",
          "主にファイル内の文字列を検索する。",
          "主にPATHから実行ファイルを探す。",
          "索引を検索するため更新時点の情報が使われる。"
        ],
        "reference": "https://www.gnu.org/software/findutils/manual/html_mono/find.html"
      },
      {
        "number": 41,
        "category": "システムアーキテクチャ",
        "prompt": "USB機器の接続を検知したLinuxで、カーネルから届く機器のイベントを受け、規則に従ってデバイスの別名などを管理する仕組みはどれか。",
        "choices": [
          "D-Bus",
          "GRUB",
          "cron",
          "udev"
        ],
        "correct": 3,
        "reasons": [
          "アプリケーション間でメッセージをやり取りする仕組みだ。",
          "OSの起動を担当する。",
          "時刻に基づいて処理を実行する。",
          "機器の追加や取り外しに応じて規則を処理する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 42,
        "category": "システムアーキテクチャ",
        "prompt": "UEFIのPCで一般的なLinuxの起動順を確認する。ファームウェアがブートローダーを経由してLinuxを起動する場合、ブートローダーの次に制御を受け取る中核はどれか。",
        "choices": [
          "パッケージ管理ツール",
          "Linuxカーネル",
          "ログインシェル",
          "デスクトップ環境"
        ],
        "correct": 1,
        "reasons": [
          "ソフトウェアの導入などを行う。",
          "ハードウェアなどを初期化してユーザー空間の起動へ進む。",
          "利用者がログインしてから動く。",
          "カーネルや基本サービスの起動後に使う。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 43,
        "category": "システムアーキテクチャ",
        "prompt": "systemdの標準ターゲットで、画面上のグラフィカルなログインを必要としない複数利用者向けの通常稼働状態を表すのはどれか。",
        "choices": [
          "multi-user.target",
          "graphical.target",
          "rescue.target",
          "emergency.target"
        ],
        "correct": 0,
        "reasons": [
          "非グラフィカルなマルチユーザー環境を表す。",
          "グラフィカルなログイン環境も対象にする。",
          "保守に必要なサービスを中心に起動する。",
          "最小限の緊急保守環境だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 44,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "LVMで複数の物理ボリュームの容量をまとめ、そこから論理ボリュームへ領域を割り当てたい。容量をまとめる単位はどれか。",
        "choices": [
          "ファイルシステムラベル",
          "論理ボリューム",
          "ボリュームグループ",
          "マウントポイント"
        ],
        "correct": 2,
        "reasons": [
          "ファイルシステムの識別に使う名前だ。",
          "まとめた領域から切り出して利用する側だ。",
          "物理ボリュームを束ねて割り当て元になる。",
          "ファイルシステムを接続する場所だ。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 45,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "UEFI方式の端末で、ファームウェアが読むEFI起動用ファイルの標準的な置き場所となるパーティションはどれか。",
        "choices": [
          "ホーム用パーティション",
          "ログ用パーティション",
          "ESP",
          "スワップ領域"
        ],
        "correct": 2,
        "reasons": [
          "利用者のファイルを置く。",
          "運用記録を保存する。",
          "EFIシステムパーティションに起動用ファイルを配置する。",
          "メモリーの退避などに使われる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 46,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "Debian系で導入済みのパッケージについて、初期設定時の質問にもう一度答えたい。対象がdebconfによる再設定に対応している場合の専用ツールはどれか。",
        "choices": [
          "dpkg-reconfigure",
          "apt-cache",
          "ldconfig",
          "dpkg-query"
        ],
        "correct": 0,
        "reasons": [
          "導入済みパッケージの設定処理を改めて実行する。",
          "パッケージ情報の照会などに使う。",
          "共有ライブラリのキャッシュなどを管理する。",
          "パッケージ管理データベースを照会する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 47,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "従来のYUMで、リポジトリごとに分割された拡張子.repoの定義ファイルを点検する。標準的なディレクトリはどれか。",
        "choices": [
          "/etc/apt/",
          "/var/log/",
          "/usr/bin/",
          "/etc/yum.repos.d/"
        ],
        "correct": 3,
        "reasons": [
          "Debian系のAPTの設定場所だ。",
          "ログの主な保存先だ。",
          "利用者向けの実行ファイルなどが置かれる。",
          "個別のリポジトリ設定ファイルが置かれる。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 48,
        "category": "GNUとUnixのコマンド",
        "prompt": "行番号を付けて原稿をレビューしたい。GNU nlで、通常の本文部分の空行にも番号を付ける指定はどれか。",
        "choices": [
          "-w 4",
          "-b a",
          "-b t",
          "-b n"
        ],
        "correct": 1,
        "reasons": [
          "行番号欄の幅を指定する。",
          "本文のすべての行が番号付けの対象になる。",
          "空でない本文行が対象になる。",
          "本文に番号を付けない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 49,
        "category": "GNUとUnixのコマンド",
        "prompt": "文字化けの調査で、自作のテキストファイルの先頭数バイトを16進数で確認したい。バイト列を数値として表示できるコマンドはどれか。",
        "choices": [
          "sort",
          "od",
          "wc",
          "file"
        ],
        "correct": 1,
        "reasons": [
          "行を並べ替える。",
          "表示形式を選んでファイルの内容を数値で確認できる。",
          "バイト数などを集計するが各バイトの値は表示しない。",
          "ファイルの種類を推定する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 50,
        "category": "GNUとUnixのコマンド",
        "prompt": "配布元の確認済みチェックサム一覧に従い、ダウンロードした複数の教材のSHA-256値をまとめて照合したい。sha256sumのどの指定を使うか。",
        "choices": [
          "-t",
          "--version",
          "-c",
          "-b"
        ],
        "correct": 2,
        "reasons": [
          "テキストモードを指定する。",
          "ツールの版を表示する。",
          "一覧から期待値とファイル名を読み取って照合する。",
          "バイナリーモードの指定で、一覧による照合を指示しない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 51,
        "category": "GNUとUnixのコマンド",
        "prompt": "長い日報のうち、元のファイルを編集せずに5行目から8行目だけを表示したい。sedで既定の出力を抑え、指定した範囲を表示する組み合わせはどれか。",
        "choices": [
          "オプション -n と範囲 5,7p",
          "オプション -n と指定 8p",
          "オプションなしで範囲 5,8p",
          "オプション -n と範囲 5,8p"
        ],
        "correct": 3,
        "reasons": [
          "8行目が含まれない。",
          "8行目だけが表示される。",
          "自動出力も残り、指定行が重複する。",
          "自動出力を止め、両端を含む4行を表示する。"
        ],
        "reference": "https://www.gnu.org/software/sed/manual/sed.html"
      },
      {
        "number": 52,
        "category": "GNUとUnixのコマンド",
        "prompt": "月別資料をtarで新たにまとめる。圧縮形式にgzipを使う場合にGNU tarの作成オプションと組み合わせる短い指定はどれか。",
        "choices": [
          "-z",
          "-j",
          "-J",
          "-v"
        ],
        "correct": 0,
        "reasons": [
          "gzipを使って圧縮する。",
          "bzip2を使う。",
          "xzを使う。",
          "処理した項目名などを表示する。"
        ],
        "reference": "https://www.gnu.org/software/tar/manual/tar.html"
      },
      {
        "number": 53,
        "category": "GNUとUnixのコマンド",
        "prompt": "抽出した商品番号の一覧を標準入力で受け取り、別の集計プログラムのコマンドライン引数にまとめて渡したい。番号は空白を含まない数字だけである。",
        "choices": [
          "cat",
          "wc",
          "xargs",
          "tee"
        ],
        "correct": 2,
        "reasons": [
          "入力を連結して標準出力へ送る。",
          "入力に含まれる行や単語などを数える。",
          "入力を引数に組み立て、必要に応じて複数回に分けて実行する。",
          "入力をファイルや標準出力へ複写する。"
        ],
        "reference": "https://www.gnu.org/software/findutils/manual/html_mono/find.html"
      },
      {
        "number": 54,
        "category": "GNUとUnixのコマンド",
        "prompt": "Bashで自分の集計処理をバックグラウンド起動した直後、その処理のPIDを記録したい。単一コマンドの直近のバックグラウンド実行を指す特殊パラメーターはどれか。",
        "choices": [
          "$$",
          "$?",
          "$#",
          "$!"
        ],
        "correct": 3,
        "reasons": [
          "シェル自身のプロセスIDを表す。",
          "直前の処理の終了ステータスを表す。",
          "位置パラメーターの個数を表す。",
          "最後にバックグラウンドで実行したジョブのプロセスIDを表す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 55,
        "category": "GNUとUnixのコマンド",
        "prompt": "日報から「完了」という文字だけの行を抽出する。前後に別の文字がある行を含めないため、GNU grepで行全体との一致を指定するオプションはどれか。",
        "choices": [
          "-x",
          "-n",
          "-c",
          "-v"
        ],
        "correct": 0,
        "reasons": [
          "パターンが行全体に一致する場合だけ選ぶ。",
          "行番号を付ける。",
          "選択された行数を数える。",
          "一致しない行を選ぶ。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 56,
        "category": "GNUとUnixのコマンド",
        "prompt": "viの通常モードで、現在位置より後にある用語を前方検索した。同じ方向で次の一致箇所へ進むキーはどれか。",
        "choices": [
          "0",
          "n",
          "N",
          "G"
        ],
        "correct": 1,
        "reasons": [
          "現在行の先頭へ移動する。",
          "直前の検索と同じ方向で繰り返す。",
          "前回と逆方向に検索する。",
          "行番号の指定がなければ最終行へ進む。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 57,
        "category": "デバイスとファイルシステム",
        "prompt": "保守計画で、未マウントのext4領域の整合性を調べる専用検査プログラムを選んでいる。ext2、ext3、ext4に対応するものはどれか。",
        "choices": [
          "e2fsck",
          "xfs_repair",
          "blkid",
          "du"
        ],
        "correct": 0,
        "reasons": [
          "ext系ファイルシステムの整合性を検査する。",
          "XFSを対象とする。",
          "ブロックデバイスの属性を調べる。",
          "ファイルやディレクトリの使用量を集計する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/e2fsck.8.html"
      },
      {
        "number": 58,
        "category": "デバイスとファイルシステム",
        "prompt": "外付けの資料ディスクを必要なときだけ担当者がマウントする。通常の起動時にmount -aによる一括処理の対象から外すため、fstabのどのオプションを使うか。",
        "choices": [
          "ro",
          "sync",
          "defaults",
          "noauto"
        ],
        "correct": 3,
        "reasons": [
          "読み取り専用にする。",
          "入出力を同期的に扱う。",
          "標準的な設定を利用し、自動マウントを除外しない。",
          "一括マウントの対象に含めない。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/mount.8.html"
      },
      {
        "number": 59,
        "category": "デバイスとファイルシステム",
        "prompt": "異なるファイルシステムにある資料を別のディレクトリから参照したい。元の資料の複製を作らず、元のパスが変わると参照できなくなる場合がある方法はどれか。",
        "choices": [
          "圧縮アーカイブ",
          "シンボリックリンク",
          "ハードリンク",
          "通常のコピー"
        ],
        "correct": 1,
        "reasons": [
          "内容をまとめた別のファイルを作る。",
          "パスを記録するためファイルシステムをまたげる。",
          "別のファイルシステムのinodeには直接リンクできない。",
          "独立した複製ができる。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/inode.7.html"
      },
      {
        "number": 60,
        "category": "デバイスとファイルシステム",
        "prompt": "配布版のパッケージと区別して、管理者がこの端末用に独自に導入した一般利用者向けコマンドを置く。FHSに沿う標準的な場所はどれか。",
        "choices": [
          "/etc",
          "/var/cache",
          "/usr/local/bin",
          "/usr/local/share/man"
        ],
        "correct": 2,
        "reasons": [
          "システムの設定を置く。",
          "再生成可能なキャッシュなどを置く。",
          "ローカルに導入した一般コマンドの配置先だ。",
          "ローカルのマニュアルを配置する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 61,
        "category": "システムアーキテクチャ",
        "prompt": "起動直後にカーネルが出力した機器の認識メッセージを、リングバッファから確認したい。どれを使うか。",
        "choices": [
          "lsmod",
          "uname",
          "dmesg",
          "lsusb"
        ],
        "correct": 2,
        "reasons": [
          "ロード済みモジュールを一覧にする。",
          "カーネル名や版などを示す。",
          "カーネルのメッセージを読める。",
          "USB機器の一覧を示す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/dmesg.1.html"
      },
      {
        "number": 62,
        "category": "システムアーキテクチャ",
        "prompt": "保守台帳にCPUのモデル名を転記する。procfsで直接確認できるファイルはどれか。",
        "choices": [
          "/proc/cmdline",
          "/proc/cpuinfo",
          "/proc/meminfo",
          "/proc/interrupts"
        ],
        "correct": 1,
        "reasons": [
          "起動時のカーネル引数を示す。",
          "プロセッサの情報が並ぶ。",
          "メモリの使用状況を示す。",
          "割り込みの集計を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 63,
        "category": "システムアーキテクチャ",
        "prompt": "systemdのサーバーで保守のため停止を予定している。ログイン中の利用者全員に端末で事前連絡だけを行うにはどれを使うか。",
        "choices": [
          "who",
          "uptime",
          "logger",
          "wall"
        ],
        "correct": 3,
        "reasons": [
          "ログイン中の利用者を表示する。",
          "稼働時間などを表示する。",
          "システムログにメッセージを送る。",
          "メッセージを受信可能な各端末に一斉通知する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/wall.1.html"
      },
      {
        "number": 64,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "GRUB 2で更新時に設定を再生成する環境。起動メニューの待ち時間などの既定値を管理するファイルはどれか。",
        "choices": [
          "/etc/default/grub",
          "/boot/grub/grub.cfg",
          "/etc/fstab",
          "/etc/ld.so.conf"
        ],
        "correct": 0,
        "reasons": [
          "生成時に参照する変数を置く。",
          "この構成では生成結果を置く。",
          "ファイルシステムのマウント設定を置く。",
          "共有ライブラリの探索先を指定する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 65,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "信頼できる自社ビルドの動的リンク実行ファイルについて、必要な共有ライブラリがどのパスに解決されるか確認したい。",
        "choices": [
          "lsmod",
          "ldd",
          "file",
          "which"
        ],
        "correct": 1,
        "reasons": [
          "カーネルモジュールを列挙する。",
          "依存する共有オブジェクトと解決結果を示す。",
          "形式は識別できるが依存先一覧は示さない。",
          "コマンド本体の探索に使う。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/ldd.1.html"
      },
      {
        "number": 66,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "Debian系でインストール前の手元のdebファイルを調査する。含まれるファイルの一覧を導入せず表示する操作はどれか。",
        "choices": [
          "dpkg-deb --contents",
          "dpkg-deb --info",
          "dpkg --list",
          "apt-get update"
        ],
        "correct": 0,
        "reasons": [
          "アーカイブ内のパスなどを列挙する。",
          "パッケージの制御情報を示す。",
          "ローカルの管理情報からパッケージを列挙する。",
          "配布元から索引を更新する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/dpkg-deb.1.html"
      },
      {
        "number": 67,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "仮想マシンの設計で、起動ディスクとは別に作業用の一時ディスクがある。インスタンスを破棄すると一時ディスクも消える場合、置き場所として適切なものはどれか。",
        "choices": [
          "長期保存する監査記録の原本",
          "次の環境に引き継ぐ唯一の設定ファイル",
          "再生成できるビルド中間物",
          "唯一の顧客台帳"
        ],
        "correct": 2,
        "reasons": [
          "必要な保存期間を満たせない。",
          "破棄後に引き継げない。",
          "消えてもソースから作り直せる。",
          "消失後に再構築できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 68,
        "category": "GNUとUnixのコマンド",
        "prompt": "同じ商品名が連続して並ぶよう整列した一覧で、同じ行をまとめ、出現回数を添えたい。",
        "choices": [
          "sort -u",
          "wc -l",
          "uniq -u",
          "uniq -c"
        ],
        "correct": 3,
        "reasons": [
          "重複をまとめるが回数は付かない。",
          "ファイル全体の改行数を返す。",
          "一度だけ現れる行に絞る。",
          "隣接する同一行を数えて表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 69,
        "category": "GNUとUnixのコマンド",
        "prompt": "集計途中のログに追記される新しい行を、端末で継続して読みたい。ファイルの切り替えはない。",
        "choices": [
          "tail -n 10",
          "head -n 10",
          "cat -n",
          "tail -f"
        ],
        "correct": 3,
        "reasons": [
          "最後の10行を表示して終了する。",
          "先頭10行を表示する。",
          "行番号を付けるが通常ファイルの末尾で終了する。",
          "末尾を表示し追記を待つ。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 70,
        "category": "GNUとUnixのコマンド",
        "prompt": "タブ区切りの名簿から第2列と第4列だけを、各行の順序を保って取り出すにはどれが適切か。",
        "choices": [
          "cut -f 2,4",
          "cut -c 2,4",
          "cut -f 2-4",
          "cut -f 4-"
        ],
        "correct": 0,
        "reasons": [
          "標準の区切りはタブで指定フィールドを選べる。",
          "フィールドではなく文字位置を指定する。",
          "第3列も含む。",
          "第4列以降を選び第2列を含まない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 71,
        "category": "GNUとUnixのコマンド",
        "prompt": "Bashで直前に実行した単独のコマンドが正常終了したか判定する。参照する特殊パラメータはどれか。",
        "choices": [
          "$!",
          "$?",
          "$$",
          "$#"
        ],
        "correct": 1,
        "reasons": [
          "直近のバックグラウンドジョブのプロセスIDを表す。",
          "直前の終了ステータスを表す。",
          "シェルのプロセスIDを表す。",
          "位置パラメータの個数を表す。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 72,
        "category": "GNUとUnixのコマンド",
        "prompt": "毎月の集計結果を既存の通常ファイルの末尾へ足したい。Bashで標準出力を追記する記号はどれか。",
        "choices": [
          "<",
          "2>>",
          ">>",
          ">"
        ],
        "correct": 2,
        "reasons": [
          "標準入力をファイルから読む。",
          "標準エラー出力だけを追記する。",
          "既存内容を残して末尾へ書く。",
          "通常は既存内容を切り詰める。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 73,
        "category": "GNUとUnixのコマンド",
        "prompt": "Bashで短い名前が別名、組み込み、外部コマンドのどれとして解釈されるか調べたい。",
        "choices": [
          "type",
          "pwd",
          "history",
          "env"
        ],
        "correct": 0,
        "reasons": [
          "シェルが名前をどう解釈するか表示する。",
          "現在の作業ディレクトリを示す。",
          "過去の実行履歴を表示する。",
          "引数なしでは環境変数を表示する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 74,
        "category": "GNUとUnixのコマンド",
        "prompt": "圧縮済みのgzipファイルを残したまま展開結果を標準出力で別の集計処理に渡したい。",
        "choices": [
          "gzip -t",
          "gzip -c",
          "zcat",
          "gzip -l"
        ],
        "correct": 2,
        "reasons": [
          "整合性を検査し内容は出力しない。",
          "圧縮する方向で標準出力へ送る。",
          "展開した内容を標準出力へ送る。",
          "圧縮前後のサイズなどを表示する。"
        ],
        "reference": "https://www.gnu.org/software/gzip/manual/gzip.html"
      },
      {
        "number": 75,
        "category": "GNUとUnixのコマンド",
        "prompt": "viの通常モードで、長い設定資料の最終行へ行番号を数えず直接移動したい。",
        "choices": [
          "0",
          "$",
          "w",
          "G"
        ],
        "correct": 3,
        "reasons": [
          "現在行の先頭へ移る。",
          "現在行の末尾へ移る。",
          "次の単語の先頭へ進む。",
          "行番号なしなら最終行へ移る。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 76,
        "category": "デバイスとファイルシステム",
        "prompt": "大量の小さな帳票を保存する環境で、容量には余裕があるのに新規ファイルを作れない。ext4で残りのinode数を確認するにはどれか。",
        "choices": [
          "ls -i",
          "df -i",
          "df -h",
          "du -s"
        ],
        "correct": 1,
        "reasons": [
          "個々のファイルのinode番号を表示する。",
          "ファイルシステムごとのinode使用数と空き数を表示する。",
          "容量を読みやすい単位で表示する。",
          "対象ツリーの使用量を集計する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 77,
        "category": "デバイスとファイルシステム",
        "prompt": "共有資料の通常ファイルに所有者は読み書き、グループは読み取り、その他は権限なしとする。特殊ビットなしの数値モードはどれか。",
        "choices": [
          "600",
          "660",
          "644",
          "640"
        ],
        "correct": 3,
        "reasons": [
          "グループも読めない。",
          "グループにも書き込みを許す。",
          "その他にも読み取りを許す。",
          "読み書きが6、読み取りが4、権限なしが0になる。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 78,
        "category": "デバイスとファイルシステム",
        "prompt": "チームの資料ディレクトリで、通常の権限ビットのうち、既知の名前をたどって配下のファイルへ進むために必要なものはどれか。",
        "choices": [
          "資料ファイルの実行権限",
          "ディレクトリの実行権限",
          "ディレクトリの読み取り権限だけ",
          "ディレクトリの書き込み権限だけ"
        ],
        "correct": 1,
        "reasons": [
          "ファイルの実行と親の通過は別の判断になる。",
          "ディレクトリでは検索して通過する権限を意味する。",
          "名前の一覧取得に関わるが通過には足りない。",
          "項目の変更に関わるが通過には足りない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 79,
        "category": "デバイスとファイルシステム",
        "prompt": "FHSに沿って、再起動をまたいで保持することを想定した一時ファイルを置く。永久保存は不要な場合の標準的な場所はどれか。",
        "choices": [
          "/run",
          "/usr/share",
          "/var/tmp",
          "/tmp"
        ],
        "correct": 2,
        "reasons": [
          "起動ごとに用意する実行時情報向け。",
          "アーキテクチャに依存しない共有データ向け。",
          "再起動後も残す一時データ向けで定期清掃はあり得る。",
          "再起動後の保持は期待できない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 80,
        "category": "デバイスとファイルシステム",
        "prompt": "バックアップ対象を選ぶため、あるディレクトリ配下のディスク使用量を合計一行で読みやすく表示したい。GNU環境でどれを使うか。",
        "choices": [
          "du -sh",
          "df -h",
          "ls -ld",
          "du -ah"
        ],
        "correct": 0,
        "reasons": [
          "配下を集計して単位付きの合計だけを表示する。",
          "マウント先全体の容量を示す。",
          "ディレクトリ自身の情報だけを示す。",
          "配下の各ファイルの使用量も表示する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 81,
        "category": "システムアーキテクチャ",
        "prompt": "研修機のUSBバスごとに、接続した機器のベンダーIDと製品IDを一覧で照合したい。",
        "choices": [
          "lspci",
          "lsblk",
          "lsmod",
          "lsusb"
        ],
        "correct": 3,
        "reasons": [
          "PCIバス上の機器を調べる。",
          "ブロックデバイスが対象でマウスなどは含まない。",
          "カーネルモジュールを列挙する。",
          "USBバスと機器のIDを表示する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 82,
        "category": "システムアーキテクチャ",
        "prompt": "従来のSysV initを使う機器で、直前と現在のランレベルを順に調べるコマンドはどれか。",
        "choices": [
          "runlevel",
          "uptime",
          "uname",
          "whoami"
        ],
        "correct": 0,
        "reasons": [
          "前回と現在のランレベルを表示する。",
          "稼働時間や負荷を示す。",
          "カーネルや機種の情報を示す。",
          "現在の実効ユーザー名を示す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 83,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "従来のMBR形式のディスクに基本パーティションを3個作成済み。残る1枠を使い、さらに2個の論理パーティションを置くには何を作るか。",
        "choices": [
          "スワップファイル",
          "マウントポイント",
          "拡張パーティション",
          "通常の基本パーティション"
        ],
        "correct": 2,
        "reasons": [
          "仮想メモリ用のファイルで区画を増やさない。",
          "ファイルシステムを接続するディレクトリを用意するだけである。",
          "一つの枠で複数の論理パーティションを収容する。",
          "最後の枠を使い、論理パーティションの入れ物にならない。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 84,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "Debian系の作業端末で、導入済みパッケージに含まれるファイルのパスをパッケージ名から列挙したい。dpkgのどのオプションを使うか。",
        "choices": [
          "-l",
          "-L",
          "-S",
          "-s"
        ],
        "correct": 1,
        "reasons": [
          "パッケージを一覧表示する。",
          "指定パッケージが配置したパスを一覧にする。",
          "パスのパターンから所有パッケージを逆引きする。",
          "状態や版などの情報を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/dpkg.1.html"
      },
      {
        "number": 85,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "従来のYUMで配布元の設定を棚卸しする。既定で有効なリポジトリを一覧にするサブコマンドはどれか。",
        "choices": [
          "info",
          "provides",
          "repolist",
          "search"
        ],
        "correct": 2,
        "reasons": [
          "パッケージの詳細を示す。",
          "ファイルや機能を提供するパッケージを探す。",
          "有効なリポジトリの識別子や名称を示す。",
          "語句からパッケージを探す。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 86,
        "category": "Linuxのインストールとパッケージ管理",
        "prompt": "同じひな型から複数のLinux仮想マシンを用意する。各ゲストのネットワーク機器を同じ仮想LANで識別するため、仮想NICごとに異なる値を割り当てる項目はどれか。",
        "choices": [
          "サブネットマスク",
          "既定ゲートウェイ",
          "DNSサーバーのアドレス",
          "MACアドレス"
        ],
        "correct": 3,
        "reasons": [
          "ネットワークの範囲を示し複数台で共有できる。",
          "外部への中継先は複数台で共通にできる。",
          "名前解決の問い合わせ先は共有できる。",
          "同じリンク上で各インターフェースを識別する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 87,
        "category": "GNUとUnixのコマンド",
        "prompt": "二つの整列済みの会員番号一覧で、両方にある行だけを抽出したい。各一覧内の重複はなく照合順序も同じとする。",
        "choices": [
          "paste",
          "comm -12",
          "comm -23",
          "comm -13"
        ],
        "correct": 1,
        "reasons": [
          "一致に関係なく同じ行番号の内容を並べる。",
          "第1・第2列を抑えて共通行の第3列を残す。",
          "最初の一覧だけにある行を残す。",
          "二つ目の一覧だけにある行を残す。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 88,
        "category": "GNUとUnixのコマンド",
        "prompt": "日報は1行1件で各行末に改行がある。GNU wcで件数だけを集計するオプションはどれか。",
        "choices": [
          "-l",
          "-w",
          "-c",
          "-m"
        ],
        "correct": 0,
        "reasons": [
          "改行の数がこの日報の件数になる。",
          "空白で区切られた単語を数える。",
          "バイト数を数える。",
          "文字数を数える。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 89,
        "category": "GNUとUnixのコマンド",
        "prompt": "受付記録の各行の末尾にある余分な空白を調べるため、GNU catでタブを可視化し、行末にも印を付けたい。",
        "choices": [
          "-A",
          "-n",
          "-s",
          "-b"
        ],
        "correct": 0,
        "reasons": [
          "タブと行末を含む非表示文字を可視化する。",
          "行番号を付けるだけである。",
          "連続する空行をまとめる。",
          "空でない行に番号を付ける。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 90,
        "category": "GNUとUnixのコマンド",
        "prompt": "Bashの作業用ディレクトリで、ファイル名の先頭がday、続く部分がちょうど1文字、末尾が.txtのものを選ぶパターンはどれか。",
        "choices": [
          "day*.txt",
          "day??.txt",
          "day[0-9].txt",
          "day?.txt"
        ],
        "correct": 3,
        "reasons": [
          "星印は空文字や複数文字にも一致する。",
          "中間の文字を2文字要求する。",
          "数字以外の1文字を選べない。",
          "疑問符は任意の1文字に一致する。"
        ],
        "reference": "https://www.gnu.org/software/bash/manual/bash.html"
      },
      {
        "number": 91,
        "category": "GNUとUnixのコマンド",
        "prompt": "集計結果をパイプでページャーに渡す。長い出力を端末で前後にスクロールしながら読みたい。",
        "choices": [
          "tac",
          "split",
          "less",
          "head"
        ],
        "correct": 2,
        "reasons": [
          "行を逆順に出力する。",
          "複数のファイルに分割する。",
          "対話的にページを前後して読める。",
          "先頭の指定範囲を出力する。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 92,
        "category": "GNUとUnixのコマンド",
        "prompt": "プロセス一覧を定期的に更新しながらCPU使用率順に対話的に並べ替えたい。単独のコマンドとして適切なものはどれか。",
        "choices": [
          "uptime",
          "top",
          "ps",
          "pgrep"
        ],
        "correct": 1,
        "reasons": [
          "システムの負荷を示すが個々の処理は並べない。",
          "継続表示しながら並べ替えられる。",
          "実行時点の一覧を出力して終了する。",
          "条件に合うプロセスのIDなどを返す。"
        ],
        "reference": "https://man7.org/linux/man-pages/man1/top.1.html"
      },
      {
        "number": 93,
        "category": "GNUとUnixのコマンド",
        "prompt": "商品名に含まれるピリオドなどを正規表現の記号として解釈せず、GNU grepで固定文字列として探したい。",
        "choices": [
          "-v",
          "-F",
          "-E",
          "-i"
        ],
        "correct": 1,
        "reasons": [
          "一致しない行を選ぶ。",
          "検索語を固定文字列として扱う。",
          "拡張正規表現として扱う。",
          "英字の大小を区別しなくなる。"
        ],
        "reference": "https://www.gnu.org/software/grep/manual/grep.html"
      },
      {
        "number": 94,
        "category": "GNUとUnixのコマンド",
        "prompt": "保管済みのtarアーカイブから、展開せずに収録ファイル名を確認する操作を選ぶ。",
        "choices": [
          "-c",
          "-r",
          "-t",
          "-x"
        ],
        "correct": 2,
        "reasons": [
          "新しいアーカイブを作る。",
          "既存のアーカイブに項目を追加する。",
          "アーカイブの目録を表示する。",
          "内容を取り出す操作である。"
        ],
        "reference": "https://www.gnu.org/software/tar/manual/tar.html"
      },
      {
        "number": 95,
        "category": "GNUとUnixのコマンド",
        "prompt": "viで編集中のメモを保存し、同じ画面で編集を続けたい。通常モードから使うコマンドはどれか。",
        "choices": [
          ":w",
          ":wq",
          ":q",
          ":set number"
        ],
        "correct": 0,
        "reasons": [
          "現在の内容を書き込んで編集を続ける。",
          "書き込み後に終了する。",
          "終了を要求し、変更を保存しない。",
          "行番号の表示を有効にする。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      },
      {
        "number": 96,
        "category": "デバイスとファイルシステム",
        "prompt": "保守担当者がext4のラベルだけを読み取りたい。引数に対象デバイスだけを指定した場合にラベルを表示する専用ツールはどれか。",
        "choices": [
          "e2fsck",
          "resize2fs",
          "mke2fs",
          "e2label"
        ],
        "correct": 3,
        "reasons": [
          "ファイルシステムの整合性を調べる。",
          "ファイルシステムのサイズを調整する。",
          "ファイルシステムを作成する。",
          "新しいラベルを指定しなければ現在値を表示する。"
        ],
        "reference": "https://man7.org/linux/man-pages/man8/e2label.8.html"
      },
      {
        "number": 97,
        "category": "デバイスとファイルシステム",
        "prompt": "マウント設定表で、起動時のfsckによる検査順序を管理する欄を確認したい。/etc/fstabのどの欄か。",
        "choices": [
          "第4フィールド",
          "第3フィールド",
          "第6フィールド",
          "第5フィールド"
        ],
        "correct": 2,
        "reasons": [
          "マウントオプションを並べる。",
          "ファイルシステムの種類を指定する。",
          "検査の順番を示すpass番号を置く。",
          "dump用の値を置く。"
        ],
        "reference": "https://man7.org/linux/man-pages/man5/fstab.5.html"
      },
      {
        "number": 98,
        "category": "デバイスとファイルシステム",
        "prompt": "資料のシンボリックリンクが相対パスを記録している。リンクを開くとき、そのパスの起点になる場所はどこか。",
        "choices": [
          "リンクが置かれたディレクトリ",
          "利用者のホーム",
          "作成時の作業ディレクトリ",
          "常にルートディレクトリ"
        ],
        "correct": 0,
        "reasons": [
          "リンクを含むディレクトリから参照先をたどる。",
          "利用者ごとに解決の起点は変わらない。",
          "作成時の作業場所は保存されない。",
          "ルートから始めるのは絶対パスの場合である。"
        ],
        "reference": "https://man7.org/linux/man-pages/man7/symlink.7.html"
      },
      {
        "number": 99,
        "category": "デバイスとファイルシステム",
        "prompt": "共同管理する資料の所有者はそのままに、所有グループを変更する専用コマンドを選ぶ。",
        "choices": [
          "chmod",
          "umask",
          "groups",
          "chgrp"
        ],
        "correct": 3,
        "reasons": [
          "権限ビットを変更する。",
          "新規作成時の権限を制限する。",
          "ユーザーの所属グループを表示する。",
          "ファイルの所有グループを変更する。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/coreutils.html"
      },
      {
        "number": 100,
        "category": "デバイスとファイルシステム",
        "prompt": "FHSに沿い、複数のマシンで共有できる、CPUの種類に依存しない読み取り専用の辞書データを配布パッケージに含める。標準的な配置先はどれか。",
        "choices": [
          "/boot",
          "/usr/share",
          "/var/log",
          "/run"
        ],
        "correct": 1,
        "reasons": [
          "起動に必要なファイルを置く。",
          "アーキテクチャに依存しない読み取り専用データを置く。",
          "運用中に増えるログを置く。",
          "起動中の一時的な状態を置く。"
        ],
        "reference": "https://www.lpi.org/our-certifications/exam-101-102-objectives/"
      }
    ]
  }
};
