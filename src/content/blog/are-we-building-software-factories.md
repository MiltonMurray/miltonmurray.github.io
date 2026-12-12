---
type: note
title: "Are We Building Software Factories?"
description: "What industrial manufacturing might teach us about organizing, evaluating, and improving agentic software development, beyond running more coding sessions."
pubDate: 2026-12-12
tag: "Agentic Engineering"
series: "Agentic Engineering Perspectives"
aiUse: "organizing and editing my own brain dump"
draft: true
---

I've been watching autonomous software development systems get described as software factories. Some of these approaches run many coding sessions at once, let agents work continuously and iterate on objectives on their own, and generate large amounts of software.

The idea caught my attention because it suggests software development could become a more automated production process. But I started questioning whether the approaches being called factories actually reflect the sophistication of industrial production.

When I think about a real factory, I don't picture a large number of workers producing things as fast as possible. I picture a deliberately engineered system: specialized workers, machinery, defined responsibilities, dependencies, resource constraints, quality standards, production schedules, maintenance procedures, and ways of improving efficiency.

A factory isn't the existence of many workers. It's the system that decides how those workers and resources are organized to produce an outcome. That made me wonder whether industrial manufacturing could offer useful principles for designing agentic software engineering systems.

## Busy is not productive

What prompted this was the emphasis on autonomous execution volume. Running ten or twenty concurrent coding sessions, generating hundreds of thousands of lines of code, or keeping workers running around the clock can sound impressive. None of those numbers establish whether the production system is effective.

An industrial factory could run continuously while producing waste, defects, excess inventory, and rework. Its machines could stay busy without producing proportional value. I think the same problems could exist in agentic software development:

- A system might generate a lot of code while adding unnecessary complexity.
- Agents might repeatedly rediscover the same information.
- Several workers might independently reason about the same problem.
- A downstream validation step might become a bottleneck.
- Large amounts of work might be thrown away because the original assumptions were wrong.
- Parallel execution might create conflicting changes that need more coordination.

I want to know whether the system produces useful, verified, maintainable engineering outcomes. Continuous activity isn't the same as productivity.

## Borrowing from industrial engineering

As I explored this, I started wondering whether my research should go beyond conventional software engineering. Industrial engineering already deals with many of the problems that seem to be emerging in agentic systems: work distribution, specialization, production scheduling, resource allocation, quality control, bottleneck identification, and continuous improvement.

I got particularly interested in manufacturing approaches associated with Japan and China. Japan's manufacturing history, including the Toyota Production System, made me curious about lean production, eliminating waste, quality control, and improving the overall process. China's manufacturing ecosystems made me curious about specialized production capabilities, coordination between suppliers, interconnected manufacturing networks, and operating at scale.

I'm not claiming to understand these systems in depth. The realization was that established knowledge about physical production might offer useful insight into intelligent software production. Areas I want to study:

- Industrial engineering
- Lean manufacturing and the Toyota Production System
- Theory of Constraints
- Operations research and queuing theory
- Production scheduling
- Organizational theory
- Supply chain coordination
- Quality management
- Resource optimization

Rather than inventing every orchestration principle from scratch, I want to learn from disciplines that have spent decades solving production problems.

## Translating manufacturing concepts

| Manufacturing | Possible agentic software equivalent |
| --- | --- |
| Raw materials | Requirements, specifications, context, and existing code |
| Workers | Specialized agents |
| Machinery | Models, tools, and execution infrastructure |
| Assembly lines | Sequential workflows |
| Production cells | Groups of collaborating specialists |
| Work orders | Engineering objectives and execution tasks |
| Work in progress | Active tasks and unfinished deliverables |
| Production capacity | Available agents, models, compute, and execution environments |
| Bottlenecks | Blocked dependencies, slow reviews, or limited resources |
| Defects | Incorrect, insecure, or incomplete implementations |
| Quality control | Independent verification, testing, and acceptance criteria |
| Waste | Redundant reasoning, unnecessary execution, and rework |
| Throughput | Verified engineering outcomes over time |
| Maintenance | Updating agents, policies, tools, and knowledge |
| Continuous improvement | Experimentation, benchmarking, and optimization |

The point of these comparisons is to find useful mental models. Software development isn't physical manufacturing. The work involves discovery, creativity, uncertainty, and changing requirements. There may still be principles that transfer.

## Agents as the gears

An important realization came when I started thinking of specialized agents as components of a production system.

Engineers at large technology companies sometimes complain about becoming cogs in a machine. Their responsibilities become narrowly specialized inside a much larger structure, and the organization coordinates those responsibilities to achieve what no single person could alone.

I started wondering whether custom agents could become the programmable equivalent of those gears:

- An architecture agent responsible for architectural knowledge and constraints.
- A research agent that investigates unfamiliar problems and collects evidence.
- An implementation agent that produces software changes.
- A validation agent that checks those changes against independently defined requirements.
- Other components that manage scheduling, delegation, escalation, knowledge, resources, and execution policies.

