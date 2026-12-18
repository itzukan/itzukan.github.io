window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "1.03.2 ファイル管理",
        "prompt": "作業ディレクトリにある議事録のファイル名だけを変更したい。変更先の名前は未使用で、元の名前は残さず、内容も変更しない。どのコマンドが適切か。",
        "choices": [
          "cp",
          "mv",
          "ln",
          "touch"
        ],
        "correct": 1,
        "reasons": [
          "コピーを作るため元の名前が残る。",
          "同一ディレクトリ内で別名に移すと内容を保って名前を変更できる。",
          "別の名前で参照できるリンクを追加するため元の名前も残る。",
          "タイムスタンプの更新や空ファイルの作成に使い、名前は変更しない。"
        ],
        "reference": "https://www.gnu.org/software/coreutils/manual/html_node/mv-invocation.html"
      },
      {
        "number": 2,
        "category": "1.02.2 プロセス管理",
        "prompt": "集計中のPCが重い。プロセスごとのCPU使用率を、画面が自動更新される標準の対話表示で追いたい。どれを使うか。",
        "choices": [
          "ps",
          "pstree",
          "uptime",
          "top"
        ],
        "correct": 3,
        "reasons": [
          "単独では実行時点のプロセス情報を表示する。",
          "プロセスの親子関係を木構造で示す。",
          "稼働時間やシステム全体の負荷平均を示す。",
          "プロセスごとの資源使用状況を定期的に更新する。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 3,
        "category": "1.04.3 出力の振り分け",
        "prompt": "日次集計の標準出力を画面で読みながら、同じ内容をファイルにも残したい。パイプで受けた内容をファイルと標準出力の両方に送るコマンドはどれか。",
        "choices": [
          "tee",
          "wc",
          "sort",
          "head"
        ],
        "correct": 0,
        "reasons": [
          "標準入力を指定ファイルと標準出力に複製する。",
          "文字数や行数などを集計する。",
          "入力行を並べ替える。",
          "入力の先頭部分を取り出す。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 4,
        "category": "1.05.1 Debian系パッケージ管理",
        "prompt": "Debian系の端末で、次のインストールに備えてリポジトリからパッケージ一覧だけを更新したい。導入済みソフトはまだ更新しない。どれを選ぶか。",
        "choices": [
          "apt upgrade",
          "apt search",
          "apt update",
          "dpkg -l"
        ],
        "correct": 2,
        "reasons": [
          "導入済みパッケージの更新を行う。",
          "手元のパッケージ情報から条件に合うものを探す。",
          "利用できるパッケージの情報を取得する。",
          "ローカルのパッケージの状態を一覧にする。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 5,
        "category": "1.06.3 マウント",
        "prompt": "社内サーバーの追加ディスクを、起動のたびに同じ場所へ自動マウントしたい。ファイルシステムの識別子とマウント先の組を記載する標準ファイルはどれか。",
        "choices": [
          "/etc/fstab",
          "/etc/hosts",
          "/etc/passwd",
          "/proc/mounts"
        ],
        "correct": 0,
        "reasons": [
          "マウント対象と場所、種類、オプションなどを定義する。",
          "ホスト名とIPアドレスの対応を記す。",
          "利用者の基本情報を記す。",
          "現在のマウント状況をカーネルが示す。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 6,
        "category": "1.07.1 OSSライセンス",
        "prompt": "チームで配布するアプリにオープンソースの部品を加えたい。改変した部品を含めて再配布する際の条件を判断するには、まず何を調べるか。",
        "choices": [
          "ダウンロード時の価格",
          "採用する版に適用されるライセンスの条文",
          "開発に使われた言語",
          "リポジトリの公開日"
        ],
        "correct": 1,
        "reasons": [
          "無償で入手できても再配布の条件までは分からない。",
          "著作権表示やソースコード提供などの条件はライセンスにより異なる。",
          "同じ言語でも異なるライセンスの部品がある。",
          "日付だけでは適用される許諾条件は分からない。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 7,
        "category": "1.01.3 デスクトップ環境",
        "prompt": "Waylandを使うLinuxデスクトップに移行した。X11向けに作られた既存の帳票アプリを、Waylandのセッションを維持したまま表示するための互換機能はどれか。",
        "choices": [
          "GDM",
          "KDE Plasma",
          "XWayland",
          "SDDM"
        ],
        "correct": 2,
        "reasons": [
          "グラフィカルなログインを管理するディスプレイマネージャーである。",
          "デスクトップ環境の名称であり、X11互換機能自体の名前ではない。",
          "Wayland環境でXサーバーとして動作し、X11アプリのウィンドウを表示できる。",
          "ログイン画面やセッション選択を提供するディスプレイマネージャーである。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 8,
        "category": "1.02.1 ブートプロセス",
        "prompt": "systemdを使う端末で、次回の通常起動時に既定となるターゲットの名前を設定変更なしで確認したい。どれを使うか。",
        "choices": [
          "systemctl is-active",
          "systemctl is-enabled",
          "systemctl list-timers",
          "systemctl get-default"
        ],
        "correct": 3,
        "reasons": [
          "指定したユニットが現在活動中かを調べる。",
          "指定したユニットの有効化状態を調べる。",
          "タイマーの実行予定を一覧表示する。",
          "既定の起動先を示すdefault.targetの参照先を表示する。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 9,
        "category": "1.03.3 リンク",
        "prompt": "同一ファイルシステム内の通常ファイルに別名を付けたい。元の名前を変更しても別名から同じinodeを参照でき、編集結果も共有できる方法はどれか。",
        "choices": [
          "ハードリンクを作る",
          "元のパスへのシンボリックリンクを作る",
          "ファイルをコピーする",
          "アーカイブに格納する"
        ],
        "correct": 0,
        "reasons": [
          "別のディレクトリエントリから同じinodeを直接参照する。",
          "パスで参照するので元の名前を変えると参照先が見つからなくなる。",
          "別のinodeを持つ独立したファイルになり編集は共有されない。",
          "格納時点の内容を保存するので以後の変更は反映されない。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 10,
        "category": "1.04.2 テキスト処理",
        "prompt": "日報の各行に部署名が一つずつ並ぶ。同じ部署名が離れた行にも現れるとき、部署名の一覧を並べ替えて重複を一つにまとめる処理はどれか。",
        "choices": [
          "uniq | sort",
          "sort | wc -l",
          "sort | uniq",
          "sort | head"
        ],
        "correct": 2,
        "reasons": [
          "先に隣り合う重複だけを除くので、離れていた重複は残る。",
          "行数を出力するため部署名の一覧を得られない。",
          "先に同じ行を隣接させるので、各部署名を一行ずつ残せる。",
          "先頭部分だけを取り出すため重複も残り得る。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 11,
        "category": "1.05.2 RPM系パッケージ管理",
        "prompt": "RPM系端末で新しいツールを導入する。設定済みのリポジトリから不足する依存パッケージも取得して導入するための高水準の管理ツールはどれか。",
        "choices": [
          "rpm",
          "dnf",
          "dpkg",
          "tar"
        ],
        "correct": 1,
        "reasons": [
          "個別のRPMを扱い依存関係は検査するが、不足分をリポジトリから自動取得しない。",
          "リポジトリの情報を基に依存関係を解決し必要なパッケージを取得する。",
          "Debian形式のパッケージを扱う。",
          "複数ファイルをまとめたり展開したりするが依存関係は解決しない。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      },
      {
        "number": 12,
        "category": "1.06.1 ハードウェア",
        "prompt": "増設したPCI Express接続のネットワークカードについて、OSが認識したPCI機器の一覧で製造元と機種を照合したい。どれを使うか。",
        "choices": [
          "lsusb",
          "lsblk",
          "lscpu",
          "lspci"
        ],
        "correct": 3,
        "reasons": [
          "USBバス上の機器を列挙する。",
          "ディスクなどのブロックデバイスを列挙する。",
          "CPUの構成やアーキテクチャを表示する。",
          "PCIバス上の機器と識別情報を表示できる。"
        ],
        "reference": "https://linuc.org/linuc1/range/101.html"
      }
    ]
  }
};
