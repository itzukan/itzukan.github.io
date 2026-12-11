window.itzukanFeIpaEditions = {
  "7": {
    "booklet": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_b_qs.pdf",
    "answer": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_b_ans.pdf",
    "questions": [
      {
        "number": 1,
        "page": 4,
        "correct": 5,
        "field": "technology",
        "category": "繰返し",
        "prompt": "nからmまでに含まれる4の倍数を数えます。mはnより10以上大きい正の整数です。最初の倍数を探す範囲 a と、その後の繰返し b は？",
        "code": "先頭 ← n\nfor (a)\n  if (先頭 mod 4 = 0)\n    繰返しを終了\n  endif\n  先頭 ← 先頭 + 1\nendfor\n個数 ← 0\nfor (b)\n  個数 ← 個数 + 1\nendfor",
        "choices": [
          "a: 最大2回 ／ b: nから先頭の値ずつ増やす",
          "a: 最大2回 ／ b: 先頭から1ずつ増やす",
          "a: 最大2回 ／ b: 先頭から4ずつ増やす",
          "a: 最大3回 ／ b: nから先頭の値ずつ増やす",
          "a: 最大3回 ／ b: 先頭から1ずつ増やす",
          "a: 最大3回 ／ b: 先頭から4ずつ増やす"
        ],
        "reasons": [
          "nが4の倍数の次の数なら、2回の加算では次の倍数に届きません。bもnから始めています。",
          "2回の加算では足りない場合があり、1ずつ進むと倍数以外も数えます。",
          "間隔4は合っていますが、例えばn=5なら、先頭は2回の加算で7にしか届きません。",
          "先頭の探し方は合っていますが、bはnから始めず、間隔は4にします。",
          "最初の倍数の次に1だけ足しても、次の倍数にはなりません。",
          "最初の倍数までは0〜3回の加算で届きます。そこからmを超えない範囲で4ずつ増やすと、倍数だけを数えられます。"
        ],
        "topic": "繰返し処理の進み方",
        "url": "/materials/fe-b/loop-sum/"
      },
      {
        "number": 2,
        "page": 6,
        "correct": 0,
        "field": "technology",
        "category": "繰返し",
        "prompt": "1円・5円・10円硬貨で、10円より大きい金額 n をぴったり作る組合せを数えます。10円硬貨の枚数ごとに残額を調べるとき、繰返し条件は？",
        "code": "合計 ← 0\n残額 ← n\nwhile (［空欄］)\n  合計 ← 合計 + (残額 ÷ 5 の商) + 1\n  残額 ← 残額 − 10\nendwhile\nreturn 合計",
        "choices": [
          "残額 ≧ 0",
          "残額 ≧ 5",
          "残額 ≧ 10",
          "残額 ＞ 0",
          "残額 ＞ 5",
          "残額 ＞ 10"
        ],
        "reasons": [
          "残額が0でも、1円硬貨と5円硬貨をどちらも使わない1通りがあります。負になった時点で終了します。",
          "残額が0〜4円のとき、5円硬貨を使わない組合せを落とします。",
          "残額が10円未満でも、1円・5円硬貨でちょうど払える場合があります。",
          "残額0の、10円硬貨だけで払う組合せを落とします。",
          "残額5円のときの2通りも数えられません。",
          "残額10円のとき、10円硬貨を追加せず1円・5円硬貨で払う組合せも数えられません。"
        ]
      }
    ]
  },
  "8": {
    "booklet": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_qs.pdf",
    "answer": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_ans.pdf",
    "questions": [
      {
        "number": 1,
        "page": 4,
        "correct": 3,
        "category": "配列",
        "prompt": "配列の末尾を先頭に移し、残りを1つずつ右へずらします。上書きで値を失わないために、ループの i をどの順で動かしますか？ 添字は1からです。",
        "code": "末尾 ← data[n]\nfor (i を ［空欄］)\n  data[i] ← data[i − 1]\nendfor\ndata[1] ← 末尾",
        "choices": [
          "2から n−1 まで増やす",
          "2から n まで増やす",
          "n−1 から2まで減らす",
          "nから2まで減らす"
        ],
        "reasons": [
          "末尾を更新せず、さらに先頭側から元の値を上書きします。",
          "data[2] を先に更新するため、次に data[3] にコピーすると元の data[2] が失われています。",
          "末尾の移動先 data[n] に、元の data[n−1] が入りません。",
          "末尾から逆順に更新すると、コピー元はまだ上書きされていません。最後に保存した末尾を先頭に置きます。"
        ],
        "topic": "配列の要素を移動する順番",
        "url": "/materials/fe-b/array-move-zeroes/",
        "field": "technology"
      },
      {
        "number": 2,
        "page": 5,
        "correct": 5,
        "category": "ビット演算",
        "prompt": "8ビットの x に足すと 0 になる値を求めます。桁あふれは捨てます。次の処理の空欄に入る式は？ AND・OR・XOR はビット単位です。",
        "code": "y ← ［空欄］\ny ← y + 00000001\nreturn y",
        "choices": [
          "x AND 01111111",
          "x AND 11111111",
          "x OR 01111111",
          "x OR 11111111",
          "x XOR 01111111",
          "x XOR 11111111"
        ],
        "reasons": [
          "最上位を0にしますが、ほかのビットは反転しません。",
          "すべてのビットを元のまま残します。",
          "下位7ビットを1に固定するので、元の値に応じた反転になりません。",
          "常に11111111になり、1を足した結果も常に0です。",
          "下位7ビットだけを反転し、最上位を反転しません。",
          "全ビットを反転すると x との和は11111111です。さらに1を足すと下位8ビットは0になります。"
        ],
        "topic": "2の補数",
        "url": "/materials/fe/twos-complement/",
        "field": "technology"
      },
      {
        "number": 3,
        "page": 6,
        "correct": 0,
        "category": "再帰",
        "prompt": "第1項と第2項を1とし、第 i 項は「2つ前の2倍＋1つ前」です。長さ3の配列で同じ値を求めるとき、空欄はどれですか？ 添字は1からです。",
        "code": "data ← {1, 1, 1}\nfor (i を3から n まで増やす)\n  data[1] ← data[2]\n  data[2] ← data[3]\n  data[3] ← ［空欄］\nendfor\nreturn data[3]",
        "choices": [
          "2 × data[1] ＋ data[2]",
          "2 × data[2] ＋ data[1]",
          "2 × data[i−1] ＋ data[i−2]",
          "2 × data[i−2] ＋ data[i−1]",
          "data[3] ＋ 2 × data[1] ＋ data[2]",
          "data[3] ＋ 2 × data[2] ＋ data[1]",
          "data[3] ＋ 2 × data[i−1] ＋ data[i−2]",
          "data[3] ＋ 2 × data[i−2] ＋ data[i−1]"
        ],
        "reasons": [
          "左にずらした後、data[1] が2つ前で、data[2] が1つ前です。",
          "1つ前を2倍しています。",
          "iが5以上になると3要素の配列の範囲外を参照します。",
          "iが5以上になると3要素の配列の範囲外を参照します。",
          "更新前の data[3] を余分に足しています。",
          "係数が逆で、さらに data[3] を余分に足しています。",
          "範囲外を参照するうえ、data[3] を余分に足しています。",
          "範囲外を参照するうえ、data[3] を余分に足しています。"
        ],
        "topic": "再帰呼び出しの順番",
        "url": "/materials/fe-b/recursive-product/",
        "field": "technology"
      },
      {
        "number": 4,
        "page": 8,
        "correct": 3,
        "field": "technology",
        "category": "リスト",
        "prompt": "配列 next の値を使って単方向リストをたどり、先頭から順に出力します。添字は1からです。a と b の組み合わせは？",
        "code": "data ← {10, 30, 20, 40, 未定義}\nnext ← {3, 4, 2, 未定義, 未定義}\np ← 1\nfor (i を1から dataの要素数まで増やす)\n  出力配列に data[p] を追加\n  if (a が未定義)\n    繰返しを終了\n  endif\n  p ← b\nendfor",
        "choices": [
          "a = data[p] ／ b = i",
          "a = data[p] ／ b = next[p]",
          "a = next[p] ／ b = i",
          "a = next[p] ／ b = next[p]"
        ],
        "reasons": [
          "格納値を調べても末尾は分かりません。iは単なる繰返し回数です。",
          "移動先は正しいですが、末尾の data[4] は40なので、格納値を見ても終了できません。",
          "末尾の判定は正しいですが、添字を i にしてもリストの順にはたどれません。",
          "next[p] が未定義なら末尾です。それ以外は next[p] に移るので添字は 1→3→2→4、出力は 10→20→30→40 になります。"
        ]
      },
      {
        "number": 5,
        "page": 10,
        "correct": 1,
        "field": "technology",
        "category": "配列",
        "prompt": "色の配列を、該当する色の位置だけが1になる配列に変換します。例えば［赤, 緑, 赤］は［［1,0］,［0,1］,［1,0］］になります。空欄 a と b は？ 添字は1からです。",
        "code": "一覧 ← 空の配列\nfor (i を色の配列の全添字で進める)\n  if (色[i] が一覧にない)\n    一覧の末尾に a を追加\n  endif\nendfor\nfor (j を色の配列の全添字で進める)\n  行 ← 空の配列\n  for (k を一覧の全添字で進める)\n    if (b)\n      行に1を追加\n    else\n      行に0を追加\n    endif\n  endfor\n  結果に行を追加\nendfor",
        "choices": [
          "a = 色[i] ／ b = 色の配列に一覧[k]が含まれる",
          "a = 色[i] ／ b = 色[j]と一覧[k]が等しい",
          "a = 未定義 ／ b = 色の配列に一覧[k]が含まれる",
          "a = 未定義 ／ b = 色[j]と一覧[k]が等しい"
        ],
        "reasons": [
          "一覧を正しく作れますが、一覧の色はどれも入力に含まれます。この条件では1が並びます。",
          "初出の色だけを一覧に追加し、行ごとに現在の色と一覧の各色を比べます。一致する位置だけ1になります。",
          "未定義を追加すると色の種類を記録できません。条件も特定の行に対応していません。",
          "比較条件は正しいですが、未定義を追加した一覧に本来の色が入っていません。"
        ]
      }
    ]
  }
};
