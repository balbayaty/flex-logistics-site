# FLEX global redesign — recovery record

Prepared: 28 November 2026 (Saudi Arabia time).

## Preserved baseline

| Item | Baseline reference |
| --- | --- |
| Repository | `balbayaty/flex-logistics-site` |
| Exact source commit | `cfd1b467d360a2db407aaba95f3524c7e95e18d0` |
| Backup branch | `backup/continuity-before-global-redesign-2026-11-28` |
| Previous deployment ID | `dpl_3mXP4c56E97PzH4yeyurcJNhB1PZ` |
| Previous deployment URL | https://flex-continuity-in-motion-ah9r3p0a1-basheers-projects-f8162050.vercel.app/ |
| Existing concept alias | https://flex-continuity-in-motion.vercel.app/ |
| Redesign branch | `concept/saudi-global-trade-2026-11-28` |

The deployment-specific URL identifies the prior version while Vercel retains that deployment. The source commit and backup branch are the recovery mechanism if the hosted deployment is later removed. They must be retained. A deployment URL alone is not a durable source backup.

## Review and reject the redesign

The redesign is intended for a separate preview deployment. Keep the existing concept alias on its current baseline while comparing. The official FLEX domain (`scsflex.com`) is outside this change.

If the redesign is rejected before any alias changes, no rollback is required: keep using the existing concept alias and retained baseline. Closing a draft redesign pull request does not remove the backup source commit.

## Recover the original source

From a clean clone, inspect or build a new recovery branch at the exact baseline commit. These commands create a separate worktree and do not reset or overwrite another branch:

```bash
git fetch origin backup/continuity-before-global-redesign-2026-11-28
git worktree add -b recovery/continuity-baseline ../flex-continuity-baseline cfd1b467d360a2db407aaba95f3524c7e95e18d0
```

Confirm the new worktree's `git rev-parse HEAD` matches the baseline SHA above. Use that version's own build configuration when redeploying it; the new global build script does not belong to the baseline.

## Restore an alias only if it was intentionally changed later

1. Confirm the intended Vercel team (`basheers-projects-f8162050`) and project (`flex-continuity-in-motion`).
2. Open the recorded baseline deployment and verify its logo, original regional atlas, language control and enquiry builder.
3. Use Vercel's restore/rollback or alias assignment controls for the intended concept alias, or redeploy the exact baseline commit as a new reviewed version if the original deployment is unavailable.
4. Verify the alias resolves to the restored version. Check language switching, regional route selection, enquiry preparation, mobile navigation and the three WH36 images.
5. Review production auto-assignment after a rollback; Vercel rollback can alter automatic assignment behavior. Do not change the official FLEX domain as part of concept recovery.

No restore or alias change is executed by this document.

## New build boundary

`npm run build` runs `scripts/build-global.mjs`, which assembles an allowlisted `dist` directory. The repository root is not the public output. Legacy legal pages, AI crawler files, internal audit material, source scripts and backup documentation are excluded. Keep the preview's `noindex` policy until a separately approved public launch.

The new content-security policy permits framing only by the same origin so the optional review page can display responsive previews. It does not permit third-party framing. Scripts are local files; inline scripts are not enabled. Assets use a one-hour cache because their URLs are not content hashed.

## Precision edition: additional preserved version

Before the second design pass, commit `0a77c40208eaa7b7e34acbf80fb51df8b492a567` was preserved in branch `backup/global-edition-v1-2026-11-28`. Its immutable preview is https://flex-continuity-in-motion-k9o8za9j1-basheers-projects-f8162050.vercel.app/ . Both that version and the original baseline above remain available. The active redesign branch continues in draft review #5.
