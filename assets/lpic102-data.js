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
      }
    ]
  }
};
