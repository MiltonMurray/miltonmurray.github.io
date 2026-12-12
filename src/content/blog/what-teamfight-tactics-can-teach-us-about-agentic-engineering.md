---
type: note
title: "What Teamfight Tactics Can Teach Us About Agentic Engineering"
description: "Why I think agentic engineering is becoming a problem of combining limited resources and specialized capabilities, the way a competitive strategy game is."
pubDate: 2026-12-12
tag: "Agentic Engineering"
series: "Agentic Engineering Perspectives"
aiUse: "organizing and editing my own brain dump"
draft: true
---

I've noticed that I approach agentic engineering the same way I approach Teamfight Tactics.

When I play TFT competitively, most of the enjoyment comes from understanding the system behind the game: the mechanics, which builds work and why, where compositions fail, how to manage resources, and how to outperform other players. Working with AI gives me the same kind of stimulation. New models, tools, agents, and execution strategies keep arriving, each with its own capabilities, limits, and costs, and I research them the way I'd research a balance patch:

- What capabilities are available?
- How do they interact?
- What's the most effective combination?
- What is everyone else overlooking?
- Can I get better results with fewer resources?

That makes me think agentic engineering is becoming a discipline where strategic judgment matters as much as knowing the tools.

## The strongest unit isn't the strongest composition

In TFT, players theorycraft compositions: how units, traits, items, and economy decisions combine into a stronger whole. The strongest individual unit doesn't make the strongest team. A weaker unit can be worth more because it complements the others. An expensive unit may not justify its cost in the current game.

Agentic systems work the same way. A powerful reasoning model doesn't automatically make a workflow more effective. A specialized agent on a cheaper model, with the right tools, knowledge, and execution policies, can be the better fit for a responsibility. Agents can complement each other, or duplicate work, interfere, and add coordination overhead.

What matters is how the components are assembled, not how strong each one is alone. That's what I want to min-max.

| Teamfight Tactics | Agentic engineering |
| --- | --- |
| Gold economy | Token, compute, time, and financial budgets |
| Units | Specialized agents |
| Traits and synergies | Complementary capabilities |
| Items | Tools, skills, memory, and knowledge |
| Team compositions | Agent configurations and orchestration strategies |
| Positioning | Execution order, dependencies, and responsibilities |
| Pivoting | Changing strategy based on circumstances |
| Meta | Currently effective strategies and technologies |
| Balance patches | Changes in models, tools, APIs, and pricing |
| Min-maxing | Optimizing outcomes under constraints |

These are analogies, not technical equivalences. Both environments are about combining limited resources and individual capabilities to reach an objective.

## Spending resources is an engineering decision

Having gold isn't enough. You need to know when and where to spend it. Every model call, reasoning pass, agent session, context retrieval, and validation step costs something. Sometimes spending more produces a much better outcome. Often it adds very little.

So the real questions are about allocation:

- When is an expensive reasoning model worth it, and when is a smaller one enough?
- When does an agent need more context?
- When should work run sequentially, and when concurrently?
- When does collaboration add value, and when is it overhead?
- When should deterministic code replace AI reasoning?
- When should an agent stop, escalate, or hand off to a human?

None of these should be answered by maximizing intelligence, autonomy, or volume. The goal is spending the right amount to reach the intended outcome.

## More agents is not a better build

I've seen a lot of excitement around running large numbers of concurrent coding sessions and letting agents iterate until something works. My first reaction is to question the efficiency of the whole system.

If one composition uses twenty agents and another uses five, I want to know: did the larger one produce better software, finish faster, or introduce more defects? How much code did it generate that nobody needed? How much coordination, rework, and human intervention did it take?

Twenty agents can be justified. The number alone tells me nothing. Stacking expensive units doesn't guarantee a strong build either. I want to measure outcomes, not activity.

## Two strategic problems

Thinking about compositions led me somewhere else. The same set of agents can be organized very differently: a sequential workflow for one objective, concurrent agents for another, architectural oversight for complex work, very little orchestration for routine maintenance, heavy verification for anything security-sensitive.

So there are two separate problems: choosing the right agents, and choosing the right production structure for them to work in. I'm writing about the second one in "Are We Building Software Factories?"

## Learn the meta, not the build

Competitive games have an evolving meta. Strategies get discovered, patches change the numbers, and what worked last month stops working. Understanding why the meta works is worth more than memorizing the current best build.

AI engineering moves the same way. A new model can change the economics of a workflow. A new tool can remove a step entirely. Better memory can change how context should be distributed. I don't want my skills to depend on a configuration that happens to work today. I want the principles that let me adapt, and systems that can take in new models and tools without being rebuilt.

## Competing on effectiveness

What excites me is competing on the quality of the systems I engineer: who can design a production system that consistently delivers better outcomes under the same constraints. Not who generates the most code or runs the most agents. Useful measures would include:

- Cost per verified deliverable.
- Completion rate and time to completion.
- Reliability across repeated runs.
- Maintainability of the result.
- Coordination overhead and human intervention.

Reproducible benchmarks could make strategies comparable. They'd need careful design, though, or people would optimize for the benchmark instead of real engineering value.

## Where the analogy breaks

Software engineering isn't a game with fixed rules and a clear score. Requirements are ambiguous, quality is hard to quantify, and consequences show up late. Agents aren't predictable units either. Their behavior varies across models, contexts, and runs.

That makes the problem harder, but I don't think it breaks the analogy. It adds problems of measurement, uncertainty, and reliability on top of the strategic one.

## What I want to explore

I think a core skill in agentic engineering will be understanding, combining, and optimizing intelligent capabilities under constraints. The advantage goes to the engineer who understands the whole system, and that knowledge reaches past AI into distributed systems, operations research, economics, and optimization.

I'm less interested in becoming the best user of a particular assistant and more interested in learning to assemble effective intelligent systems.

## Open questions

- When does adding another agent actually improve outcomes?
- How can synergy between agents be measured?
- Can objectives be matched to the best compositions under a fixed budget?
- Can the engineering meta be studied systematically instead of anecdotally?
- How should quality be measured without rewarding superficial optimization?
- How much of this is already solved by established optimization disciplines?
