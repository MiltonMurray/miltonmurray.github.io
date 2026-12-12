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

I started noticing a similarity between the way I approach competitive strategy games and the way I'm beginning to approach agentic software engineering.

When I play Teamfight Tactics competitively, a large part of the enjoyment is researching the game: understanding its mechanics, discovering effective builds, identifying synergies, managing resources, and figuring out how to outperform other players. I like understanding why certain compositions work, where they fail, and what changes could make them better. It isn't just about playing. It's about understanding the system behind the game well enough to optimize my decisions.

I'm starting to get that same intellectual stimulation from working with AI.

New models, tools, skills, agents, plugins, frameworks, and execution strategies keep arriving, each with its own capabilities, limitations, and costs. I find myself researching them the way I'd research changes in a competitive game:

- What capabilities are available?
- How do they interact?
- What's the most effective combination?
- What is everyone else overlooking?
- Can I get better results with fewer resources?
- Can I develop a build that outperforms the established approach?

That made me wonder whether agentic engineering is turning into a discipline where strategic judgment matters more and more.

## Theorycrafting and min-maxing

In TFT, players theorycraft compositions before or during a game. They think about how units, abilities, traits, items, and resource decisions could interact to produce a stronger outcome.

The strongest individual unit doesn't necessarily make the strongest composition. A weaker unit can be far more valuable because it complements the others. An expensive unit might not justify its cost in the current situation. A composition that works very well in one game can perform poorly in another.

I see the same possibilities in agentic engineering.

A powerful reasoning model doesn't necessarily make an entire engineering workflow more effective. A specialized agent on a cheaper model, equipped with the right tools, knowledge, and execution policies, might be better suited to a particular responsibility. Multiple agents might complement each other, but they could also duplicate work, interfere with each other, or add coordination overhead.

The effectiveness of an agentic system may depend less on the strength of its individual components and more on how they're assembled and used. That's what I'm interested in min-maxing.

## The parallels

| Teamfight Tactics | Agentic engineering |
| --- | --- |
| Gold economy | Token, compute, time, and financial budgets |
| Units | Specialized agents |
| Unit abilities | Agent capabilities |
| Traits | Complementary capabilities and interoperability |
| Items | Tools, skills, memory, and knowledge |
| Team compositions | Agent configurations and orchestration strategies |
| Positioning | Execution order, dependencies, and responsibilities |
| Leveling | Increasing available execution capacity |
| Synergies | Improvements created through effective collaboration |
| Pivoting | Changing execution strategies based on circumstances |
| Meta | Currently effective engineering strategies and technologies |
| Balance patches | Changes in models, tools, APIs, pricing, and capabilities |
| Theorycrafting | Designing and evaluating potential agentic systems |
| Min-maxing | Optimizing engineering outcomes under constraints |
| Competitive performance | Reproducible engineering benchmarks |

These are analogies, not exact technical equivalences. What interests me is that both environments require decisions about how to combine limited resources and individual capabilities to reach an objective.

## Resource allocation is part of the engineering

In a strategy game, having resources isn't enough. You need to know when and where to spend them. I think the same problem exists in agentic engineering.

Every additional model call, reasoning pass, agent session, context retrieval, and validation step has a cost. Sometimes spending more produces a much better outcome. Sometimes it adds very little.

That raises strategic questions:

- When should I use a more capable, more expensive reasoning model?
- When is a smaller model enough?
- When should an agent get more context?
- When should agents work independently?
- When should work run sequentially, and when concurrently?
- When does collaboration produce real value, and when is it just overhead?
- When should deterministic software replace AI reasoning?
- When should an agent stop trying to solve a problem?
- When should a failed task be escalated?
- When should a human step in?

These decisions shouldn't be made by maximizing intelligence, autonomy, or execution volume. The goal is to spend the right amount of resources to reach the intended engineering outcome.

## More agents is not a better composition

Part of this thinking comes from the excitement around large numbers of concurrent AI coding sessions. I've seen approaches that emphasize running many autonomous workers, generating code continuously, and letting agents iterate until they arrive at a solution.

My immediate reaction is to question the efficiency of the whole system. If one composition uses twenty agents to complete an objective and another uses five, I want to know why.

- Did the larger composition produce better software?
- Did it finish faster?
- Did it introduce more defects?
- How much extra reasoning did it need?
- How much code was generated unnecessarily?
- How much coordination and rework happened?
- How much human intervention was required?

Twenty agents might be justified for a particular workload. It's also possible most of them aren't needed. The number of agents on its own tells me nothing meaningful about how effective the composition is, the same way stacking expensive units doesn't guarantee a strong build.

I want to measure outcomes, not visible activity.

## Agents as engineered units

The analogy got more interesting once I stopped thinking of agents only as assistants provided by commercial AI tools. What if each agent were an independently engineered component?

- **An architecture agent** with its own knowledge retrieval, persistent memory, tools, responsibilities, and validation policies.
- **A research agent** with mechanisms for collecting evidence, verifying sources, and reporting in a structured way.
- **An implementation agent** optimized for executing well-defined development objectives.
- **A validation agent** that combines model reasoning with deterministic checks and independently defined acceptance criteria.

