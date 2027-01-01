export interface Contribution {
  title: string;
  repo: string;
  repoUrl: string;
  prNumber: number;
  prUrl: string;
  status: "open" | "merged" | "closed";
  summary: string;
  details: string;
  techStack: string[];
}

export const contributions: Contribution[] = [
  // --- OWASP/wrongsecrets ---
  {
    title: "feat(challenges): add challenges 70 and 71 with AI agent skills",
    repo: "OWASP/wrongsecrets",
    repoUrl: "https://github.com/OWASP/wrongsecrets",
    prNumber: 2647,
    prUrl: "https://github.com/OWASP/wrongsecrets/pull/2647",
    status: "merged",
    summary:
      "Added two new challenges to the WrongSecrets CTF that teach players how secrets can leak through AI agent skill files.",
    details:
      "Introduced challenge 70 and 71 as part of OWASP WrongSecrets, a deliberately vulnerable app used to teach developers how secrets get mishandled. The challenges bundle an exported Claude skill so players can see, hands-on, how an AI agent's skill definition can end up carrying a secret it shouldn't. Iterated with a maintainer through review — renumbering the challenges to avoid clashing with ones already queued, and swapping in a properly exported skill ZIP with source links once a maintainer generated one.",
    techStack: ["Java", "Spring Boot", "AI Agent Skills"],
  },
  {
    title: "feat(challenges): add AI coding-agent transcript challenge",
    repo: "OWASP/wrongsecrets",
    repoUrl: "https://github.com/OWASP/wrongsecrets",
    prNumber: 2660,
    prUrl: "https://github.com/OWASP/wrongsecrets/pull/2660",
    status: "merged",
    summary:
      "Built a challenge around a leaked AI coding-agent session transcript that quietly contains a secret.",
    details:
      "As AI coding agents became part of more developers' workflows, their saved session transcripts turned into a new place secrets could hide in plain sight. This challenge plants a secret inside a realistic agent transcript and asks the player to spot it — directly tied to the 'Agent transcript holding a secret' issue filed against the project.",
    techStack: ["Java", "Spring Boot"],
  },
  {
    title: "Add Challenge 73: Expose Secret in Agent Instruction Files",
    repo: "OWASP/wrongsecrets",
    repoUrl: "https://github.com/OWASP/wrongsecrets",
    prNumber: 2687,
    prUrl: "https://github.com/OWASP/wrongsecrets/pull/2687",
    status: "merged",
    summary:
      "Added a challenge around secrets accidentally committed into AI agent instruction files (like CLAUDE.md-style configs).",
    details:
      "Agent instruction files are increasingly checked into repos to steer coding agents, and they're exactly the kind of file that gets a secret pasted into it 'just for now.' Challenge 73 walks players through finding one that slipped through.",
    techStack: ["Java", "Spring Boot"],
  },

  // --- openfoodfacts/openfoodfacts-python ---
  {
    title: "fix(ocr): send a timeout when fetching OCR results",
    repo: "openfoodfacts/openfoodfacts-python",
    repoUrl: "https://github.com/openfoodfacts/openfoodfacts-python",
    prNumber: 635,
    prUrl: "https://github.com/openfoodfacts/openfoodfacts-python/pull/635",
    status: "merged",
    summary:
      "Stopped OCR calls from hanging forever when a server stalls.",
    details:
      "OCRResult.from_url and run_ocr_on_image_batch sent their requests with no timeout. Both now take a timeout parameter: 10s by default for fetching results, like the SDK's other helpers, and 60s for the Google Cloud Vision batch request, which only answers once the whole batch is done. Against a server that never answers, from_url now returns after about 10s instead of blocking. Fixes #633.",
    techStack: ["Python", "requests", "pytest"],
  },
  {
    title: "fix(ocr): raise when an image URL cannot be downloaded",
    repo: "openfoodfacts/openfoodfacts-python",
    repoUrl: "https://github.com/openfoodfacts/openfoodfacts-python",
    prNumber: 636,
    prUrl: "https://github.com/openfoodfacts/openfoodfacts-python/pull/636",
    status: "merged",
    summary:
      "Stopped the OCR batch from sending a 404 error page to Google Cloud Vision as if it were an image.",
    details:
      "get_base64_from_image encoded the body of HTTP error responses. It now downloads through get_asset_from_url, which raises AssetLoadingException on HTTP errors and sends a timeout, and one image that can't be downloaded fails the batch before anything reaches the Vision API. Fixes #634.",
    techStack: ["Python", "Google Cloud Vision", "pytest"],
  },

  // --- capawesome-team/capacitor-plugins ---
  {
    title: "feat(live-update): log copied and downloaded file counts of delta updates",
    repo: "capawesome-team/capacitor-plugins",
    repoUrl: "https://github.com/capawesome-team/capacitor-plugins",
    prNumber: 1376,
    prUrl: "https://github.com/capawesome-team/capacitor-plugins/pull/1376",
    status: "merged",
    summary:
      "Made the Live Update plugin log how much of a delta update it copied and how much it downloaded.",
    details:
      "On Android and iOS, a delta update now logs how many unchanged files it copied from the current bundle and how many files it downloads, so developers can see what an update actually cost. Tested on an Android emulator and an iOS simulator. Closes #612.",
    techStack: ["Java", "Swift", "Capacitor"],
  },

  // --- boostctrl/ctrlcenter ---
  {
    title: "Keep the password form open when Escape dismisses “Confirm it’s you”",
    repo: "boostctrl/ctrlcenter",
    repoUrl: "https://github.com/boostctrl/ctrlcenter",
    prNumber: 1288,
    prUrl: "https://github.com/boostctrl/ctrlcenter/pull/1288",
    status: "merged",
    summary:
      "Fixed Escape on the re-authentication dialog wiping the half-filled change-password form.",
    details:
      "Escape now behaves like Cancel in the confirmation dialog: it's handled during capture while a confirmation is pending, so the password form underneath keeps what was typed, and a second Escape still closes the form. A regression test covers all three steps. Closes #865.",
    techStack: ["TypeScript", "React", "Vitest"],
  },
  {
    title: "Say which part of a theme config.yaml misspells",
    repo: "boostctrl/ctrlcenter",
    repoUrl: "https://github.com/boostctrl/ctrlcenter",
    prNumber: 1293,
    prUrl: "https://github.com/boostctrl/ctrlcenter/pull/1293",
    status: "merged",
    summary:
      "Made theme typos in config.yaml visible instead of silently falling back to the default.",
    details:
      "A misspelled design, scene, font, density, status color or wallpaper still falls back safely, but Overview and the log now name the setting that's wrong and list the values that work, for the default theme and the themes gallery. Closes #1286.",
    techStack: ["TypeScript", "YAML"],
  },

  // --- OrchestratorInc/agent-orchestrator ---
  {
    title: "Feat/multi reviewer support",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5571,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5571",
    status: "merged",
    summary: "Added support for assigning multiple reviewers to a single agent session.",
    details:
      "Extended the review flow so more than one reviewer can be attached to an agent's work in parallel, instead of the orchestrator assuming a single reviewer per session.",
    techStack: ["TypeScript", "React"],
  },
  {
    title: "fix(chat): prevent horizontal scrollbar in answered agent input questions",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5599,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5599",
    status: "merged",
    summary: "Fixed a layout bug where answered agent questions in chat overflowed and showed an unwanted scrollbar.",
    details:
      "A UI polish fix: once a question an agent asked in chat had been answered, its rendered state was overflowing horizontally. Tightened the layout so it stays inside the chat bubble.",
    techStack: ["TypeScript", "React", "CSS"],
  },
  {
    title: "fix(updates): hide raw updater errors in Settings",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5756,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5756",
    status: "merged",
    summary: "Stopped raw auto-updater error output from leaking into the Settings screen.",
    details:
      "The desktop app's auto-update checks could fail for mundane reasons (network blips, no release available) but were surfacing raw error text to users in Settings. Replaced that with a clean, user-facing state.",
    techStack: ["TypeScript", "Electron"],
  },
  {
    title: "feat(desktop): add browser login for Cursor provider credentials",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5879,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5879",
    status: "merged",
    summary: "Added a browser-based login flow so the desktop app can pick up Cursor provider credentials.",
    details:
      "Let users authenticate the Cursor model provider through a normal browser sign-in instead of manually copying tokens in, matching the flow other providers already had.",
    techStack: ["TypeScript", "Electron", "OAuth"],
  },
  {
    title:
      "bug(cloud): session branch `ao/<id>` never reaches GitHub — committed work lives only in the sandbox volume and is lost when the session is deleted",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5974,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5974",
    status: "merged",
    summary:
      "Fixed a data-loss bug where a cloud session's commits never actually got pushed to GitHub.",
    details:
      "Cloud agent sessions create a local branch (ao/<id>) inside an ephemeral sandbox volume. Found and fixed the gap where that branch was never pushed upstream — meaning a user's committed work silently vanished the moment the session was cleaned up.",
    techStack: ["TypeScript", "Git", "Cloud Sandboxes"],
  },
  {
    title: "resolved the overlapping fixes",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6020,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6020",
    status: "merged",
    summary: "Cleaned up merge conflicts between overlapping in-flight fixes.",
    details:
      "Reconciled two fixes that had drifted out of sync with each other so both sets of changes could land cleanly together.",
    techStack: ["TypeScript"],
  },
  {
    title: "fix(modelcatalog): discover Devin models over ACP instead of a dead `devin models` command",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6295,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6295",
    status: "merged",
    summary: "Replaced a broken CLI-based model lookup for Devin with proper ACP-based discovery.",
    details:
      "The orchestrator was shelling out to a `devin models` command that no longer existed to populate the model catalog. Switched it to discover available Devin models over the Agent Client Protocol (ACP) instead, matching how other providers are queried.",
    techStack: ["TypeScript", "ACP"],
  },
  {
    title: "Feat/shortcuts search capabilities",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6438,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6438",
    status: "merged",
    summary: "Made the Shortcuts settings searchable by ID, default key, key alias, and multi-word queries.",
    details:
      "Previously the shortcuts list in Settings could only be scanned by eye. Added real search so users can find a shortcut by its action ID, its default keybinding, known aliases, or a multi-word description.",
    techStack: ["TypeScript", "React"],
  },
  {
    title: "fix(chat): refresh the conversation cache after workspace updates",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6554,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6554",
    status: "merged",
    summary: "Fixed a stale-cache bug so chat reflects the conversation state after a workspace update.",
    details:
      "After a workspace was updated, the chat UI kept showing a stale cached conversation until a manual refresh. Invalidated the cache correctly on update so the view stays in sync.",
    techStack: ["TypeScript", "React"],
  },
  {
    title: "fix: stop leaking raw Claude errors to users",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6572,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6572",
    status: "merged",
    summary: "Stopped raw provider error messages from the Claude API surfacing directly to end users.",
    details:
      "Raw errors returned by the Claude API were being shown verbatim in the UI. Added a translation layer so users see a clean, actionable message instead of an internal error string.",
    techStack: ["TypeScript"],
  },

  // --- mcp-use/mcp-use ---
  {
    title: "feat(auth): add Convex OAuth provider example and integration",
    repo: "mcp-use/mcp-use",
    repoUrl: "https://github.com/mcp-use/mcp-use",
    prNumber: 2372,
    prUrl: "https://github.com/mcp-use/mcp-use/pull/2372",
    status: "merged",
    summary:
      "Added a Convex OAuth provider so mcp-use servers can authenticate against a Convex OAuth deployment instead of issuing their own tokens.",
    details:
      "Introduced `oauthConvexProvider`, exported as `mcp-use/oauth/convex`, which verifies access-token JWTs against Convex's JWKS endpoint and checks issuer and audience, mapping Convex's `sub` claim to `ctx.auth.user.id` and the client ID claim to `ctx.auth.user.clientId`. Shipped with tests, a runnable example server, provider documentation, and a changeset, then iterated through review — adding a registry entry and removing a hardcoded deployment URL from the example so users configure their own. Closed issue #2299.",
    techStack: ["TypeScript", "OAuth 2.0", "JWT", "Convex"],
  },

  // --- OrchestratorInc/agent-orchestrator ---
  {
    title: "feat(voice): local Whisper dictation on every OS, with downloadable models and a microphone picker",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 11147,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/11147",
    status: "open",
    summary:
      "Added local speech-to-text dictation that works on Windows, macOS and Linux.",
    details:
      "A new Settings › Voice panel lets users pick a Whisper model (Tiny to Medium, or any Hugging Face Whisper ONNX repo), download or delete it with progress, choose and level-test a microphone, and set the spoken language. Transcription runs locally via @huggingface/transformers.",
    techStack: ["TypeScript", "Electron", "Whisper", "Hugging Face Transformers"],
  },
  {
    title: "fix: ignore synthetic context handoff titles",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 11106,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/11106",
    status: "open",
    summary:
      "Stopped internal context-handoff text from overwriting a session's name in the sidebar.",
    details:
      "Synthetic ACP 'Context handoff (full_thread_summary)' titles were being accepted as provider session titles. They're now filtered out case-insensitively, normal provider titles are preserved, and regression cases cover both.",
    techStack: ["Go", "ACP"],
  },
  {
    title: "this contains the pairing fix for desktop with mobile",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 6006,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/6006",
    status: "merged",
    summary:
      "Fixed the desktop-to-mobile QR pairing error so it shows the real endpoint instead of 'Reached nothing at :'.",
    details:
      "When the endpoint race failed, the mobile pairing flow passed empty host and port values to the error handler. The parsed pairing offer is now kept through the flow, and the first parsed endpoint is used when reporting a failed connection.",
    techStack: ["TypeScript", "React Native"],
  },
  {
    title: "perf(sqlite): avoid repeated migrations in store tests",
    repo: "OrchestratorInc/agent-orchestrator",
    repoUrl: "https://github.com/OrchestratorInc/agent-orchestrator",
    prNumber: 5162,
    prUrl: "https://github.com/OrchestratorInc/agent-orchestrator/pull/5162",
    status: "merged",
    summary:
      "Sped up the store test suite by not re-running SQLite migrations on already-migrated fixtures.",
    details:
      "Store fixtures re-entered the full migration and repair path on every cloned database, a major bottleneck under -race. Added a pre-migrated test path that checks the schema version and opens the normal pools, while production sqlite.Open() and migration-specific tests stay unchanged.",
    techStack: ["Go", "SQLite"],
  },

  // --- mcp-use/mcp-use ---
  {
    title: "fix(client): invalidate sanitized file store keys",
    repo: "mcp-use/mcp-use",
    repoUrl: "https://github.com/mcp-use/mcp-use",
    prNumber: 3201,
    prUrl: "https://github.com/mcp-use/mcp-use/pull/3201",
    status: "open",
    summary:
      "Fixed OAuth credential invalidation leaving stale tokens behind in the file-backed store.",
    details:
      "FileKVStore.keys() returns sanitized filenames that didn't match the original key prefixes, so invalidation silently missed them. It now matches both the original and sanitized forms, so default mcp:auth prefixes work with the file store.",
    techStack: ["TypeScript", "OAuth"],
  },

  // --- makeplane/plane ---
  {
    title: "fix(api): omit deleted labels from work items",
    repo: "makeplane/plane",
    repoUrl: "https://github.com/makeplane/plane",
    prNumber: 10463,
    prUrl: "https://github.com/makeplane/plane/pull/10463",
    status: "open",
    summary:
      "Stopped soft-deleted labels from showing up on work items in the API.",
    details:
      "Excluded soft-deleted issue-label links from label IDs in work item detail and paginated responses, and in the list serializer.",
    techStack: ["Python", "Django"],
  },
  {
    title: "fix(web): stop a failed widget move from undoing a newer move",
    repo: "makeplane/plane",
    repoUrl: "https://github.com/makeplane/plane",
    prNumber: 10335,
    prUrl: "https://github.com/makeplane/plane/pull/10335",
    status: "open",
    summary:
      "Fixed a race where a failed drag on the Home page could undo a newer, successful widget reorder.",
    details:
      "Each reorder restored its own stale snapshot on failure, so overlapping requests could leave the UI in an order that was never saved. The store now tracks the newest move and the last order the server accepted, and only the newest move rolls back, to the last saved order.",
    techStack: ["TypeScript", "React", "MobX"],
  },
  {
    title: "fix(web): keep saved quick link details when an update fails",
    repo: "makeplane/plane",
    repoUrl: "https://github.com/makeplane/plane",
    prNumber: 10334,
    prUrl: "https://github.com/makeplane/plane/pull/10334",
    status: "open",
    summary:
      "Fixed Home quick links showing unsaved edits after a failed update.",
    details:
      "The link store wrote edited fields locally before the request and never restored them on failure. It now stores the server's link only on success, so a failed update keeps the last saved title and URL.",
    techStack: ["TypeScript", "React", "MobX"],
  },
  {
    title: "fix(web): use defined i18n keys for attach aria-label and analytics unassigned",
    repo: "makeplane/plane",
    repoUrl: "https://github.com/makeplane/plane",
    prNumber: 10249,
    prUrl: "https://github.com/makeplane/plane/pull/10249",
    status: "merged",
    summary:
      "Fixed two translation keys that didn't exist, so screen readers and non-English locales showed the right text.",
    details:
      "The attach button's aria-label used an undefined key (screen readers read out 'attach' literally), and the analytics 'Unassigned' fallback used the wrong case, so other locales showed English. Both now point at the existing keys.",
    techStack: ["TypeScript", "React", "i18n"],
  },

  // --- mem0ai/mem0 ---
  {
    title: "fix(factory): apply reranker provider defaults for base configs",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8241,
    prUrl: "https://github.com/mem0ai/mem0/pull/8241",
    status: "open",
    summary:
      "Fixed rerankers failing or returning zero scores when created from a base config.",
    details:
      "RerankerFactory passed a BaseRerankerConfig straight to providers, overwriting their defaults with None (breaking llm_reranker validation and making Cohere fall back to the original order). Base configs are now rebuilt into the provider's config class, forwarding only fields the caller set.",
    techStack: ["Python", "Pydantic"],
  },
  {
    title: "fix(factory): keep provider-specific settings on existing LLM configs",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8240,
    prUrl: "https://github.com/mem0ai/mem0/pull/8240",
    status: "open",
    summary:
      "Stopped LLM provider settings like openai_base_url from being silently dropped.",
    details:
      "LlmFactory rebuilt already provider-specific configs from base fields only, losing OpenAI, Ollama, Bedrock and Azure options. Configs that are already the provider's class now pass through untouched.",
    techStack: ["Python", "Pydantic"],
  },
  {
    title: "fix(vector_stores): honor OpenSearch default host when omitted",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8207,
    prUrl: "https://github.com/mem0ai/mem0/pull/8207",
    status: "open",
    summary:
      "Made the documented OpenSearch localhost:9200 defaults actually work.",
    details:
      "A 'before' validator ran ahead of defaults and rejected any config without a host. It now only rejects an explicitly empty host, letting the declared default apply, with tests for omitted, empty and explicit hosts.",
    techStack: ["Python", "OpenSearch", "Pydantic"],
  },
  {
    title: "fix(vector_stores): reject nonpositive Turbopuffer batch_size",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8206,
    prUrl: "https://github.com/mem0ai/mem0/pull/8206",
    status: "open",
    summary:
      "Prevented a negative Turbopuffer batch_size from silently writing nothing.",
    details:
      "With batch_size=-1 inserts iterated an empty range and reported success. Nonpositive sizes are now rejected in both the typed config and the direct constructor.",
    techStack: ["Python", "Turbopuffer"],
  },
  {
    title: "fix(rerankers): reject nonpositive configured top_k",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8205,
    prUrl: "https://github.com/mem0ai/mem0/pull/8205",
    status: "open",
    summary:
      "Rejected invalid top_k values that made rerankers return the wrong number of documents.",
    details:
      "top_k=-1 became a negative slice and 0 meant 'no limit'. One inherited validator on BaseRerankerConfig now rejects nonpositive values across all provider configs.",
    techStack: ["Python", "Pydantic"],
  },
  {
    title: "fix(llms): forward configured api_key in LiteLLM",
    repo: "mem0ai/mem0",
    repoUrl: "https://github.com/mem0ai/mem0",
    prNumber: 8204,
    prUrl: "https://github.com/mem0ai/mem0/pull/8204",
    status: "open",
    summary:
      "Made mem0's LiteLLM integration actually use the configured API key.",
    details:
      "generate_response accepted api_key but never passed it to litellm.completion, so environment credentials always won. A non-empty configured key is now forwarded.",
    techStack: ["Python", "LiteLLM"],
  },

  // --- vercel/ai ---
  {
    title: "fix(@ai-sdk/mcp): reject pending calls when v6 HTTP SSE ends",
    repo: "vercel/ai",
    repoUrl: "https://github.com/vercel/ai",
    prNumber: 25733,
    prUrl: "https://github.com/vercel/ai/pull/25733",
    status: "open",
    summary:
      "Backported a fix so MCP tool calls don't hang when the HTTP SSE stream closes early.",
    details:
      "Ported the early-close handling to release-v6.0: pending tool calls are now rejected with a request-specific JSON-RPC error if the stream ends before their response arrives.",
    techStack: ["TypeScript", "MCP", "SSE"],
  },

  // --- langfuse/langfuse-python ---
  {
    title: "fix(prompts): evict only the matching prompt name from the cache",
    repo: "langfuse/langfuse-python",
    repoUrl: "https://github.com/langfuse/langfuse-python",
    prNumber: 2214,
    prUrl: "https://github.com/langfuse/langfuse-python/pull/2214",
    status: "open",
    summary:
      "Fixed prompt-cache invalidation evicting unrelated prompts.",
    details:
      "invalidate(name) matched keys by prefix, so invalidating 'foo' also dropped 'foobar' and 'foo-bar', causing extra fetches. Cache items now store their prompt name and invalidation matches on it exactly.",
    techStack: ["Python"],
  },

  // --- Infisical/infisical ---
  {
    title: "docs: correct stale agent guidance in frontend/AGENTS.md and CLAUDE.md",
    repo: "Infisical/infisical",
    repoUrl: "https://github.com/Infisical/infisical",
    prNumber: 10215,
    prUrl: "https://github.com/Infisical/infisical/pull/10215",
    status: "open",
    summary:
      "Corrected out-of-date instructions in Infisical's AI-agent guidance files.",
    details:
      "Updated the documented dashboard breakpoint, the redirect files' location, and the 'one AGENTS.md per package' claim so the guidance matches main.",
    techStack: ["Docs", "AI Agents"],
  },

  // --- Helicone/helicone ---
  {
    title: "docs: fix internal links in prompts-legacy documentation",
    repo: "Helicone/helicone",
    repoUrl: "https://github.com/Helicone/helicone",
    prNumber: 5797,
    prUrl: "https://github.com/Helicone/helicone/pull/5797",
    status: "open",
    summary:
      "Fixed broken cross-links in Helicone's legacy prompts docs.",
    details:
      "Pointed links in the editor, generate and import pages at /features/prompts-legacy/ instead of the new prompts section.",
    techStack: ["Docs", "MDX"],
  },

  // --- appwrite/sdk-generator ---
  {
    title: "fix(python): generate integer types as int",
    repo: "appwrite/sdk-generator",
    repoUrl: "https://github.com/appwrite/sdk-generator",
    prNumber: 2283,
    prUrl: "https://github.com/appwrite/sdk-generator/pull/2283",
    status: "open",
    summary:
      "Made the generated Python SDK type integer fields as int instead of float.",
    details:
      "OpenAPI integer fields and service parameters now map to int annotations (number still maps to float), and integer model examples are generated as integers.",
    techStack: ["PHP", "Python", "OpenAPI"],
  },
  {
    title: "feat: add Vale linting for generated Markdown",
    repo: "appwrite/sdk-generator",
    repoUrl: "https://github.com/appwrite/sdk-generator",
    prNumber: 1878,
    prUrl: "https://github.com/appwrite/sdk-generator/pull/1878",
    status: "open",
    summary:
      "Added Vale prose linting for the Markdown the SDK generator produces.",
    details:
      "Shared Vale config and Appwrite terminology rules, a local validation command, and a CI step after SDK generation, so template changes that break generated docs are caught automatically.",
    techStack: ["PHP", "Vale", "CI"],
  },

  // --- zio/zio ---
  {
    title: "perf(core): cut timeoutTo overhead by scheduling on the clock's scheduler",
    repo: "zio/zio",
    repoUrl: "https://github.com/zio/zio",
    prNumber: 11784,
    prUrl: "https://github.com/zio/zio/pull/11784",
    status: "open",
    summary:
      "Made ZIO's timeoutTo cheaper by not forking a sleep fiber on every call.",
    details:
      "For finite durations the deadline is scheduled directly on the clock's Scheduler and the effect runs in a single child fiber, with an AtomicBoolean deciding which side resumes. The common case cancels a timer instead of interrupting a fiber.",
    techStack: ["Scala", "ZIO", "Concurrency"],
  },

  // --- modelence/modelence ---
  {
    title: "docs(resend): correct attachment example and import path",
    repo: "modelence/modelence",
    repoUrl: "https://github.com/modelence/modelence",
    prNumber: 534,
    prUrl: "https://github.com/modelence/modelence/pull/534",
    status: "merged",
    summary:
      "Fixed the Resend email integration docs so the attachment example actually works.",
    details:
      "The README used 'name' instead of 'filename' and a data: URL instead of raw base64, and the JSDoc imported from the wrong package. Following the old example produced unnamed, malformed attachments.",
    techStack: ["TypeScript", "Docs"],
  },
  {
    title: "fix(auth): reject disposable email subdomains",
    repo: "modelence/modelence",
    repoUrl: "https://github.com/modelence/modelence",
    prNumber: 509,
    prUrl: "https://github.com/modelence/modelence/pull/509",
    status: "merged",
    summary:
      "Closed a sign-up loophole where subdomains of disposable email providers were accepted.",
    details:
      "Disposable-email checks now match the full host and every parent domain (so team.mailinator.com is caught along with mailinator.com), in a single query, with regression tests.",
    techStack: ["TypeScript", "MongoDB"],
  },

  // --- copperheadhq/copperhead ---
  {
    title: "docs: preview provider cache reporting alongside local replays",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 646,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/646",
    status: "open",
    summary:
      "Proposed a CLI design that reports provider prompt-cache usage next to local replays.",
    details:
      "A design preview showing input tokens read from cache, written to cache and processed fresh, alongside the existing local replay percentage, so the two numbers are easier to interpret.",
    techStack: ["TypeScript", "CLI", "LLM Caching"],
  },
  {
    title: "perf(agent): keep stable project context ahead of changing logs",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 645,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/645",
    status: "open",
    summary:
      "Reordered the agent's prompt so frequently changing logs don't break prompt caching.",
    details:
      "Stable KiCad paths and project docs now come before DECISIONS.md and CHANGELOG.md, with the constraint registry last. After a one-line changelog edit the unchanged prompt prefix grew from 79.5% to 100%.",
    techStack: ["TypeScript", "LLM Caching"],
  },
  {
    title: "feat(symbols): import project-local EasyEDA symbols by LCSC ID",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 626,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/626",
    status: "open",
    summary:
      "Added a command to import an exact EasyEDA part symbol into a PCB project by its LCSC ID.",
    details:
      "copperhead symbols fetch <LCSC ID> converts the symbol with easyeda2kicad, validates it, preserves existing library entries and rejects duplicates, so the agent can use the exact part a customer specified instead of substituting.",
    techStack: ["TypeScript", "KiCad", "EasyEDA"],
  },
  {
    title: "feat(cli): offer Claude Code login from the interactive model picker",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 624,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/624",
    status: "open",
    summary:
      "Let users sign in to Claude Code straight from Copperhead's model picker.",
    details:
      "When claude auth status reports signed out, the startup and /model pickers offer Connect Claude, hand the terminal to the browser login flow, then recheck status before switching models.",
    techStack: ["TypeScript", "CLI", "Claude Code"],
  },
  {
    title: "feat(cli): add lifecycle hooks for terminal multiplexers (#501)",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 609,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/609",
    status: "open",
    summary:
      "Added user- and repo-level lifecycle hooks to the Copperhead CLI.",
    details:
      "Hooks fire on turn start, turn end, waiting for input and session end, so terminal multiplexers like tmux can react to the agent's state. They're configured in ~/.copperhead or the repo's .copperhead config.",
    techStack: ["TypeScript", "CLI"],
  },
  {
    title: "Keep pinned schematic drafts clear of the title block",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 600,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/600",
    status: "open",
    summary:
      "Fixed generated schematics overflowing into the sheet's title block.",
    details:
      "After measuring the drawn boxes and text, a fallback tries grid-aligned shifts left and up, and keeps one only if the drawing clears the title block and stays in the frame, before falling back to re-tiling.",
    techStack: ["TypeScript", "KiCad"],
  },
  {
    title: "feat(move_footprint): place a footprint's Reference label by board coordinates (#380)",
    repo: "copperheadhq/copperhead",
    repoUrl: "https://github.com/copperheadhq/copperhead",
    prNumber: 398,
    prUrl: "https://github.com/copperheadhq/copperhead/pull/398",
    status: "open",
    summary:
      "Let the agent move a part's silkscreen Reference label by board coordinates.",
    details:
      "move_footprint gains label_x / label_y and handles KiCad's rotated local-frame math itself, so silkscreen overlaps can be fixed without the model hand-editing the .kicad_pcb.",
    techStack: ["TypeScript", "KiCad"],
  },

  // --- copperheadhq/copperhead-site ---
  {
    title: "fix(site): keep backer marquee logos visible at the edges",
    repo: "copperheadhq/copperhead-site",
    repoUrl: "https://github.com/copperheadhq/copperhead-site",
    prNumber: 44,
    prUrl: "https://github.com/copperheadhq/copperhead-site/pull/44",
    status: "open",
    summary:
      "Fixed partner logos being clipped at the edges of the landing-page marquee.",
    details:
      "Reduced the marquee's edge fade mask from 8% to 4% so the first logo is readable on load, keeping the soft fade and animation.",
    techStack: ["Astro", "CSS"],
  },

  // --- othorai/othor-ai ---
  {
    title: "Explain why the demo brief does not arrive in Mailpit",
    repo: "othorai/othor-ai",
    repoUrl: "https://github.com/othorai/othor-ai",
    prNumber: 277,
    prUrl: "https://github.com/othorai/othor-ai/pull/277",
    status: "merged",
    summary:
      "Made the demo explain where the Morning Brief is, instead of leaving people waiting for an email.",
    details:
      "The demo now points to the brief in the app and explains that scheduled delivery is paused for the sample company, with CLI tests confirming no delivery or alert job is queued.",
    techStack: ["Python"],
  },
  {
    title: "Publish self-host backups only after both exports succeed",
    repo: "othorai/othor-ai",
    repoUrl: "https://github.com/othorai/othor-ai",
    prNumber: 263,
    prUrl: "https://github.com/othorai/othor-ai/pull/263",
    status: "open",
    summary:
      "Made self-host backups all-or-nothing.",
    details:
      "The database dump and data archive are written to a private staging directory and renamed into place only after both succeed. On failure the staged files are cleaned up and existing backups are preserved.",
    techStack: ["Bash", "Docker"],
  },
  {
    title: "Skip the enterprise consent test in public web CI",
    repo: "othorai/othor-ai",
    repoUrl: "https://github.com/othorai/othor-ai",
    prNumber: 229,
    prUrl: "https://github.com/othorai/othor-ai/pull/229",
    status: "merged",
    summary:
      "Fixed public CI failing on a test that needs the enterprise package.",
    details:
      "The consent test is skipped when othor_ee isn't installed and still runs where it is.",
    techStack: ["Python", "pytest", "CI"],
  },
  {
    title: "Make sample data fixtures work on Windows",
    repo: "othorai/othor-ai",
    repoUrl: "https://github.com/othorai/othor-ai",
    prNumber: 228,
    prUrl: "https://github.com/othorai/othor-ai/pull/228",
    status: "merged",
    summary:
      "Made the sample databases seed on native Windows.",
    details:
      "Replaced the Unix-only fcntl lock with filelock so parallel pytest workers still take turns, used portable date formatting, and wrote fixtures as UTF-8.",
    techStack: ["Python", "pytest"],
  },
  {
    title: "Reject a money scale the input does not give the figure",
    repo: "othorai/othor-ai",
    repoUrl: "https://github.com/othorai/othor-ai",
    prNumber: 83,
    prUrl: "https://github.com/othorai/othor-ai/pull/83",
    status: "merged",
    summary:
      "Tightened the number guard so generated text can't inflate figures by swapping scale words.",
    details:
      "An input of '₹2 L' previously also allowed '2 crore', and a bare '5' allowed '5 million'. A scale attached to a number must now match the input's scale or scaled amount, with metre and other edge cases handled.",
    techStack: ["Python", "NLP"],
  },

  // --- mastyf-ai/mastyf.ai ---
  {
    title: "fix(config): remove duplicate MASTYF_AI_POLICY_PATH env reads",
    repo: "mastyf-ai/mastyf.ai",
    repoUrl: "https://github.com/mastyf-ai/mastyf.ai",
    prNumber: 271,
    prUrl: "https://github.com/mastyf-ai/mastyf.ai/pull/271",
    status: "merged",
    summary:
      "Cleaned up nine places that read the same environment variable twice in one expression.",
    details:
      "The duplicated fallback was dead code that made the intent look like two different settings. Each is now a single read.",
    techStack: ["TypeScript"],
  },
  {
    title: "fix(ab-test): compare proposed policy against the active policy, not itself",
    repo: "mastyf-ai/mastyf.ai",
    repoUrl: "https://github.com/mastyf-ai/mastyf.ai",
    prNumber: 270,
    prUrl: "https://github.com/mastyf-ai/mastyf.ai/pull/270",
    status: "merged",
    summary:
      "Fixed the policy A/B test tool comparing a proposed policy with itself.",
    details:
      "The diff always reported 'no change'. It now reads the active policy from MASTYF_AI_POLICY_PATH and compares the proposal against it.",
    techStack: ["TypeScript", "MCP"],
  },
  {
    title: "fix(cross-platform): drop macOS-only /Users/ path prefix in config sanitizer",
    repo: "mastyf-ai/mastyf.ai",
    repoUrl: "https://github.com/mastyf-ai/mastyf.ai",
    prNumber: 268,
    prUrl: "https://github.com/mastyf-ai/mastyf.ai/pull/268",
    status: "merged",
    summary:
      "Removed an over-permissive, macOS-only path allowance from the config sanitizer.",
    details:
      "The hardcoded /Users/ prefix allowed any user's home on macOS and did nothing elsewhere. The current user's home was already allowed, so it was removed, with a cross-platform regression test.",
    techStack: ["TypeScript", "Security"],
  },
  {
    title: "test: enable bounded Vitest parallelism",
    repo: "mastyf-ai/mastyf.ai",
    repoUrl: "https://github.com/mastyf-ai/mastyf.ai",
    prNumber: 200,
    prUrl: "https://github.com/mastyf-ai/mastyf.ai/pull/200",
    status: "open",
    summary:
      "Sped up the test suite with bounded parallelism to fix serial-suite timeouts.",
    details:
      "Enabled file parallelism with two workers and a concurrency cap, and made the regex worker's timeout configurable per call so tests stay stable under parallel load.",
    techStack: ["TypeScript", "Vitest"],
  },

  // --- CelestoAI/celesto ---
  {
    title: "fix: allow restoring a snapshot more than once",
    repo: "CelestoAI/celesto",
    repoUrl: "https://github.com/CelestoAI/celesto",
    prNumber: 761,
    prUrl: "https://github.com/CelestoAI/celesto/pull/761",
    status: "open",
    summary:
      "Made sandbox snapshots usable as checkpoints you can roll back to repeatedly.",
    details:
      "Every restore after the first failed, and --force was blocked while the computer ran. A forced restore now stops the computer, copies the snapshot disk back and resumes it, and the error names the recovery command.",
    techStack: ["Python", "VMs"],
  },

  // --- Graphify-Labs/graphify ---
  {
    title: "fix(python): resolve incremental package re-exports",
    repo: "Graphify-Labs/graphify",
    repoUrl: "https://github.com/Graphify-Labs/graphify",
    prNumber: 5704,
    prUrl: "https://github.com/Graphify-Labs/graphify/pull/5704",
    status: "open",
    summary:
      "Fixed incremental graph builds resolving imports through package __init__.py differently from full builds.",
    details:
      "Export facts are now read from live, unchanged package initializers during incremental batches, so re-exported names resolve to their defining modules.",
    techStack: ["Python", "AST"],
  },

  // --- ByteAsk/cli ---
  {
    title: "fix(compat): keep turns open after tool calls with missing or stop finish reasons",
    repo: "ByteAsk/cli",
    repoUrl: "https://github.com/ByteAsk/cli",
    prNumber: 22,
    prUrl: "https://github.com/ByteAsk/cli/pull/22",
    status: "open",
    summary:
      "Fixed the agent ending its turn early when a server sent a tool call with finish_reason 'stop' or none.",
    details:
      "Tool calls are now tracked at the shared emission point, so both structured and recovered calls keep the turn open, with four regression tests across streamed and full responses.",
    techStack: ["Python", "Rust", "OpenAI API"],
  },

  // --- adrida/tracer ---
  {
    title: "feat(router): add fallback to predict_batch for deferred rows",
    repo: "adrida/tracer",
    repoUrl: "https://github.com/adrida/tracer",
    prNumber: 91,
    prUrl: "https://github.com/adrida/tracer/pull/91",
    status: "open",
    summary:
      "Added fallback support to batch predictions so deferred rows get a label instead of None.",
    details:
      "predict_batch(inputs, fallback=None) calls the fallback once per deferred row with that row's input. Routing and outputs are otherwise unchanged.",
    techStack: ["Python", "ML"],
  },

  // --- every-app/every-app ---
  {
    title: "fix(cli): compare version identifiers beyond Number.MAX_SAFE_INTEGER",
    repo: "every-app/every-app",
    repoUrl: "https://github.com/every-app/every-app",
    prNumber: 35,
    prUrl: "https://github.com/every-app/every-app/pull/35",
    status: "open",
    summary:
      "Fixed version comparison treating different huge version numbers as equal.",
    details:
      "Numeric identifiers were parsed as floats, so values above 2^53-1 collapsed together. They're now parsed as BigInt and compared directly.",
    techStack: ["TypeScript", "Semver"],
  },

  // --- rowboatlabs/rowboat ---
  {
    title: "feat(migrations): re-encrypt stored tokens from OS keychain to file cipher",
    repo: "rowboatlabs/rowboat",
    repoUrl: "https://github.com/rowboatlabs/rowboat",
    prNumber: 966,
    prUrl: "https://github.com/rowboatlabs/rowboat/pull/966",
    status: "open",
    summary:
      "Added a one-time migration that moves stored auth tokens from the OS keychain to the new file cipher.",
    details:
      "On child-server startup, GitHub and ChatGPT tokens encrypted with the OS keychain are decrypted and re-encrypted for the standalone server. It's idempotent and non-blocking, so failures never prevent boot.",
    techStack: ["TypeScript", "Electron", "Encryption"],
  },
];

