"""Generate related lesson cards in individual pages for GitHub Pages."""

from html import escape
from html.parser import HTMLParser
from pathlib import Path
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
STYLE = '  <link rel="stylesheet" href="/assets/related-materials.css">'
START = '<!-- related-materials:start -->'
END = '<!-- related-materials:end -->'
MANUAL = 'topics/browser-cookie'

# Order similar lessons next to each other. Use full paths for cross-topic links.
GROUPS = {
    'HTTPキャッシュと配信': '''
        topics/cache-stale-screen topics/cdn-delivery network/cdn-cache
        network/round-robin topics/single-point-of-failure fe/cache-hit
    ''',
    'IP・DNS・接続': '''
        it-passport/dhcp-dns topics/fqdn-host-domain topics/private-dns
        fe/subnet-mask network/port-number network/firewall topics/network-boundary
    ''',
    '社内ネットワーク': '''
        topics/network-boundary topics/forward-proxy telework/vpn-youtube
        network/remote-desktop topics/bastion-session-manager
    ''',
    '回線・容量': '''
        telework/room-wifi telework/meeting-audio topics/mbps-and-megabytes
        topics/mb-and-mib topics/compression-formats
    ''',
    '認証とセッション': '''
        topics/browser-cookie topics/jwt-and-session fe-b-security/session-revoke
        topics/opaque-login it-passport/two-factor-auth
        telework/unexpected-approval fe-b-security/unexpected-mfa fe-b-security/suspicious-sign-in
    ''',
    'TLSとWebの安全': '''
        topics/public-wifi-and-https topics/https-and-fake-sites
        fe-b-security/certificate-warning topics/mutual-tls topics/certificate-bound-token
    ''',
    '認証と認可': '''
        topics/authentication-boundary topics/identity-provider topics/sso-saml-oauth
        topics/oauth-and-oidc topics/oidc-vs-saml topics/api-authentication api-key
        topics/api-keys-vs-iam-roles fe-b-security/exposed-api-key
    ''',
    'クラウドの認証': '''
        topics/api-keys-vs-iam-roles topics/aws-sts topics/iam-sts-sigv4
        topics/iam-roles-anywhere topics/bastion-session-manager
    ''',
    'クラウドの接続と保護': '''
        topics/private-dns topics/privatelink topics/s3-endpoint-types
        topics/s3-encryption-keys it-passport/hash-vs-encryption fe-b-security/download-integrity
    ''',
    'AWS実行環境': '''
        topics/lambda-or-containers topics/aws-ecs-eks topics/when-to-use-eks
        topics/aws-cross-region topics/aws-fis topics/single-point-of-failure
    ''',
    'Web API設計': '''
        topics/openapi topics/rest-graphql-grpc topics/protocol-buffers
        topics/sync-and-async-api topics/idempotency topics/exponential-backoff
    ''',
    '非同期連携': '''
        topics/sync-and-async-api topics/sqs-and-kinesis topics/kafka-rabbitmq-sqs
        topics/kinesis-and-firehose topics/idempotency topics/exponential-backoff
    ''',
    'ログ・監視': '''
        fe-b-security/log-timezones fe-b-security/log-export-hold
        fe-b-security/shared-admin-audit topics/detect-unusual-admin
        topics/correlation-id topics/opentelemetry topics/prevent-detect-recover
    ''',
    'テーブルとSQL': '''
        it-passport/primary-foreign-key it-passport/normalization fe/left-join
        sql/index-search-update topics/optimistic-concurrency-control topics/database-split
    ''',
    '分析基盤': '''
        topics/database-split topics/zero-copy-data topics/database-catalog
        topics/parquet-csv topics/snowflake-warehouse topics/redshift-snowflake-databricks
    ''',
    '生成AIとデータ': '''
        topics/corporate-ai-data topics/tenant-data-boundary topics/ontology
        topics/graph-rag topics/rag-fine-tuning topics/rag-and-tools
    ''',
    '開発の要件・設計': '''
        topics/as-is-to-be-gap topics/mvp topics/pm-pdm-pmo topics/internal-it-engineer
        topics/service-ownership-boundary topics/acceptance-criteria topics/ut-it-st-uat
        topics/feature-flag topics/spec-driven-development topics/architecture-decision-record
        topics/mermaid-diagrams
    ''',
    'AIと運用の手順': '''
        topics/spec-driven-development topics/agents-md-and-skills topics/runbook-and-skills
        topics/loop-engineering topics/acceptance-criteria
    ''',
    'PCとプログラム': '''
        it-passport/cpu-memory-storage topics/cpu-and-gpu topics/rust-python
        fe/bit-operations fe/cache-hit
    ''',
    '運用と可用性': '''
        it-passport/sla fe/availability-mtbf-mttr topics/single-point-of-failure
        it-passport/incident-problem topics/prevent-detect-recover
        it-passport/bcp it-passport/change-release-management it-passport/system-audit
    ''',
    '経営・計画': '''
        it-passport/swot it-passport/kgi-kpi it-passport/break-even
        it-passport/project-schedule topics/as-is-to-be-gap it-passport/ppm
    ''',
    '調達・開発・可用性': '''
        topics/acceptance-criteria topics/mvp topics/single-point-of-failure
        it-passport/rfi-rfp it-passport/waterfall-agile it-passport/raid-0-1
    ''',
    '検索とデータ構造': '''
        fe-b/first-match fe/binary-search fe-b/binary-boundary fe-b/insertion-position
        fe/stack-queue fe-b/stack-top fe-b/circular-queue fe/breadth-first-search
    ''',
    '配列を数える': '''
        fe-b/loop-sum fe-b/count-matches fe-b/sentinel-sum fe-b/adjacent-rise
        fe-b/longest-streak fe-b/array-frequency fe-b/nested-pairs
    ''',
    '配列・最大値': '''
        fe-b/scan-max fe-b/first-match fe-b/last-maximum fe-b/longest-streak
    ''',
    '配列を書き換える': '''
        fe-b/array-swap fe-b/reverse-copy fe-b/shift-right fe-b/filter-copy
        fe-b/merge-heads fe-b/select-first fe-b/bubble-pass
    ''',
    '累計と二次元配列': '''
        fe-b/prefix-total fe-b/range-sum fe-b/matrix-row-total fe-b/matrix-transpose
    ''',
    '関数と繰り返し': '''
        fe-b/function-return fe-b/function-in-loop fe-b/recursive-product
        fe-b/while-halving fe-b/gcd-remainder
    ''',
    'アカウントと権限': '''
        fe-b-security/cloud-app-permission fe-b-security/approval-separation
        fe-b-security/temporary-maintenance fe-b-security/offboarding-access
        fe-b-security/session-revoke fe-b-security/shared-admin-audit topics/zero-trust
    ''',
    '被害拡大と復旧': '''
        topics/prevent-detect-recover it-passport/security-cia
        fe-b-security/patch-priority topics/php2shell-defensive-response
        fe-b-security/isolate-device fe-b-security/backup-restore
        fe-b-security/restore-point fe-b-security/protect-backup-access
        fe-b-security/vendor-notice topics/rapid-credential-incident
    ''',
    '社外での判断': '''
        fe-b-security/payment-change fe-b-security/qr-phishing
        topics/https-and-fake-sites fe-b-security/unknown-usb
        fe-b-security/lost-laptop fe-b-security/disposed-device
    ''',
    '共有と持ち出し': '''
        telework/screen-sharing telework/work-files fe-b-security/wrong-recipient
        fe-b-security/share-permissions fe-b-security/public-share-incident
        fe-b-security/redact-document fe-b-security/synthetic-test-data topics/pdf-redaction
    ''',
    'Wi-Fiの利用': '''
        telework/vpn-youtube telework/room-wifi telework/meeting-audio
        topics/public-wifi-and-https fe-b-security/guest-wifi topics/zero-trust
    ''',
    '企業の法務': '''
        it-passport/rfi-rfp it-passport/swot it-passport/security-cia fe-b-security/redact-document
        it-passport/intellectual-property it-passport/personal-data-protection
    ''',
    '離散数学': '''
        fe/bit-operations topics/mb-and-mib
        it-passport/sets-venn it-passport/logic-operations it-passport/base-conversion
    ''',
    '利用者向け画面の設計': '''
        topics/acceptance-criteria topics/as-is-to-be-gap it-passport/personal-data-protection
        it-passport/information-design-accessibility
    ''',
    '確率と統計': '''
        it-passport/sets-venn it-passport/logic-operations it-passport/kgi-kpi it-passport/break-even
        it-passport/probability it-passport/basic-statistics
    ''',
    '利益・損益の計算': 'it-passport/profit-statement it-passport/break-even it-passport/kgi-kpi it-passport/ppm',
    '発注・在庫の基礎': 'it-passport/reorder-point it-passport/break-even it-passport/kgi-kpi it-passport/basic-statistics',
    'データを届けるルール': 'it-passport/tcp-udp network/port-number it-passport/dhcp-dns network/firewall',
    '探索と処理回数': 'fe/time-complexity fe/binary-search fe/breadth-first-search fe/stack-queue fe/hash-table-collision',
    'プロジェクトの進捗と費用': 'fe/earned-value-management it-passport/project-schedule it-passport/profit-statement it-passport/incident-problem',
    'プロジェクトの作業分解': 'fe/wbs fe/earned-value-management it-passport/project-schedule it-passport/incident-problem',
    '注文と顧客の外部結合': 'fe/left-join-count-zero sql/left-join-on-where fe/left-join it-passport/primary-foreign-key sql/index-search-update',
    '予約サイトの要件': 'fe/functional-nonfunctional-requirements topics/acceptance-criteria it-passport/rfi-rfp topics/ut-it-st-uat',
    'marketing-mix-4p': 'it-passport/marketing-mix-4p it-passport/swot it-passport/kgi-kpi it-passport/ppm',
    'project-risk-response': 'it-passport/project-risk-response fe/wbs it-passport/project-schedule it-passport/bcp',
    'internal-control': 'it-passport/internal-control it-passport/system-audit fe-b-security/approval-separation it-passport/incident-problem',
    'saas-paas-iaas': 'it-passport/saas-paas-iaas it-passport/cpu-memory-storage fe-b-security/public-share-incident it-passport/sla',
    'sound-digitization': 'it-passport/sound-digitization it-passport/base-conversion it-passport/basic-statistics topics/mb-and-mib',
    'financial-statements': 'it-passport/financial-statements it-passport/profit-statement it-passport/break-even it-passport/internal-control',
    'corporate-governance-compliance': 'it-passport/corporate-governance-compliance it-passport/internal-control it-passport/system-audit it-passport/intellectual-property',
    'dispatch-vs-contract': 'it-passport/dispatch-vs-contract it-passport/rfi-rfp fe/functional-nonfunctional-requirements it-passport/internal-control',
    'abc-analysis': 'it-passport/abc-analysis it-passport/reorder-point it-passport/kgi-kpi it-passport/basic-statistics',
    'image-pixels-size': 'it-passport/image-pixels-size topics/mb-and-mib topics/compression-formats it-passport/base-conversion',
    'ssd-hdd': 'it-passport/ssd-hdd it-passport/cpu-memory-storage it-passport/raid-0-1 fe-b-security/backup-restore',
    'cpu-interrupt': 'fe/cpu-interrupt it-passport/cpu-memory-storage topics/cpu-and-gpu fe/time-complexity',
    'switch-router': 'it-passport/switch-router fe/subnet-mask it-passport/dhcp-dns it-passport/tcp-udp',
    'absolute-relative-path': 'it-passport/absolute-relative-path it-passport/cpu-memory-storage it-passport/ssd-hdd fe-b-security/share-permissions',
    'virtual-memory-paging': 'it-passport/virtual-memory-paging it-passport/cpu-memory-storage it-passport/ssd-hdd fe/cpu-interrupt fe/page-replacement',
    'cpu-round-robin': 'fe/cpu-round-robin fe/cpu-interrupt fe/stack-queue network/round-robin fe/cpu-priority-scheduling',
    'er-diagram': 'it-passport/er-diagram it-passport/primary-foreign-key it-passport/normalization fe/left-join',
    'database-lock-lost-update': 'it-passport/database-lock-lost-update it-passport/transaction topics/optimistic-concurrency-control it-passport/primary-foreign-key',
    'selection-vs-bubble-sort': 'it-passport/selection-vs-bubble-sort fe-b/select-first fe-b/bubble-pass fe/time-complexity',
    'binary-tree-traversal': 'fe/binary-tree-traversal fe/binary-search fe/breadth-first-search fe-b/recursive-product',
    'black-box-white-box-testing': 'it-passport/black-box-white-box-testing fe/boundary-value-testing topics/ut-it-st-uat topics/acceptance-criteria',
    'confirmation-regression-testing': 'it-passport/confirmation-regression-testing topics/ut-it-st-uat fe/boundary-value-testing it-passport/change-release-management',
    'code-review-vs-testing': 'it-passport/code-review-vs-testing topics/ut-it-st-uat topics/acceptance-criteria fe/boundary-value-testing',
    'test-stub-driver': 'fe/test-stub-driver topics/ut-it-st-uat topics/acceptance-criteria fe/boundary-value-testing',
    'テストの観点と設計': 'fe/boundary-value-testing topics/ut-it-st-uat topics/acceptance-criteria it-passport/waterfall-agile fe/decision-table-testing fe/state-transition-testing',
    'ビットをずらす': 'fe/bit-shift fe/bit-operations it-passport/base-conversion it-passport/logic-operations',
    '括弧をスタックで追う': 'fe-b/stack-brackets fe-b/stack-top fe/stack-queue fe-b/circular-queue',
    'データ復元とサービス再開': 'fe/recovery-rpo-rto topics/mttr-vs-rto fe-b-security/restore-point fe-b-security/backup-restore topics/ransomware-backup it-passport/bcp',
    'fe-b/recursive-folder-count': 'fe-b/recursive-folder-count fe-b/recursive-product fe-b/function-return fe/binary-tree-traversal',
    'fe-b/matrix-column-max': 'fe-b/matrix-column-max fe-b/matrix-row-total fe-b/matrix-transpose fe-b/scan-max',
    'fe-b-security/unsolicited-remote-support': 'fe-b-security/unsolicited-remote-support fe-b-security/payment-change fe-b-security/qr-phishing network/remote-desktop',
    'fe-b-security/audit-request-outcome': 'fe-b-security/audit-request-outcome topics/correlation-id fe-b-security/log-timezones fe-b-security/shared-admin-audit',
    'fe/capacity-management': 'fe/capacity-management it-passport/sla fe/availability-mtbf-mttr fe/recovery-rpo-rto',
    'fe/audit-evidence-working-papers': 'fe/audit-evidence-working-papers it-passport/system-audit it-passport/internal-control fe-b-security/shared-admin-audit',
    'fe/lossless-lossy-compression': 'fe/lossless-lossy-compression it-passport/image-pixels-size it-passport/sound-digitization topics/compression-formats',
    'Palette': 'fe/palette it-passport/image-pixels-size it-passport/base-conversion fe/lossless-lossy-compression',
    'Run length': 'fe/run-length fe/lossless-lossy-compression it-passport/image-pixels-size topics/compression-formats',
    'fe/floating-point-errors': 'fe/floating-point-errors it-passport/base-conversion fe/bit-shift fe/twos-complement',
    'fe/threat-vulnerability-risk': 'fe/threat-vulnerability-risk it-passport/security-cia it-passport/two-factor-auth it-passport/project-risk-response',
    'fe/inventory-valuation': 'fe/inventory-valuation it-passport/profit-statement it-passport/financial-statements fe/fixed-variable-cost-profit',
    'fe/depreciation': 'fe/depreciation fe/fixed-variable-cost-profit it-passport/profit-statement it-passport/financial-statements',
    'fe/fixed-variable-cost-profit': 'fe/fixed-variable-cost-profit it-passport/break-even it-passport/profit-statement it-passport/financial-statements',
    'fe/pcm-data-size': 'fe/pcm-data-size it-passport/sound-digitization it-passport/image-pixels-size fe/lossless-lossy-compression',
    'fe/database-deadlock': 'fe/database-deadlock it-passport/database-lock-lost-update it-passport/transaction it-passport/primary-foreign-key fe/shared-exclusive-lock fe/transaction-read-anomalies',
    'fe/statement-branch-coverage': 'fe/statement-branch-coverage it-passport/black-box-white-box-testing fe/boundary-value-testing it-passport/confirmation-regression-testing',
    'fe/access-rights-review': 'fe/access-rights-review it-passport/internal-control it-passport/system-audit fe/audit-evidence-working-papers',
    'fe/incident-priority': 'fe/incident-priority it-passport/incident-problem fe/monitoring-alert-thresholds it-passport/sla',
    'fe/monitoring-alert-thresholds': 'fe/monitoring-alert-thresholds fe/capacity-management it-passport/sla fe/availability-mtbf-mttr',
    'fe/routing-table': 'fe/routing-table it-passport/switch-router fe/subnet-mask fe/nat-napt',
    'fe/nat-napt': 'fe/nat-napt it-passport/switch-router it-passport/tcp-udp network/port-number',
    'fe/balanced-scorecard': 'fe/balanced-scorecard it-passport/kgi-kpi it-passport/swot it-passport/ppm',
    'fe/rfi-rfp-rfq': 'fe/rfi-rfp-rfq it-passport/rfi-rfp it-passport/sla fe/functional-nonfunctional-requirements',
    'three-point-estimate': 'fe/three-point-estimate fe/wbs fe/earned-value-management it-passport/project-schedule',
    'effort-estimation': 'fe/effort-estimation fe/wbs fe/earned-value-management it-passport/project-schedule',
    'benchmarking': 'fe/benchmarking fe/balanced-scorecard it-passport/swot it-passport/kgi-kpi',
    'competitive-strategy': 'fe/competitive-strategy fe/balanced-scorecard it-passport/swot it-passport/kgi-kpi',
    'value-chain': 'fe/value-chain fe/balanced-scorecard it-passport/swot it-passport/kgi-kpi',
    'audit-independence': 'fe/audit-independence fe/audit-evidence-working-papers it-passport/system-audit it-passport/internal-control',
    'audit-follow-up': 'fe/audit-follow-up fe/audit-evidence-working-papers it-passport/system-audit it-passport/internal-control',
    'Weighted proposals': 'fe/weighted-proposals fe/rfi-rfp-rfq it-passport/rfi-rfp fe/functional-nonfunctional-requirements',
    'fe/parity-bit': 'fe/parity-bit fe/bit-operations fe/bit-shift it-passport/base-conversion',
    'BCD': 'fe/bcd it-passport/base-conversion fe/bit-operations fe/parity-bit',
    'Gray code': 'fe/gray-code it-passport/base-conversion fe/bit-operations fe/parity-bit',
    'Hamming distance': 'fe/hamming-distance fe/parity-bit fe/bit-operations it-passport/base-conversion',
    'fe/twos-complement': 'fe/twos-complement fe/bit-shift fe/bit-operations it-passport/base-conversion',
    'fe/password-salt': 'fe/password-salt it-passport/hash-vs-encryption it-passport/two-factor-auth fe/digital-signature',
    'fe/digital-signature': 'fe/digital-signature it-passport/hash-vs-encryption fe-b-security/download-integrity it-passport/security-cia',
    'fe-b/array-move-zeroes': 'fe-b/array-move-zeroes fe-b/filter-copy fe-b/shift-right fe-b/reverse-copy',
    'fe-b/undo-redo-stacks': 'fe-b/undo-redo-stacks fe-b/stack-top fe-b/stack-brackets fe/stack-queue',
    '自宅ITハック': 'home-it/wake-on-lan home-it/morning-ac home-it/hallway-motion-light home-it/nfc-bedtime network/remote-desktop telework/room-wifi home-it/guest-wifi-qr home-it/airplay-photos home-it/tv-standby-power home-it/door-open-alert home-it/laundry-done-alert',
    'SQLの月別集計': 'sql/monthly-sales fe/left-join-count-zero fe/left-join sql/index-search-update',
    'VPNの仕組み': 'network/vpn network/remote-desktop telework/vpn-youtube topics/network-boundary',
    'Deque': 'fe/stack-queue fe-b/stack-top fe-b/circular-queue fe/deque',
    'Topological sort': 'fe/binary-tree-traversal fe/time-complexity fe/breadth-first-search fe/topological-sort',
    'Counting sort': 'fe/time-complexity it-passport/selection-vs-bubble-sort fe-b/insertion-position fe/counting-sort',
    'Fixed sliding window': 'fe/time-complexity fe-b/prefix-total fe-b/range-sum fe/sliding-window',
    'Difference array': 'fe/difference-array fe-b/prefix-total fe-b/range-sum fe/sliding-window',
    'Two pointers': 'fe/binary-search fe/time-complexity fe-b/binary-boundary fe/two-pointers',
    'Adjacency representation': 'fe/breadth-first-search fe/binary-tree-traversal fe/time-complexity fe/graph-adjacency',
    'Postfix notation': 'fe/stack-queue fe-b/stack-top fe-b/stack-brackets fe/postfix-notation',
    'Horner': 'fe/horner it-passport/base-conversion fe/time-complexity fe/postfix-notation',
    'AWS基礎試験の復習': """
        topics/aws-shared-responsibility topics/aws-region-az topics/aws-storage-s3-ebs-efs
        topics/aws-cloudwatch-cloudtrail-config topics/aws-budgets-cost-explorer
    """,
    'ITパスポート 業務・意思決定': """
        topics/byod-rpa-bpm-bpr topics/maximin-strategy it-passport/swot it-passport/project-risk-response
    """,
    'ITパスポート セキュリティ': """
        topics/pki-certificate-authority topics/malware-prevention-recovery
        topics/ransomware-backup fe/digital-signature
    """,
}