These agents could be developed, improved, evaluated, and versioned independently. Their underlying models could potentially be swapped. Their effectiveness could be measured by actual performance instead of descriptions of what they're supposed to do.

That opens up the possibility of reusable agents that can take part in different compositions. Instead of rebuilding a set of assistants around whichever AI product I'm using, I could accumulate a library of engineered capabilities whose value compounds as they improve.

## Two problems: the composition and the factory

At first I was thinking about how agents could be combined into effective teams. That led to a higher-level realization: the same set of agents could be organized into different production systems.

- One objective might suit a sequential workflow.
- Another might have several agents working concurrently.
- A complex task might need architectural oversight and specialized delegation.
- A routine maintenance task might need very little orchestration.
- A security-sensitive task might justify much more verification.

The agents don't necessarily change. The way they're organized does. So there are potentially two strategic problems:

1. Choosing the right agents and capabilities.
2. Choosing the right factory, or orchestration architecture, for those agents to work through.

The second adds a level of abstraction. Traditional software architecture is about choosing a suitable design for the software being built. Agentic engineering could also involve choosing a suitable production architecture for building that software, depending on the objective, complexity, risk, available resources, and required quality. This is where "pick the best composition for the current situation" feels most like the game.

## A strategy workstation

I started imagining what an environment built around this kind of strategic engineering might look like.

Most AI development tools I use are centered on talking to assistants, giving instructions, configuring workflows, or managing sessions. I'm interested in an environment that treats the whole production configuration as something to design and evaluate. A strategy workstation could let an engineer:

- Assemble agent compositions.
- Select models and execution providers.
- Assign capabilities and responsibilities.
- Configure available tools and knowledge.
- Set resource budgets.
- Define execution dependencies.
- Select factory architectures.
- Configure quality and verification requirements.
- Compare alternative production strategies.
- Observe execution performance.
- Review previous executions and failures.
- Find bottlenecks and wasted resources.
- Develop and refine optimized builds.

The workstation wouldn't be the factory. The factory executes the work. The workstation helps the engineer understand and improve how that work is done.

I'm not interested in turning software engineering into a video game, or in a game-like interface for its own sake. I'm interested in bringing the strategic depth, experimentation, theorycrafting, and optimization of competitive games into engineering.

## Learning the meta, not the build

Competitive games have an evolving meta. Players discover effective strategies, new mechanics arrive, existing strategies weaken, and others find alternatives. Understanding why the current meta works is worth more than memorizing the strongest build.

AI engineering has a similarly shifting landscape:

- New model releases can change the economics of a workflow.
- New tools can remove steps that used to be necessary.
- Better reasoning might reduce the need for certain validation patterns.
- Better memory systems might change how context is distributed.
- New execution environments might enable entirely different orchestration strategies.

I don't want my engineering ability to depend on mastering a configuration that happens to work today. I want to understand the principles that let me adapt as the technology changes. A system that can take in new models, agents, tools, and factories without rebuilding its foundation would support that.

Historical benchmarks could help show which strategies work for which kinds of work. Instead of following the latest trend, engineers could check whether a new component actually improves their production systems.

## Competing on engineering effectiveness

Part of what excites me is the possibility of competing through the quality of the systems I engineer. Not on who generates the most code or runs the most agents, but on who can design a production system that consistently delivers better outcomes under comparable constraints. Possible dimensions:

- Cost per verified deliverable.
- Successful completion rate.
- Time to completion.
- Reliability across repeated executions.
- Maintainability.
- Resource utilization.
- Coordination overhead.
- Human intervention.
- Adaptability to unfamiliar workloads.

Different strategies would probably excel under different conditions. A competitive environment built on reproducible benchmarks could make agentic engineering strategies more measurable. The benchmarks would need careful design, though. Otherwise engineers would optimize for superficial metrics instead of real engineering value.

## Where the analogy breaks down

Software engineering isn't a game with well-defined rules, objectives, and scoring. Requirements can be ambiguous. Quality can be hard to quantify. Long-term consequences may not show up during initial development. A strategy that does well on a benchmark might do poorly on real work.

Agents also aren't predictable game units. Their behavior can vary across models, contexts, and runs.

These limits make the problem harder, but I don't think they invalidate the analogy. They add problems of measurement, uncertainty, reliability, and decision-making.

## What I want to explore

I'm starting to think an important skill in agentic engineering could be the ability to understand, combine, and optimize intelligent capabilities under constraints. The engineer's advantage may come from understanding the whole system rather than knowing how to operate its individual parts. The relevant knowledge could reach beyond AI into computer science, distributed systems, operations research, economics, and optimization.

That changes what being proficient with AI means to me. I'm less interested in becoming the best user of a particular assistant and more interested in becoming an engineer who knows how to assemble effective intelligent production systems.

## Open questions

- Can agent capabilities be evaluated independently of their underlying models?
- How can useful agent synergies be measured?
- When does adding another agent improve outcomes?
- Can different engineering objectives be matched to the best agent compositions?
- Can production strategies be compared under consistent resource constraints?
- Can historical performance inform future orchestration decisions?
- How should quality be measured without encouraging superficial optimization?
- Can the engineering meta be studied systematically rather than through anecdotes?
- How much of this problem is already addressed by established optimization disciplines?
- Could an engineer eventually manage a portfolio of competing production strategies?
