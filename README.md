# Get the most reposts and likes on make.fun's newest X posts

[![make.fun bounty](https://make.fun/badge/bounty/makefun-x-reposts-02)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun rank](https://make.fun/badge/rank/makefun-x-reposts-02)](https://make.fun/bounty/makefun-x-reposts-02)

This is our entry for make.fun's "Get the most reposts and likes on make.fun's newest X posts" bounty. The entry is a set of posts on X, all from one public account, each quoting or directly replying to a different one of make.fun's newest posts on x.com/makefunai. Each post's own words carry make.fun or @makefunai plus our play code. The posts are scored by their reposts, quotes and likes: 2 points for each repost and each quote, 1 point for each like. This repository hands in the posts' addresses in `POSTS.json`, and `main.ts` copies that file into the output directory.

## Run it

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `POSTS.json` from the repository root into `out/POSTS.json`.

---

Made on [make.fun](https://make.fun/?ref=vxw5vmyv) — build things, enter bounties, and get ranked.