OVERRIDES = {
    'topics/mttr-vs-rto': ['fe/availability-mtbf-mttr', 'fe/recovery-rpo-rto', 'it-passport/bcp'],
    'topics/ransomware-backup': ['fe-b-security/backup-restore', 'fe-b-security/protect-backup-access', 'fe/recovery-rpo-rto'],
    'topics/oidc-vs-saml': ['topics/oauth-and-oidc', 'topics/sso-saml-oauth', 'topics/identity-provider'],
    'topics/pdf-redaction': ['fe-b-security/redact-document', 'fe-b-security/wrong-recipient', 'fe-b-security/share-permissions'],
    'home-it/door-open-alert': ['home-it/laundry-done-alert', 'home-it/hallway-motion-light', 'home-it/nfc-bedtime'],
    'home-it/hallway-motion-light': ['home-it/door-open-alert', 'home-it/morning-ac', 'home-it/nfc-bedtime'],
    'home-it/laundry-done-alert': ['home-it/door-open-alert', 'home-it/tv-standby-power', 'home-it/nfc-bedtime'],
    'home-it/tv-standby-power': ['home-it/airplay-photos', 'home-it/wake-on-lan', 'home-it/laundry-done-alert'],
    'home-it/airplay-photos': ['home-it/guest-wifi-qr', 'home-it/tv-standby-power', 'telework/screen-sharing'],
    'home-it/guest-wifi-qr': ['telework/room-wifi', 'home-it/airplay-photos', 'home-it/nfc-bedtime'],
    'home-it/nfc-bedtime': ['home-it/guest-wifi-qr', 'home-it/hallway-motion-light', 'home-it/morning-ac'],
    'it-passport/probability': ['it-passport/basic-statistics', 'it-passport/sets-venn', 'it-passport/logic-operations'],
    'it-passport/basic-statistics': ['it-passport/probability', 'it-passport/kgi-kpi', 'it-passport/break-even'],
    'it-passport/information-design-accessibility': ['topics/acceptance-criteria', 'topics/as-is-to-be-gap', 'it-passport/personal-data-protection'],
    'it-passport/sets-venn': ['it-passport/logic-operations', 'fe/bit-operations', 'it-passport/base-conversion'],
    'it-passport/logic-operations': ['it-passport/sets-venn', 'fe/bit-operations', 'it-passport/base-conversion'],
    'it-passport/base-conversion': ['it-passport/logic-operations', 'fe/bit-operations', 'topics/mb-and-mib'],
    'it-passport/intellectual-property': ['it-passport/personal-data-protection', 'it-passport/swot', 'it-passport/rfi-rfp'],
    'it-passport/personal-data-protection': ['it-passport/intellectual-property', 'it-passport/security-cia', 'fe-b-security/redact-document'],
    'it-passport/rfi-rfp': ['topics/acceptance-criteria', 'topics/as-is-to-be-gap', 'it-passport/waterfall-agile'],
    'it-passport/waterfall-agile': ['topics/mvp', 'topics/ut-it-st-uat', 'it-passport/project-schedule'],
    'it-passport/raid-0-1': ['it-passport/cpu-memory-storage', 'fe-b-security/backup-restore', 'topics/single-point-of-failure'],
    'it-passport/bcp': ['it-passport/incident-problem', 'it-passport/sla', 'fe-b-security/backup-restore'],
    'it-passport/change-release-management': ['it-passport/incident-problem', 'it-passport/project-schedule', 'it-passport/sla'],
    'it-passport/system-audit': ['fe-b-security/offboarding-access', 'it-passport/change-release-management', 'it-passport/incident-problem'],
    'it-passport/ppm': ['it-passport/swot', 'it-passport/kgi-kpi', 'it-passport/break-even'],
    'it-passport/swot': ['it-passport/ppm', 'it-passport/kgi-kpi', 'it-passport/break-even'],
    'topics/jwt-and-session': [MANUAL, 'fe-b-security/session-revoke', 'topics/oauth-and-oidc'],
    'fe-b-security/session-revoke': ['topics/jwt-and-session', 'fe-b-security/offboarding-access', MANUAL],
    'telework/screen-sharing': ['telework/meeting-audio', 'telework/work-files', 'fe-b-security/share-permissions'],
    'telework/unexpected-approval': ['fe-b-security/unexpected-mfa', 'it-passport/two-factor-auth', 'fe-b-security/suspicious-sign-in'],
    'telework/meeting-audio': ['telework/room-wifi', 'telework/screen-sharing', 'topics/mbps-and-megabytes'],
    'network/round-robin': ['topics/single-point-of-failure', 'topics/cdn-delivery', 'network/cdn-cache'],
}


