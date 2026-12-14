#!/usr/bin/env bash
set -euo pipefail

REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
echo "Bootstrapping software factory for $REPO..."

LABELS=(
  "in-progress"
  "needs-review"
  "needs-decision"
  "needs-human"
  "rejected"
  "invalid"
  "blocked"
)

for label in "${LABELS[@]}"; do
  gh label create "$label" --repo "$REPO" --force >/dev/null
  echo "  label: $label"
done

gh api -X POST "repos/$REPO/rulesets" --input - <<'EOF'
{
  "name": "factory-main-protection",
  "target": "branch",
  "enforcement": "active",
  "conditions": {
    "ref_name": {
      "include": ["refs/heads/main"],
      "exclude": []
    }
  },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": true
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [
          { "context": "factory-guard" },
          { "context": "test" }
        ]
      }
    }
  ]
}
EOF

echo "Done. Labels and main branch ruleset are active for $REPO."
