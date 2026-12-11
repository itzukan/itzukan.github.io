window.itzukanFeIpaEditions = {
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
      }
    ]
  }
};