The interesting part is that these workers would be software. Their responsibilities, capabilities, and interactions could be engineered directly, which opens up applying organizational design principles to autonomous software systems.

## An organization expressed as software

Organizations have structures for coordinating people: specialized roles, management, responsibilities, communication channels, budgets, shared knowledge, and performance evaluation. Some of these may have equivalents in agentic systems.

| Traditional organization | Agentic production system |
| --- | --- |
| Specialized employees | Specialized agents |
| Management and coordination | Orchestration and control systems |
| Architectural oversight | Architectural constraints and review mechanisms |
| Institutional knowledge | Persistent knowledge systems |
| Onboarding | Context and capability provisioning |
| Performance evaluation | Agent benchmarking |
| Department budgets | Token, time, and compute allocation |
| Organizational restructuring | Changes to factory architecture |

Human organizations have their own limits: communication overhead, availability, knowledge retention, and how hard it is to change established structures. Agents have different ones: context limits, unreliable reasoning, resource consumption, and coordination failures.

Still, some organizational structures could become much easier to reconfigure when they're expressed as software. Instead of being locked into one structure, a production system could change how its workers are organized depending on the objective. The same workers could take part in a hierarchy, a parallel workflow, a sequential pipeline, or something more adaptive. The organizational structure itself becomes something to engineer and evaluate.

## What an engineered worker includes

For this to work, I don't want my agents to be inseparable from a particular commercial AI product. I started thinking of an agent as an independently engineered component with:

- A defined responsibility.
- Specialized capabilities.
- Model access.
- Knowledge retrieval.
- Persistent memory.
- Tool access.
- Execution policies.
- Resource constraints.
- Validation requirements.
- Failure recovery.
- Evaluation history.

An agent's instructions are only one part of its architecture. The surrounding system decides how it receives information, does work, retains knowledge, interacts with other components, and verifies its output. I want to find out whether those capabilities can be engineered independently and reused across different factories.

## Institutional knowledge that persists

An architecture agent is a useful example. If I give an architecture task to a conventional AI assistant, it may need to rediscover the codebase structure, dependencies, decisions, and conventions, and repeat that discovery across separate runs.

What if the agent had mechanisms for maintaining persistent knowledge about:

- System architecture.
- Component relationships.
- Established architectural decisions.
- Codebase conventions.
- Known constraints.
- Previous failures.
- Implementation history.
- Relevant documentation.

When the codebase changes, an event-driven mechanism could check whether that knowledge needs refreshing. The agent could analyze the relevant changes, update documentation, and invalidate what's outdated. Some knowledge could then persist instead of being recreated every run. The model itself wouldn't need to retain anything. The surrounding software could manage it through external storage and retrieval.

That brings its own problems. Persistent knowledge can go stale or be wrong. An agent might preserve an earlier misunderstanding. Documentation might drift from the actual implementation. Knowledge would need scoping, provenance, verification, versioning, and update mechanisms.

The goal isn't just persistent memory. It's reliable, maintained institutional knowledge that improves future execution.

## Domain independence

The underlying agent architecture may not need to be tied to a business domain. An architecture agent could use the same execution mechanisms across retail systems, financial systems, internal platforms, and other environments. What changes is the knowledge, tools, policies, constraints, and domain-specific validation it's given.

That suggests separating reusable agent capabilities from domain-specific configuration. Domain knowledge still matters, and specialized tools and evaluation requirements might differ a lot. The point is that the whole agent doesn't need to be rebuilt for each domain, which would make agents more transferable across production systems.

## One factory does not fit every workload

There's no reason to assume a single factory architecture should handle every engineering objective. Different work has different requirements:

- Rapid prototyping may prioritize speed and experimentation.
- Routine maintenance may prioritize low cost and minimal execution.
- Security-sensitive development may prioritize verification and strict constraints.
- Large feature work may benefit from parallel execution and specialized delegation.
- Legacy modernization may need extensive compatibility analysis and regression prevention.
- Architectural research may need adaptive exploration.
- Incident response may need event-driven execution and fast escalation.

A production system optimized for one workload could be too expensive, slow, or unreliable for another. That suggests different factory builds:

- **Lean:** minimizes redundant reasoning and unnecessary execution.
- **Parallel:** maximizes throughput for independent work.
- **Quality-first:** emphasizes verification and correctness.
- **Specialist hierarchy:** coordinates complex work through architectural oversight and delegation.
- **Adaptive:** changes its strategy as new information arrives.
- **Event-driven:** reacts to system changes, incidents, or knowledge updates.

These are conceptual patterns, not architectures I've implemented or validated. The realization is that factory design itself could become an optimization problem.

## One abstraction above software architecture

This was one of the most significant points for me.

As engineers, we learn to choose an architecture that fits the problem, weighing requirements, constraints, complexity, scalability, reliability, cost, and maintainability. No single architecture fits every system.

Agentic software production could introduce the same problem one level higher. Besides choosing the best architecture for the software, the engineer could also choose the best production architecture for producing it:

