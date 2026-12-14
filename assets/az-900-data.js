(() => {
  const guide = 'https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900';
  const cloud = 'クラウドの概念';
  const services = 'Azure のアーキテクチャとサービス';
  const governance = 'Azure の管理とガバナンス';
  window.itzukanIpaEditions = {
    1: { questions: [
      {
        number: 1, category: cloud, correct: 1,
        prompt: '町の図書館が自作の予約サイトを公開します。アプリのコードは自館で保守し、OSや実行環境の保守はクラウド事業者に任せたい場合、どのサービスモデルが合いますか？',
        choices: ['IaaS', 'PaaS', 'SaaS'],
        reasons: ['仮想マシンなどの基盤を借り、ゲストOSや実行環境は利用者が管理します。', '実行基盤の管理を事業者に任せ、利用者はアプリとデータを管理します。', '提供済みのアプリケーションを利用する形です。自作コードの公開基盤を借りるケースとは用途が異なります。'],
        reference: guide
      },
      {
        number: 2, category: cloud, correct: 2,
        prompt: 'イベントの申し込みが始まった時間だけ処理能力を増やし、申し込みが落ち着いたら減らしたいとき、役立つクラウドの特性はどれですか？',
        choices: ['ガバナンス', '高可用性', '弾力性'],
        reasons: ['組織のルールに沿って利用や構成を管理する考え方です。', '障害などが起きてもサービスを利用できるようにする性質です。', '需要に応じてリソースを増減できるため、一時的な負荷に対応できます。'],
        reference: guide
      },
      {
        number: 3, category: services, correct: 0,
        prompt: '同じ Azure リージョンの中で、別の電源やネットワークを備えた場所へアプリを分散したい場合、どの単位を使いますか？',
        choices: ['可用性ゾーン', 'リソース グループ', '管理グループ'],
        reasons: ['可用性ゾーンはリージョン内で電源、冷却、ネットワークなどを分離した場所です。', 'リソースをまとめて管理する論理的な単位です。', '複数のサブスクリプションをまとめ、ガバナンスを適用する単位です。'],
        reference: guide
      },
      {
        number: 4, category: services, correct: 1,
        prompt: '商品写真を画像ファイルのまま大量に保存し、各ファイルを個別に参照したいとき、Azure Storage のどのサービスが適していますか？',
        choices: ['Azure Queue Storage', 'Azure Blob Storage', 'Azure Table Storage'],
        reasons: ['アプリ間で処理待ちのメッセージを受け渡すサービスです。', '画像などの非構造化データをオブジェクトとして保存できます。', 'キーで参照する構造化データを保存するサービスです。'],
        reference: guide
      },
      {
        number: 5, category: governance, correct: 2,
        prompt: '会社が許可したリージョンにだけ Azure リソースを作れるようにし、対象外のリージョンへの新規作成を拒否したい場合、何を使いますか？',
        choices: ['Azure リソース ロック', 'Azure Advisor', 'Azure Policy'],
        reasons: ['リソースの削除や変更を防ぐ仕組みです。作成先の地域を条件として判定する用途には Azure Policy を使います。', '構成や運用を改善する推奨事項を示すサービスです。', '許可リージョンを規則で設定し、規則に合わない作成を拒否できます。'],
        reference: guide
      },
      {
        number: 6, category: cloud, correct: 1,
        prompt: '会社がメールを SaaS として契約しました。クラウド事業者がサービスの基盤を管理していても、利用企業に残る責任はどれですか？',
        choices: ['サービスを動かす物理サーバーの交換', '退職した社員のアカウントを無効にする', 'サービス側のゲスト OS にパッチを適用する'],
        reasons: ['SaaS ではサービスの物理インフラをクラウド事業者が管理します。', '自社ユーザーのアカウントやアクセス権の管理は、SaaS でも利用企業に残ります。', 'SaaS ではサービスを提供する OS を利用企業が直接保守する必要はありません。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility'
      },
      {
        number: 7, category: services, correct: 2,
        prompt: '同じ Azure リージョンに、アドレス範囲の重ならない仮想ネットワークが2つあります。公開 IP を介さず、両者の仮想マシンをプライベート IP で直接通信できるようにする仕組みはどれですか？',
        choices: ['Azure DNS パブリック ゾーン', 'Azure Load Balancer', '仮想ネットワーク ピアリング'],
        reasons: ['パブリック DNS は名前解決を提供しますが、2つの仮想ネットワーク間の経路は作りません。', 'ロード バランサーは通信をバックエンドに分散します。仮想ネットワーク同士を接続するための機能ではありません。', 'ピアリングで仮想ネットワークを接続すると、Microsoft のバックボーンを通り、プライベート IP で通信できます。通信にはネットワークのセキュリティ規則も適用されます。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/virtual-network/virtual-network-peering-overview'
      },
      {
        number: 8, category: services, correct: 0,
        prompt: '監査担当者に、特定のリソース グループ内の Azure リソースの構成だけを見せたいとします。変更を許可しない Azure RBAC の組み込みロールはどれですか？',
        choices: ['閲覧者（Reader）', '共同作成者（Contributor）', '所有者（Owner）'],
        reasons: ['閲覧者は、そのロールが割り当てられた範囲のリソースを表示できますが、変更はできません。アプリ内やストレージ内のデータを読む権限とは別です。', '共同作成者はリソースを作成・管理できるため、読み取りだけの監査には権限が広すぎます。', '所有者はリソースの管理に加えてアクセス権の割り当ても行えるため、この目的には権限が広すぎます。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/role-based-access-control/built-in-roles/general#reader'
      },
      {
        number: 9, category: governance, correct: 1,
        prompt: 'Azure の毎月の利用額が予算の80％に達したときに、運用担当者へ通知したいとします。予算としきい値通知を設定する機能はどれですか？',
        choices: ['Azure Pricing Calculator', 'Azure Cost Management の予算', 'Azure リソース ロック'],
        reasons: ['料金計算ツールは構成や利用量を入力して費用を見積もるものです。実際の請求対象額を予算に対して監視する機能とは別です。', '予算を作成して実績額のしきい値を設定すると、条件を満たしたときに通知できます。予算は通知の仕組みで、設定だけでリソースを自動停止するわけではありません。', 'リソース ロックは変更や削除を防ぐ機能で、料金を監視する機能ではありません。'],
        reference: 'https://learn.microsoft.com/ja-jp/azure/cost-management/tutorial-acm-create-budgets'
      }
    ] }
  };
})();
