---
type: note
title: "Are We Building Software Factories?"
description: "What industrial manufacturing might teach us about organizing and evaluating agentic software development, beyond running more coding sessions."
pubDate: 2026-12-12T09:01:00-05:00
tag: "Agentic Engineering"
series: "Agentic Engineering Perspectives"
aiUse: "organizing and editing my own brain dump"
draft: true
---

Autonomous software development systems are increasingly being called software factories. Many of them run lots of coding sessions at once, let agents work continuously, and generate large amounts of code.

The idea interests me, but I don't think most of these approaches reflect what a real factory is. When I picture a factory, I don't picture many workers producing things as fast as possible. I picture a deliberately engineered system: specialized workers, machinery, defined responsibilities, dependencies, quality standards, schedules, maintenance, and constant process improvement.

A factory isn't the presence of many workers. It's the system that organizes them to produce an outcome. That makes me think industrial manufacturing has useful lessons for agentic software development.

## Busy is not productive

The headline numbers I see are about volume: ten or twenty concurrent sessions, hundreds of thousands of lines of code, agents running around the clock. None of that shows the production system is effective.

A physical factory can run nonstop while producing waste, defects, excess inventory, and rework. Agentic systems can fail the same way:

- Generating code that adds complexity instead of value.
- Agents rediscovering the same information over and over.
- Several workers reasoning about the same problem independently.
- A validation step becoming the bottleneck.
- Work thrown away because early assumptions were wrong.
- Parallel changes that conflict and need more coordination.

What I care about is useful, verified, maintainable output. Continuous activity isn't productivity.

## Borrowing from industrial engineering

Industrial engineering has spent decades on the problems now showing up in agentic systems: work distribution, specialization, scheduling, resource allocation, quality control, bottlenecks, and continuous improvement.

I'm especially curious about manufacturing approaches associated with Japan and China. The Toyota Production System made me want to understand lean production, waste elimination, and quality control. China's manufacturing ecosystems made me curious about specialized production capabilities, supplier coordination, and operating at scale. I don't understand either in depth yet. That's part of the point: rather than inventing orchestration principles from scratch, I want to learn from fields that have already solved production problems. My reading list includes lean manufacturing, the Theory of Constraints, operations research, queuing theory, production scheduling, organizational theory, and quality management.

| Manufacturing | Agentic software equivalent |
| --- | --- |
| Raw materials | Requirements, context, and existing code |
| Workers | Specialized agents |
| Machinery | Models, tools, and execution infrastructure |
| Assembly lines | Sequential workflows |
| Production cells | Groups of collaborating specialists |
| Work in progress | Active tasks and unfinished deliverables |
| Bottlenecks | Blocked dependencies, slow reviews, limited resources |
| Defects | Incorrect, insecure, or incomplete implementations |
| Quality control | Independent verification and acceptance criteria |
| Waste | Redundant reasoning, unnecessary execution, rework |
| Throughput | Verified engineering outcomes over time |
| Continuous improvement | Experimentation, benchmarking, and optimization |

Software isn't physical manufacturing. It involves discovery, creativity, and changing requirements. The mental models still transfer.

## An organization you can reconfigure

Engineers at large companies sometimes say they've become cogs in a machine: narrow responsibilities, coordinated by an organization to do what no individual could. Specialized agents could become the programmable version of those gears, with architecture, research, implementation, and validation as separate roles, and other components handling scheduling, delegation, and escalation.

The difference is that these workers are software. Human organizations are hard to restructure. An agentic organization could change shape per objective: a hierarchy for one task, a parallel workflow for another, a sequential pipeline for a third, using the same workers. The organizational structure itself becomes something to engineer and evaluate.

## One factory doesn't fit every workload

Different work has different requirements. Prototyping wants speed. Routine maintenance wants low cost. Security-sensitive work wants strict verification. Large features may benefit from parallel delegation. Legacy modernization needs regression protection. Incident response needs fast, event-driven escalation.

A system optimized for one of these is likely too slow, expensive, or risky for another. That suggests different factory builds: lean, parallel, quality-first, specialist hierarchy, adaptive, event-driven. These are conceptual patterns I want to investigate, not architectures I've built or validated.

## One level above software architecture

This is the part I find most significant. As engineers, we learn that no single architecture fits every system, and we choose one based on requirements, constraints, cost, and reliability.

Agentic development adds the same decision one level up. Besides choosing the architecture of the software, the engineer chooses the architecture of the system that produces it:

- What software architecture fits this objective?
- What agent architecture fits the work?
- What factory architecture should organize those agents?
- Which production strategy best balances cost, quality, time, and reliability?

The engineer designs the solution and also the system that builds it. I think this is where system design, distributed systems, industrial engineering, and operations research start to meet.

## A conceptual architecture

My thinking got clearer once I separated the factory from the environment used to manage it:

- **Strategy workstation:** where an engineer configures compositions, sets budgets and quality requirements, selects factories, and compares results.
- **Factory:** coordinates execution, including scheduling, delegation, dependencies, resource allocation, state, failure recovery, and policy enforcement.
- **Agent registry:** independently engineered agents that any factory can use, so an agent doesn't get rewritten when the orchestration changes.
- **Intelligence providers:** commercial or self-hosted models behind adapters.
- **Independent evaluation:** measures results separately from the factory that produced them.

The workstation configures a factory, the factory coordinates agents, agents use models and tools to do the work, evaluation measures it, and the results inform the next decision. These are logical responsibilities, not necessarily separate services.

Because the pieces are separate, factories become interchangeable. If a commercial vendor releases a strong factory, it becomes another option to evaluate against custom or open-source ones. The goal shifts from building the best factory to choosing the right one for each workload.

## A factory can't grade its own work

None of this means anything without honest evaluation. An agent reviewing its own output can miss the same assumptions that produced it, and models agreeing with each other doesn't make them right. Evaluation should rely on independent acceptance criteria, deterministic tests, and regression and security checks.

Fair comparisons need the same starting codebase, the same objective, comparable budgets, repeated runs, and test tasks that weren't used to tune the factory. Then you can measure cost per verified deliverable, completion rate, time, rework, regressions, human intervention, and maintainability.

A factory that uses fewer tokens but ships defects isn't efficient. One that ships excellent software at a disproportionate cost may still be wrong for the job. The target is efficiency within the required quality, security, and reliability.

## What I want to explore

I want to find out whether treating production architecture as a first-class engineering concern makes agentic development better. Not more sessions, but deliberately organized, evaluated, and improved ones. If it works, the production system itself becomes an engineering asset that stays valuable as models and products change.

## Open questions

- What is a meaningful unit of software production?
- Which manufacturing principles actually transfer to software?
- When is sequential execution better than parallel?
- Can different factory architectures be compared fairly?
- Can a system learn which factory fits a workload from past results?
- How much efficiency comes from better orchestration rather than better models?