- What software architecture fits this objective?
- What agent architecture fits the work required?
- What factory architecture fits the way those agents should be organized?
- What production strategy best balances cost, quality, time, and reliability?

The engineer isn't only designing the software solution anymore. The engineer is also designing and optimizing the system that produces it. This may be where system design, distributed systems, industrial engineering, and operations research start to intersect.

## A conceptual architecture

My thinking got clearer when I separated the production system from the environment used to manage it.

- **Strategy workstation:** an interface for configuring, analyzing, benchmarking, and optimizing production strategies. Managing agent compositions, selecting factories, setting constraints, comparing results.
- **Factory:** coordinates the actual execution. Scheduling, delegation, dependency management, resource allocation, execution state, failure recovery, and enforcing production policies. Different factories could follow different orchestration strategies.
- **Custom agent registry:** agents as independently engineered capabilities. The same agent could be used by several factories, and an architecture agent shouldn't need rewriting because the orchestration strategy changed.
- **Execution infrastructure:** shared storage, event processing, knowledge management, execution environments, observability, and resource tracking. It shouldn't be distributed before the complexity justifies it.
- **Intelligence providers:** commercial or self-hosted models for reasoning. Adapters could let different agents or tasks use different models while handling each provider's capabilities and limits.
- **Independent evaluation:** assesses outcomes separately from the factory that produced them, giving a consistent basis for comparing strategies.

The relationship: the workstation selects and configures a factory. The factory coordinates agents. The agents use models, tools, and knowledge to do the work. Independent evaluation measures the results, and those results inform the next decision.

These are logical responsibilities. They don't need to be separate services.

## Interchangeable factories

Separating the workstation, factories, agents, and intelligence providers means I wouldn't have to commit permanently to one factory. If I built a lean factory and later found an adaptive one worked better for some objectives, both could exist in the same ecosystem, and the agents would stay reusable.

A commercial AI company could release a very capable software factory in the future. That wouldn't necessarily invalidate my work. If it exposed enough integration points, it could become another available production strategy, evaluated against custom or open-source alternatives.

That changes the objective. Instead of trying to build the world's best software factory, I could develop the ability to choose and use the most appropriate factory for a given workload. Part of the system's value would be its adaptability as the technology changes.

## Evaluating factories independently

To know whether any of this works, the evaluation has to be meaningful. A factory can't declare its own work successful. An agent reviewing its own implementation may miss the same assumptions and mistakes that went into it. Multiple models agreeing doesn't guarantee correctness either.

Where possible, evaluation should rely on independent acceptance criteria, deterministic tests, security checks, regression checks, and verifiable evidence. Factory configurations should be compared under equivalent starting conditions:

- The same initial codebase.
- The same engineering objective.
- Comparable resource constraints.
- Independently defined acceptance criteria.
- Repeated executions.
- Consistent measurements.
- Evaluation tasks that weren't used to tune the factory.

Possible measurements:

- Cost per verified deliverable.
- Time to successful completion.
- Successful completion rate.
- Acceptance test results.
- Regression frequency.
- Rework required.
- Token and compute consumption.
- Human intervention.
- Coordination overhead.
- Reliability across repeated runs.
- Maintainability of the resulting software.

A factory that uses fewer tokens but produces defective software isn't more efficient. A factory that produces high-quality software at a disproportionate cost may also be wrong for some workloads. The objective is efficiency within the necessary quality, security, and reliability constraints.

## Choosing the factory itself

Eventually, historical performance could help select production strategies. A system could classify an objective by complexity, uncertainty, risk, required quality, and available resources, then recommend a factory configuration based on results from similar work.

That's another optimization problem. Instead of picking the factory manually every time, the engineer could build something that helps choose it, creating a feedback loop between execution, evaluation, and future strategy selection. The system wouldn't just automate software development. It could help optimize how software development is automated.

This is a hypothesis that would need a lot of experimentation.

## What I want to explore

I want to find out whether agentic software development benefits from treating production architecture as a first-class engineering concern. Instead of equating a software factory with lots of autonomous coding sessions, I want to look at how intelligent workers can be deliberately organized, coordinated, evaluated, and improved.

The interesting possibility is that the production system itself becomes a reusable engineering asset. The agents, accumulated knowledge, factory architectures, execution policies, evaluation infrastructure, and historical performance data could stay valuable even as individual models and products change.

## Open questions

- What counts as a meaningful unit of software production?
- Which manufacturing principles transfer well to software engineering?
- How should specialized agents be organized?
- Can coordination overhead be measured and minimized?
- How should production bottlenecks be identified?
- When is sequential execution better than parallel?
- Can independently engineered agents stay effective across different factories?
- How should persistent institutional knowledge be maintained?
- Can different production architectures be meaningfully compared?
- Can organizational structures become interchangeable software architectures?
- What infrastructure is actually necessary to support these systems?
- Can a system learn which production strategy fits a workload?
- How much efficiency comes from better orchestration rather than more capable models?
- How much human oversight remains necessary?
