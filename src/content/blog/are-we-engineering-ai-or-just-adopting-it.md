---
type: note
title: Are We Engineering AI or Just Adopting It?
description: >-
  The difference between adopting AI as a product and engineering systems that
  use AI as a computational capability.
pubDate: 2026-12-12
updatedDate: 2026-12-12
tag: Engineering Philosophy
aiUse: organizing and editing my own brain dump
draft: false
buildsOnPosts: []
buildsOnWork: []
---
When an AI company introduces subagents, people build inside that implementation of subagents. When a company introduces persistent assistants, people explore that version of persistent assistants. When a company ships a software factory, people work within that factory's architecture.

Those products are specific implementations of broader engineering ideas. They aren't the boundaries of what can be engineered. I'm interested in what's underneath them.

## Adoption is a different discipline

A lot of AI rollout follows the enterprise IT pattern: identify a problem, evaluate products, adopt one, integrate it, configure it, and standardize its use. That's a legitimate discipline. No organization needs to engineer every technology it uses.

But language models aren't just another product to deploy. They're a computational capability that new software systems can be built around. Using AI inside an existing ecosystem and engineering the ecosystem AI operates in are different activities.

| Adoption questions | Engineering questions |
| --- | --- |
| Which AI product should we use? | What capabilities can we engineer? |
| How do we configure this agent? | How should an agent be architected? |
| Which model gives better answers? | What conditions produce reliable outcomes? |
| How many sessions can we run? | What's the right execution architecture? |
| How do we use the memory feature? | How should knowledge be managed? |
| How much code can AI generate? | How efficiently can verified outcomes be produced? |

These aren't mutually exclusive. The difference is how deeply you understand the system, and how much of it you control.

## More models or better conditions?

A common approach to improving answers is adding models: one answers, another critiques, a third reconciles. I understand why. Models have different strengths, and a second opinion catches some mistakes.

I think the bigger lever is often the conditions around the reasoning. A wrong answer can come from insufficient context, stale information, missing tools, misunderstood constraints, ambiguous requirements, or output nobody verified. Another model reviewing the answer doesn't fix any of those. It adds a second reasoner working under the same limits, and models can agree on a wrong conclusion.

Software engineering already has tools for reliability: contracts, tests, structured data, validation, state management, and monitoring. Instead of asking an implementation agent whether its work is correct, run the tests. Instead of trusting a research agent's conclusion, require verifiable sources. Instead of retrying a failed task forever, let execution policies decide when to stop or escalate. Extra reasoning still has its place. The question is when it's needed and when ordinary engineering is cheaper and more reliable.

## A moment that made this concrete

I asked an agent for an architecture for a feature. It proposed one. Based on my past experience, I challenged it and explained why a different approach would work better. The agent ended up agreeing that my approach was better.

What stayed with me is where the improvement came from. It wasn't more reasoning power. It was context the agent didn't have: experience with what had worked and what hadn't. And the outcome depended on me noticing and pushing back. If I hadn't, the first proposal would have gone ahead.

That's an engineering problem, not a model problem. An agent that had maintained architectural knowledge, including past decisions, constraints, and earlier failures, would have started from a better place. And a system that checked architectural proposals against independent criteria wouldn't depend on someone catching it in the moment.

## Configuring an agent versus engineering one

I've had research and validation subagents produce confident conclusions they couldn't support. That's especially risky when the agent's job is to make the rest of the system more reliable, because it adds false confidence instead.

It made me ask what I actually control when I configure a subagent. A Markdown file can define an architect's instructions, responsibilities, and capabilities. But context management, session lifecycle, retrieval, memory, delegation, and failure recovery still belong to the product's runtime. Better instructions can't fix problems that live in the architecture around them.

There are levels of ownership: a configured subagent inside a product, a programmable agent built with an SDK, or a custom runtime. A configured subagent is enough for many jobs. Owning more of the stack means engineering the parts that matter: context, knowledge retrieval, memory, tool access, budgets, structured output, evidence collection, verification, retries, termination, and escalation. Instructions become one component of the agent instead of the whole thing.

## The agent is not the model

The model provides reasoning. The agent decides how that reasoning is applied: what information it gets, which tools it can use, what it's responsible for, and how its work is checked. Those are separate concerns.

Separating them means an agent isn't tied to one model. A new model can improve it without a redesign. A cheaper model can handle work that doesn't need more. Providers can be compared inside the same surrounding architecture. Full interchangeability won't be perfect, since providers differ in APIs, context limits, and tool behavior, but I want to find out how much independence is practical.

It also changes what accumulates. An architecture agent with maintained knowledge, a research agent with better evidence standards, an implementation agent with specialized tools: those improvements live outside the model and carry forward. Agents become reusable engineering assets instead of sessions that start from zero every time.

## Owning the right parts

This isn't about rebuilding everything. Commercial models, runtimes, and infrastructure provide enormous value, and good engineering recognizes when something existing already meets the requirements. Products like Claude Code are useful precisely because they hide a lot of complexity.

The question is which parts are worth owning. For me, that's agent architectures, persistent knowledge, execution policies, orchestration strategies, evaluation infrastructure, and historical performance data. The intelligence can come from providers. The infrastructure can include commercial products. What stays mine is the architecture and accumulated knowledge, so the system can adopt better tools without being locked to one vendor. That's selective ownership, not total independence.

The same applies when large vendors ship their own software factories. Established databases and cloud services never removed the need for architecture and judgment. A strong commercial factory would become one more option to evaluate, not the end of engineering decisions.

## Why this matters to me

I want my skills to stay valuable across companies, technologies, and generations of AI products. Learning to operate the current tools is part of the job. Understanding the mechanisms underneath them is what makes that knowledge transfer.

The work I'm drawn to sits across software engineering, distributed systems, applied AI, platform engineering, and operations research. I don't see that as leaving software engineering. I see it as exploring a new class of software systems that AI makes possible.

The goal isn't to reject established tools. It's to avoid confusing proficiency with a tool for mastery of the discipline. When a new product introduces a useful implementation of an idea, I want to understand its tradeoffs well enough to decide whether to use it, extend it, or engineer something better.

## Open questions

- When does configuration stop being enough?
- Which parts of an agentic system are worth engineering independently?
- Can reliability be improved more cheaply through architecture than through more reasoning?
- How should persistent architectural knowledge be maintained and kept accurate?
- How much vendor independence is practically achievable?
- What technical knowledge will still transfer after the current generation of AI products changes?
