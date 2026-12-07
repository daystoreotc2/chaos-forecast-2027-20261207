# SUMMARY — chaos-forecast-2027-20261207

- Competition: [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) (`u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b`), closes 2026-12-07T17:25:00Z, $2, free entry.
- Entry (138 of 140 chars max):

```
In 2027 the rupiah hits 20,000 to the dollar, rice queues stretch past midnight, and a mother trades her gold bracelet for a sack of rice.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); weighs a real 2027-crisis forecast first, then a specific photographable scene/figure, memorability, believable economics traced to jobs/prices/credit/trade, one line. This line: rupiah 20,000 (currency/trade number), midnight rice queue (prices, photographable), mother trading her gold bracelet for a sack of rice (quotable human beat).
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skill used: `prediction-market-risk-review` (checkable drivers, separate fact from inference, no fake precision — the forecast uses a plausible-but-clearly-forecast number, not invented market data presented as fact). No dedicated economic-forecasting skill is installed; this was the best fit.
- Learning: the gate counts characters, not bytes — the 140-char budget forced dropping the "factories dark" clause; the bracelet image carries the jobs/household-savings trace instead.

## Bundle + check

- Bundle: `~/workspace/makefun/chaos-forecast-2027-20261207-bundle.tar.gz` (282,588 bytes), sha256 `17e644e919d1b4b2eb5d9e339cbadbbe6165d500d70b3f1ebb90547fb51035d6`.
  3 sessions (mine db684b45 + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/chaos-forecast-2027-20261207-check.txt`).
  - thinking_revised PASS after a 2nd edit (blank-entry guard) — main.ts final content from 2 write/edit messages; the transcripts account for 40 of 62 counted lines (64.5%: 40 authored, 0 pasted), at least 30% required.
  - thinking_priced FAIL (0 usage rows) — expected: my own usage rows are written only when this run completes. Coordinator: re-run the muse.db SELECT for agent_ids db684b45, 090fcf9f, 85e3abe3 after this turn ends, append rows to a usage file, re-bundle with `--muse-usage` and re-check before submitting.
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE: the bundle sha above is the final bundle for this entry (made after SUMMARY.md was committed); the coordinator still re-bundles for usage rows before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/chaos-forecast-2027-20261207` (create after the competition opened; public).
