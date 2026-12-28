#!/usr/bin/env bash
# Fetch the recorded base commit from the main repository.
# origin is left unchanged so later translation-branch fetches keep their remote.
set -euo pipefail

if [[ -z "${UPSTREAM_REPO:-}" || -z "${BASE_REF:-}" || -z "${BASE_SHA:-}" ]]; then
  echo "缺少 UPSTREAM_REPO、BASE_REF 或 BASE_SHA" >&2
  exit 1
fi
if [[ ! "$BASE_SHA" =~ ^[0-9a-f]{40}$ ]]; then
  echo "base SHA 格式无效" >&2
  exit 1
fi
if [[ ! "$BASE_REF" =~ ^[A-Za-z0-9._/-]+$ ]] || [[ "$BASE_REF" == *..* ]] || [[ "$BASE_REF" == -* ]]; then
  echo "基线分支名称无效" >&2
  exit 1
fi

origin_before="$(git remote get-url origin)"
git fetch --depth=1 "$UPSTREAM_REPO" "+refs/heads/${BASE_REF}:refs/remotes/upstream/${BASE_REF}"

have_commit() {
  git cat-file -e "${BASE_SHA}^{commit}" >/dev/null 2>&1
}

if ! have_commit; then
  for _ in 1 2 3 4 5; do
    git fetch --deepen=50 "$UPSTREAM_REPO" "+refs/heads/${BASE_REF}:refs/remotes/upstream/${BASE_REF}" || break
    if have_commit; then
      break
    fi
  done
fi

if ! have_commit; then
  git fetch --depth=1 "$UPSTREAM_REPO" "+${BASE_SHA}:refs/remotes/upstream/recorded-base"
fi

if ! have_commit; then
  echo "主仓库中找不到 base SHA ${BASE_SHA}" >&2
  exit 1
fi

origin_after="$(git remote get-url origin)"
if [[ "$origin_before" != "$origin_after" ]]; then
  echo "origin 远程被意外修改" >&2
  exit 1
fi

echo "已从主仓库取得 base SHA ${BASE_SHA}"