class Lesson(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.title = []
        self.description = ''
        self.material_id = ''
        self.reading_title = False
        self.feed(path.read_text(encoding='utf-8'))
        self.title = ' '.join(' '.join(self.title).split())
        if not self.title or not self.description:
            raise ValueError(f'Missing title or description in {path}')

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if tag == 'h1' and not self.title:
            if fields.get('data-card-title'):
                self.title.append(fields['data-card-title'])
            else:
                self.reading_title = True
        if tag == 'meta' and fields.get('name') == 'description':
            self.description = fields.get('data-card-description') or fields.get('content', '')
        if tag in ('body', 'main'):
            self.material_id = fields.get('data-material-id') or fields.get('data-feedback-material') or self.material_id

    def handle_data(self, data):
        if self.reading_title:
            self.title.append(data)

    def handle_endtag(self, tag):
        if tag == 'h1':
            self.reading_title = False


def related_pages():
    recommendations = {}
    for members in GROUPS.values():
        paths = members.split()
        if len(paths) < 4 or len(paths) != len(set(paths)):
            raise ValueError(f'Each group needs four distinct lessons: {paths}')
        for index, source in enumerate(paths):
            candidates = sorted((i for i in range(len(paths)) if i != index), key=lambda i: abs(i - index))
            recommendations.setdefault(source, [paths[i] for i in candidates[:3]])
    for source, targets in OVERRIDES.items():
        if source not in recommendations or len(set(targets)) != 3 or source in targets or set(targets) - recommendations.keys():
            raise ValueError(f'Invalid related lesson override for {source}: {targets}')
        recommendations[source] = targets
    return recommendations


def render(targets, lessons):
    lines = [
        f'    {START}',
        '    <section class="related-materials" aria-labelledby="related-title">',
        '      <h2 id="related-title">関連教材</h2>',
        '      <p class="related-swipe">横にスワイプして見る →</p>',
        '      <ul class="related-lessons">',
    ]
    for target in targets:
        lesson = lessons[target]
        analytics = (
            f' data-analytics-event="material_click" data-material-id="{escape(lesson.material_id)}"'
            ' data-click-location="related_lessons"' if lesson.material_id else ''
        )
        lines.extend([
            '        <li>',
            f'          <a href="/materials/{target}/"{analytics}>',
            f'            <strong>{escape(lesson.title)}</strong>',
            f'            <span>{escape(lesson.description)}</span>',
            '          </a>',
            '        </li>',
        ])
    lines.extend(['      </ul>', '    </section>', f'    {END}'])
    return '\n'.join(lines)


def insert_page(source, block):
    if source.count(START) != source.count(END) or source.count(START) > 1:
        raise ValueError('Unexpected related lesson markers')
    if STYLE not in source:
        source = source.replace('</head>', STYLE + '\n</head>', 1)
    if START in source:
        return re.sub(r'^[ \t]*' + re.escape(START) + r'.*?' + re.escape(END),
                      lambda _: block, source, count=1, flags=re.M | re.S)
    main_end = source.rindex('</main>')
    footer = source.find('<div data-lesson-links', source.index('<main'), main_end)
    insertion = main_end if footer == -1 else footer
    line_start = source.rfind('\n', 0, insertion) + 1
    if not source[line_start:insertion].strip():
        insertion = line_start
    return source[:insertion] + '\n' + block + '\n' + source[insertion:]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    recommendations = related_pages()
    lessons = {key: Lesson(ROOT / 'materials' / key / 'index.html') for key in recommendations}
    updates = []
    for key, targets in recommendations.items():
        if key == MANUAL:
            continue
        path = lessons[key].path
        before = path.read_text(encoding='utf-8')
        after = insert_page(before, render(targets, lessons))
        if STYLE not in after or after.count(START) != 1:
            raise ValueError(f'Could not insert related lessons into {path}')
        if before != after:
            updates.append((path, after))
    if args.check and updates:
        parser.exit(1, '\n'.join(str(path.relative_to(ROOT)) for path, _ in updates) + '\n')
    for path, content in updates:
        path.write_text(content, encoding='utf-8', newline='\n')
    print(f'{len(lessons)} individual lessons, {len(updates)} updated')


if __name__ == '__main__':
    main()
