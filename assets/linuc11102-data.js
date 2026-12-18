window.itzukanIpaEditions = {
  "1": {
    "questions": [
      {
        "number": 1,
        "category": "1.08.2 シェルスクリプト",
        "prompt": "月曜から金曜までの5個のファイル名をリストにしてある。シェルスクリプトで各要素を順に変数へ受け取り、同じ集計処理を行いたい。リストの反復を直接表す構文はどれか。",
        "choices": [
          "if",
          "case",
          "for",
          "trap"
        ],
        "correct": 2,
        "reasons": [
          "条件の成否で処理を選ぶ。",
          "値が一致するパターンに応じて処理を選ぶ。",
          "リストの各要素を変数に割り当てて処理を繰り返す。",
          "シグナルの受信時などに行う処理を登録する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 2,
        "category": "1.09.3 ネットワークの問題解決",
        "prompt": "社内サービスの移転後、DNSサーバーが返すIPv4アドレスを確認したい。レコード種別にAを指定してDNS応答の詳細を調べられるものはどれか。",
        "choices": [
          "dig",
          "ping",
          "ss",
          "ip route"
        ],
        "correct": 0,
        "reasons": [
          "指定した種類のDNSレコードを問い合わせて応答を表示する。",
          "主に相手との到達性を確認する。",
          "端末のソケットの状態を表示する。",
          "端末の経路情報を扱う。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 3,
        "category": "1.10.1 アカウント管理",
        "prompt": "ローカル利用者のログインシェルとホームディレクトリを台帳と照合したい。両方の項目が同じ利用者の行に記録されているファイルはどれか。",
        "choices": [
          "/etc/group",
          "/etc/shadow",
          "/etc/shells",
          "/etc/passwd"
        ],
        "correct": 3,
        "reasons": [
          "グループ名や所属メンバーを扱う。",
          "パスワードの有効期限などの認証情報を扱う。",
          "ログインシェルとして使えるパスを列挙する。",
          "利用者の基本情報としてホームとシェルの欄を持つ。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 4,
        "category": "1.11.2 システムログ",
        "prompt": "再起動後にサービスの動作を点検する。systemdのジャーナルから、今回の起動に属する記録に絞って時系列で読みたい。どれを選ぶか。",
        "choices": [
          "journalctl -b -1",
          "journalctl -b",
          "journalctl --list-boots",
          "systemctl list-units"
        ],
        "correct": 1,
        "reasons": [
          "一つ前の起動の記録を選ぶ。",
          "起動の指定を省略した-bは現在の起動の記録を選ぶ。",
          "記録が残っている起動の一覧を表示する。",
          "ユニットの状態を一覧にする。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 5,
        "category": "1.12.1 ローカルセキュリティ",
        "prompt": "運用担当者に許可した保守作業をsudoで管理している。管理者が権限定義を編集し、保存時に構文も検査したい。専用ツールはどれか。",
        "choices": [
          "passwd",
          "chsh",
          "chgrp",
          "visudo"
        ],
        "correct": 3,
        "reasons": [
          "利用者のパスワードなどを管理する。",
          "利用者のログインシェルを変更する。",
          "ファイルなどの所有グループを変更する。",
          "sudoersの編集を排他制御し構文も検査する。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      },
      {
        "number": 6,
        "category": "1.13.2 クラウド環境の基礎",
        "prompt": "クラウド上のLinux仮想マシンを毎晩作り直す。ローカルの一時ディスクは仮想マシン削除時に消える契約である。翌日も必要な集計結果をどこへ保存するか。",
        "choices": [
          "一時ディスク上の別ディレクトリ",
          "一時ディスクに保存した圧縮ファイル",
          "仮想マシンの削除後も残る独立した永続ストレージ",
          "仮想マシンのメモリ上のファイルシステム"
        ],
        "correct": 2,
        "reasons": [
          "同じディスクが消えるので場所を変えても残らない。",
          "圧縮してもディスクの保持条件は変わらない。",
          "仮想マシンと保存先の寿命を分けて結果を引き継げる。",
          "メモリの内容は仮想マシンの終了を越えて残らない。"
        ],
        "reference": "https://linuc.org/linuc1/range/102.html"
      }
    ]
  }
};
