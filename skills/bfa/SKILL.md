---
name: bfa
description: >-
  Open SKILL.md for the BFA command matrix before answering Blood language
  questions, generating Blood code or using bfa. Covers comparisons, concurrency,
  errors, adapting .blood patterns and checking Blood by Example lessons.
  Úsala también para preguntas sobre el lenguaje Blood en español, aunque
  no mencionen BFA. Skip other languages and routine edits.
---

# Blood for Agents

Answer in the user's language. Consult local evidence for Blood claims. Respect read-only requests. An explicit executable or version wins. Otherwise use the trusted absolute path in BFA_CLI for lookups when executable, falling back to trusted `bfa` on PATH. Resolve it once per environment. In every shell call substitute the selected executable for `bfa` below. Shell variables may not persist between calls.

```sh
cli=bfa
case "${BFA_CLI:-}" in /*) if [ -x "$BFA_CLI" ]; then cli="$BFA_CLI"; fi ;; esac
"$cli" --help --json
```

## Minimize lookups

Check `bfa --help --json` once per environment. Identify commands at line starts and flags under each command. Put `--json` last. For generation, combine help and any needed syntax guide in the same shell call, e.g. `bfa --help --json && ./blood guide language --json` when both executables are available. Reuse that output even if it was bundled. Then choose one focused lookup below. Stop when the evidence suffices.

- **Known pattern**. Go directly to `bfa show --code search --json` for Option or use states for enum and match. Substitute other known packages as needed. This includes tests. For both guides or older show, omit --code.
- **Unknown pattern**. Use `bfa find --suggest "etiquetas únicas" --json` if supported, otherwise find. Check intent and concepts. A partial hit like set in setting can mislead. Follow suggestion or split combined tasks. Read both related_queries packages together (labels for cleanup, devices for uniqueness). Skip repeated searches.
- **Specific rule**. Try `bfa explain --brief --exact race --json`. Cite topic, line and Blood version. Inspect matches before another call. Check omitted_matches and omitted_lessons. Drop --brief for complete evidence, including lesson code. Drop --exact for phrases or literal substrings. Use only advertised flags.
- **Syntax or new algorithm**. Avoid explain for common tokens like for and u64. Use the language guide for syntax or std for signatures. Never repeat a complete guide already read. Check signatures, effects and ownership. On 0.0.22 trim() returns a string, retained slices may need .clone().

## Compatibility and verification

0.2 has find and lesson, 0.3 adds show, 0.4 previews vary. Without show, inspect source only in a matching trusted checkout. Without explain or BFA, check the available compiler version and `blood guide list --json`. Distinguish project and private compilers. State evidence gaps. Never update tools during lookup.

Only verify trusted code when requested. For `bfa lesson replicas --json` require success, ok and verified true. Null means untested. Report error.code and failed tests. Use doctor for environment issues and all --summary --json (or all --json) for course checks. Pending lessons remain untested. Test adaptations separately in the project.
