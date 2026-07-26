window.BENCHMARK_DATA = {
  "lastUpdate": 1785034373317,
  "repoUrl": "https://github.com/hahwul/jwt-hack",
  "entries": {
    "jwt-hack benchmarks": [
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc4f30a06de5a9ae5e2a7dae397b64ec473297f4",
          "message": "build(deps): bump base64 from 0.22.1 to 0.23.0 (#252)\n\nBumps [base64](https://github.com/marshallpierce/rust-base64) from 0.22.1 to 0.23.0.\n- [Changelog](https://github.com/marshallpierce/rust-base64/blob/master/RELEASE-NOTES.md)\n- [Commits](https://github.com/marshallpierce/rust-base64/compare/v0.22.1...v0.23.0)\n\n---\nupdated-dependencies:\n- dependency-name: base64\n  dependency-version: 0.23.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-26T11:46:19+09:00",
          "tree_id": "d43437b68e9e9e9b77c26c4697c6ff2fb834e924",
          "url": "https://github.com/hahwul/jwt-hack/commit/fc4f30a06de5a9ae5e2a7dae397b64ec473297f4"
        },
        "date": 1785034372875,
        "tool": "cargo",
        "benches": [
          {
            "name": "encode_hs256",
            "value": 1164,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "encode_hs256_compressed",
            "value": 11979,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "decode",
            "value": 1400,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "verify_hs256",
            "value": 3249,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "verify_hs256_fastpath",
            "value": 1495,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "crack_dict_8_words",
            "value": 12093,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "crack_brute_len3_lower",
            "value": 26705606,
            "range": "± 131268",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}