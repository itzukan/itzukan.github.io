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
      }
    ]
  }
};
