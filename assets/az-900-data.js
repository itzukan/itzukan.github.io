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
      }
    ] }
  };
})();
