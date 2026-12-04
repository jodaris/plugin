# AI engineering

Use for model-backed features: prompts, retrieval, tools and agents, response schemas and quality evaluation. Adversarial injection and tool authority belong to `jodaris-security`.

## Before writing a prompt

Define the task, the failure that matters most, the acceptable latency and cost, and what happens when the model is wrong or unavailable. Use ordinary code where the rule is deterministic. Check the provider's current documentation for model names, limits and parameters rather than relying on memory.

## Prompts and responses

- Keep prompts in version control with an identifiable revision. Separate fixed instructions from untrusted data with clear delimiters, and remember that delimiters are not a security control.
- Ask for structured output through the provider's schema feature when available. Validate the result against the schema, then against business rules. Bound repair attempts; a failed repair is an error, not a default value.
- Let the model express "not found" or "unsure". Do not fill gaps with invented values.
- Handle truncation, refusal, rate limits, timeouts and partial streams explicitly.

## Retrieval

Measure retrieval apart from generation. Record source, revision and access scope with each chunk, and filter by the caller's permission before ranking. Choose chunking and ranking from evaluation results. Cite sources from retrieved identifiers, and check that the cited passage supports the claim. Plan re-indexing, deletion and embedding-model changes.

## Inference budgets

Set limits per feature for context and output tokens, latency, cost and retries. Measure what model choice, tool use and caching do to quality and freshness, not only to cost. Key caches by everything that changes the answer, including the caller's access scope. Decide what the user sees when a limit is reached.

## Tools and agents

Prefer a fixed workflow; add autonomy only when steps cannot be known in advance. Give each tool a narrow purpose, typed arguments and useful errors. Bound steps, time and spend. Make side effects idempotent, and require confirmation in code for consequential ones. Log tool calls with sensitive values redacted.

## Evaluation

Build a small set from real or representative cases: typical, ambiguous, unsupported (no supporting evidence), malformed-response and known failures. Measure source faithfulness and citation coverage for grounded answers. Prefer deterministic checks; when using a model as judge, give it a concrete rubric and calibrate it against human labels. Record the model, prompt, retrieval and schema versions with every result so comparisons can be reproduced. Run repeats and report variation, not one score. Keep a held-out set. Compare with the current baseline on quality, latency and cost before changing a prompt, model or retriever, and pin the model version where the provider allows it.