export const repoMeta: Record<
  string,
  { label: string; url: string; blurb: string }
> = {
  "OWASP/wrongsecrets": {
    label: "OWASP WrongSecrets",
    url: "https://github.com/OWASP/wrongsecrets",
    blurb:
      "A deliberately vulnerable Java/Spring Boot app used to teach developers, in a CTF format, how secrets end up leaking.",
  },
  "openfoodfacts/openfoodfacts-python": {
    label: "Open Food Facts",
    url: "https://github.com/openfoodfacts/openfoodfacts-python",
    blurb:
      "The official Python SDK for Open Food Facts, the open database of food products from around the world.",
  },
  "capawesome-team/capacitor-plugins": {
    label: "Capawesome Capacitor Plugins",
    url: "https://github.com/capawesome-team/capacitor-plugins",
    blurb:
      "Open-source Capacitor plugins for iOS, Android and web apps, including Live Update for shipping app bundles over the air.",
  },
  "boostctrl/ctrlcenter": {
    label: "CtrlCenter",
    url: "https://github.com/boostctrl/ctrlcenter",
    blurb:
      "A self-hosted control room for a home lab: every app and service on one board.",
  },
  "OrchestratorInc/agent-orchestrator": {
    label: "Agent Orchestrator",
    url: "https://github.com/OrchestratorInc/agent-orchestrator",
    blurb:
      "A desktop + cloud orchestrator for running multiple coding agents (Claude, Devin, Cursor, and more) against real repos.",
  },
  "mcp-use/mcp-use": {
    label: "mcp-use",
    url: "https://github.com/mcp-use/mcp-use",
    blurb:
      "An open-source TypeScript/Python framework for building MCP (Model Context Protocol) clients and servers.",
  },
  "makeplane/plane": {
    label: "Plane",
    url: "https://github.com/makeplane/plane",
    blurb:
      "Open-source project management platform (a Jira/Linear alternative) for tasks, sprints, docs and triage.",
  },
  "mem0ai/mem0": {
    label: "mem0",
    url: "https://github.com/mem0ai/mem0",
    blurb:
      "The memory layer for AI agents: drop-in, persistent memory infrastructure for agents and LLM apps.",
  },
  "vercel/ai": {
    label: "Vercel AI SDK",
    url: "https://github.com/vercel/ai",
    blurb:
      "The TypeScript toolkit from the creators of Next.js for building AI-powered applications and agents.",
  },
  "langfuse/langfuse-python": {
    label: "Langfuse Python SDK",
    url: "https://github.com/langfuse/langfuse-python",
    blurb:
      "Python SDK for Langfuse, the open-source LLM engineering platform for tracing, prompts and evals.",
  },
  "Infisical/infisical": {
    label: "Infisical",
    url: "https://github.com/Infisical/infisical",
    blurb:
      "Open-source platform for securing secrets, certificates, access and AI agents.",
  },
  "Helicone/helicone": {
    label: "Helicone",
    url: "https://github.com/Helicone/helicone",
    blurb:
      "Open-source LLM observability platform (YC W23) to monitor, evaluate and experiment with LLM apps.",
  },
  "appwrite/sdk-generator": {
    label: "Appwrite SDK Generator",
    url: "https://github.com/appwrite/sdk-generator",
    blurb:
      "The generator behind Appwrite's client and server SDKs across many languages and platforms.",
  },
  "zio/zio": {
    label: "ZIO",
    url: "https://github.com/zio/zio",
    blurb:
      "A type-safe, composable library for async and concurrent programming in Scala.",
  },
  "modelence/modelence": {
    label: "Modelence",
    url: "https://github.com/modelence/modelence",
    blurb:
      "A production cloud on autopilot: deploy and run backends, databases and jobs, operated by agents.",
  },
  "copperheadhq/copperhead": {
    label: "Copperhead",
    url: "https://github.com/copperheadhq/copperhead",
    blurb:
      "An open-source AI agent for PCB design: from spec to schematic to board layout in KiCad.",
  },
  "copperheadhq/copperhead-site": {
    label: "Copperhead site",
    url: "https://github.com/copperheadhq/copperhead-site",
    blurb:
      "The marketing website for Copperhead, the open-source AI agent for PCB design.",
  },
  "othorai/othor-ai": {
    label: "Othor AI",
    url: "https://github.com/othorai/othor-ai",
    blurb:
      "Open-source business intelligence that surfaces what a company's numbers and team aren't telling leaders.",
  },
  "mastyf-ai/mastyf.ai": {
    label: "Mastyf AI",
    url: "https://github.com/mastyf-ai/mastyf.ai",
    blurb:
      "Open-source AI security platform: perimeter defense, policy enforcement and threat detection for LLMs and agents.",
  },
  "CelestoAI/celesto": {
    label: "Celesto",
    url: "https://github.com/CelestoAI/celesto",
    blurb:
      "Sandboxes for coding agents, CI runners and RL training.",
  },
  "Graphify-Labs/graphify": {
    label: "Graphify",
    url: "https://github.com/Graphify-Labs/graphify",
    blurb:
      "Turns any codebase into a queryable knowledge graph for Claude Code, Cursor, Codex and Gemini CLI.",
  },
  "ByteAsk/cli": {
    label: "ByteAsk CLI",
    url: "https://github.com/ByteAsk/cli",
    blurb:
      "A terminal AI coding agent with C/C++ build, debug and profiling tools (a fork of OpenAI Codex CLI).",
  },
  "adrida/tracer": {
    label: "Tracer",
    url: "https://github.com/adrida/tracer",
    blurb:
      "Distills LLM traces into fast hybrid models with calibrated deferral back to the LLM.",
  },
  "every-app/every-app": {
    label: "every-app",
    url: "https://github.com/every-app/every-app",
    blurb:
      "Open-source alternatives to everything.",
  },
  "rowboatlabs/rowboat": {
    label: "Rowboat",
    url: "https://github.com/rowboatlabs/rowboat",
    blurb:
      "Your agent team, in one group chat.",
  },
};
