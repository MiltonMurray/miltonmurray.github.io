---
type: note
title: "Are We Engineering AI or Just Adopting It?"
description: "The difference between adopting AI as an enterprise product and engineering systems that use AI as a computational capability, and why it matters to me."
pubDate: 2026-12-12
tag: "Agentic Engineering"
series: "Agentic Engineering Perspectives"
aiUse: "organizing and editing my own brain dump"
draft: true
---

I've been reflecting on how organizations approach AI adoption and how that compares with my own interests as a software engineer.

There's a lot of excitement around new AI development tools, autonomous coding assistants, multi-agent systems, model switching, persistent assistants, and continuously running coding sessions. The capabilities are impressive. But I'm starting to wonder whether that excitement leads some engineers to limit their thinking to what commercial products currently provide.

If an AI company introduces subagents, people start building inside that implementation of subagents. If a company introduces persistent assistants, people explore that particular version of persistent assistants. If a company introduces a software factory, people start working within that factory's architecture.

Those products are specific implementations of broader engineering concepts. They don't necessarily mark the boundaries of what can be engineered. I'm interested in what exists underneath those abstractions.

## The IT adoption mindset

Some of the approaches I've seen seem to follow a traditional enterprise IT adoption pattern: identify a business problem, evaluate available products, adopt a suitable one, integrate it, configure it, and set standards for how it's used.

That's a legitimate and necessary discipline. An organization doesn't need to engineer every technology it uses.

But I started asking why software engineers should approach AI only that way. AI isn't just another product to deploy. Language models are a computational capability that new software systems can be engineered around. There's a difference between using AI to operate inside an existing software ecosystem and engineering the ecosystem through which AI operates. I think that difference matters.

## Adoption versus engineering

| Adoption-oriented questions | Engineering-oriented questions |
| --- | --- |
| Which AI product should we use? | What capabilities can we engineer? |
| How do we configure an existing agent? | How should an agent be architected? |
| Which model gives better answers? | What conditions produce reliable outcomes? |
| How many autonomous sessions can we run? | What's the right execution architecture? |
| How do we use the provided memory feature? | How should memory and knowledge be managed? |
| How do we adopt the available orchestration features? | How should orchestration itself be engineered? |
| How do we automate existing processes? | Should the production process be redesigned? |
| How do we standardize product usage? | How should execution protocols and interfaces be standardized? |
| How much code can AI generate? | How efficiently can verified outcomes be produced? |

These aren't mutually exclusive. An engineer can adopt existing technology while also building independent capabilities. The distinction is how deeply the underlying system is understood and how much of its architecture the engineer can control.

## More models or better conditions?

One approach I've seen uses different models to raise the odds of a correct answer. One model answers, another critiques, and further models or reasoning passes try to reconcile the differences. I understand the appeal. Models have different strengths, and independent reasoning can catch mistakes another model missed.

But I wonder whether we focus too much on weighting toward correct answers with more intelligence, and too little on engineering the conditions around the reasoning. A wrong answer can come from many places:

- The agent had insufficient context.
- It relied on stale information.
- It lacked the right tools.
- It misunderstood the architectural constraints.
- The requirements were ambiguous.
- Its output wasn't independently verified.
- The execution environment let it keep reasoning despite missing information.

Asking another model to review the answer may not fix any of those causes. It may just add another reasoning process working under similar limits, and multiple models can agree on a wrong conclusion.

Instead of only asking how to get better reasoning, I want to ask how the system around the reasoning can be engineered to produce more reliable outcomes.

## Engineering reliability with tools we already have

Software engineers already have mechanisms for reliability: explicit contracts, tests, structured data, validation rules, state management, logging, monitoring, and error handling. I'm interested in how they can complement AI reasoning.

- Instead of asking an implementation agent whether its work is correct, the system runs the tests independently.
- Instead of trusting a research agent's conclusions, the system requires supporting evidence and verifiable sources.
- Instead of expecting an architecture agent to remember past decisions, the system gives it access to maintained architectural knowledge.
- Instead of retrying a failed objective indefinitely, execution policies decide when to stop or escalate.

More model reasoning can still be valuable. The question is when additional intelligence is actually needed and when conventional software engineering is more efficient or more reliable. I want to explore the relationship between intelligent reasoning and deterministic engineering mechanisms.

## My frustration with out-of-the-box subagents

Part of this comes from my own experimentation with AI development tools and subagents. I've had research and validation agents produce unreliable conclusions. An agent can give an answer that sounds confident without adequately supporting it.

That's especially a problem when the agent's role is supposed to make other agents more reliable. If I delegate research or validation to an unreliable component, I may add false confidence to the whole system.

It made me ask what I actually control when I configure a subagent. Defining an architect in an agent Markdown file can set its instructions, responsibilities, and available capabilities. But the agent still runs inside the surrounding execution environment. Its context management, session lifecycle, knowledge retrieval, memory, delegation, and failure recovery may depend on mechanisms set by the product.

Changing the instructions may improve behavior, but instructions alone may not fix problems caused by the surrounding architecture. That led me to separate configuring an agent from engineering one.

## Configuring an agent versus engineering one

A configured subagent runs inside an existing agent runtime. That's enough for many objectives. A programmable agent built with an SDK could give more control. A custom agent runtime could give even more control over how intelligence is incorporated into a system. These are different levels of architectural ownership.

A custom agent could let me engineer:

- Context acquisition and management.
- Knowledge retrieval.
- Persistent memory.
- Tool access.
- Execution state.
- Resource budgets.
- Structured outputs.
- Evidence collection.
- Verification.
- Failure handling.
- Retries and termination.
- Human escalation.
- Communication with other software components.

The agent could still use Markdown files or other declarative configuration for its instructions. The difference is that the instructions become one component of a larger architecture rather than the whole agent.

I don't need to rebuild every part of an existing runtime. The question is whether I can control the mechanisms that materially affect an agent's behavior and reliability.

## The agent is not the model

Another realization was that intelligence and agent architecture can be treated as separate engineering concerns. A language model provides reasoning. The agent decides how that reasoning is applied inside a software system. The surrounding architecture determines what information is available, which tools can be used, what responsibilities are assigned, how work is verified, and how execution is managed.

So an agent doesn't have to be permanently tied to one model. An independently engineered agent could use different intelligence providers depending on the objective, while its architecture, knowledge, policies, and specialized capabilities stay under the engineer's control.

- A new model could improve the agent's reasoning without redesigning the agent.
- A cheaper model could be used when it's good enough.
- Different providers could be compared within the same surrounding architecture.

Complete interchangeability may not be possible. Providers expose different capabilities, APIs, context limits, tool behaviors, and execution environments. I want to find out how much architectural independence is practical.

## Capabilities that persist

If agents were independently engineered and maintained, improvements could accumulate outside the model. An architecture agent could gain increasingly useful knowledge about a system. A research agent could gain better evidence collection and evaluation criteria. An implementation agent could gain specialized tools and execution policies.

The agents would become reusable engineering assets instead of temporary sessions that keep starting without the relevant institutional knowledge.

That changes how I think about investing time in AI. Instead of only learning to operate the latest commercial product, I could build capabilities that stay useful across generations of AI technology. Part of the value would live in the surrounding software, maintained knowledge, evaluation infrastructure, and proven execution strategies.

## Commercial products as abstractions

Products like Claude Code, persistent AI assistants, configurable bots, and managed agent platforms are useful abstractions. They give access to sophisticated capabilities without building the infrastructure underneath.

I started wondering whether some of these products are mostly simplified representations of mechanisms that could be engineered directly:

- Persistent assistants can be understood partly through stored knowledge, scheduled execution, tool access, and ongoing state.
- Subagents can be understood partly through delegation, specialized instructions, scoped capabilities, and separate execution contexts.
- Managed factories can be understood partly through orchestration, scheduling, state management, and resource allocation.

That doesn't make these products useless or gimmicks. Their value comes partly from hiding a lot of complexity and reducing the engineering burden. But as an engineer, I want to understand the mechanisms under the abstraction. That understanding would help me decide when a product is enough and when its architectural limits justify building something myself.

## Owning the right parts

Technological independence doesn't require reinventing everything. Commercial models, runtimes, tools, and infrastructure provide enormous value, and good engineering recognizes when existing components already meet the requirements.

The question is which capabilities I want to control. Assets that could be worth owning:

- Agent architectures.
- Specialized capabilities.
- Persistent knowledge.
- Tool integrations.
- Engineering standards.
- Execution policies.
- Orchestration strategies.
- Factory configurations.
- Evaluation infrastructure.
- Benchmark workloads.
- Historical performance data.

The intelligence could come from external providers, and the execution infrastructure could include commercial products. The system could stay adaptable because its important architectural decisions and accumulated knowledge wouldn't be inseparable from one vendor. That's selective ownership, not complete independence.

## When vendors ship their own factories

As AI products improve, companies may release increasingly capable agentic software production platforms. A company with an established ecosystem of developer tools, cloud infrastructure, identity management, source control, and AI services is well placed to integrate all of it.

A commercially available factory doesn't mean every objective should run through it. A general-purpose factory may do well across many workloads and still be unsuitable or inefficient for specialized ones.

That's true throughout software engineering. Established databases, frameworks, and cloud services don't remove the need for architecture or judgment. Engineers still decide which components fit and how to combine them. I think the same opportunity exists in agentic engineering: commercial factories could become components within a larger ecosystem of interchangeable production strategies, custom factories could be built where they provide measurable value, and independent evaluation could decide which performs best under particular constraints.

The point isn't to compete with every commercial AI product. It's to build an engineering foundation that can take in improvements from those products without giving up control of the whole system.

## The engineer I want to be

A personal realization came out of this. I've been thinking about the difference between what my employer needs me to become and what I want to become as an engineer.

Every organization has its own business objectives and its own approach to adopting technology, and it's understandable that it wants employees to build capabilities that directly support its operations. But I don't want my professional identity to be defined only by my employer's business domain, internal deployment needs, or preferred AI products.

I'm a software engineer. My employer is where I currently apply that discipline. The systems I maintain are examples of problems I've worked on, not the boundaries of what I can do.

I want knowledge that transfers across companies, technologies, and industries. I want to understand software systems deeply enough to build new capabilities on my own. That feels especially important as organizations restructure their development practices around AI. If an engineer's role shifts toward operating predefined AI tools and managing business-specific execution, I want to make sure my technical growth isn't limited to that direction. I'm interested in engineering the systems that make those capabilities possible.

## Why the distinction matters to me

I think this is part of what's been bothering me about some of the adoption approaches I've seen. The excitement centers on what the available tools can do. How many autonomous sessions can run? How much code can be generated? How can different models collaborate? How can existing business processes be automated?

Those are reasonable questions. I find myself asking different ones:

- How should the individual agents be engineered?
- What should their memory and knowledge architecture look like?
- How should their execution be constrained?
- How should autonomous work be independently verified?
- How should specialized agents be organized?
- How should production strategies be evaluated?
- Which components should be interchangeable?
- How can the overall system become more efficient?

I don't know everything other engineers or organizations are exploring internally. Some of them may be working on these same problems. The difference I've noticed is in the kind of problems that personally interest me. I'm less interested in only adopting what commercial AI companies provide and more interested in understanding how those capabilities can be engineered, extended, and combined.

## Where this sits

The work I'm drawn to spans several established disciplines:

- **Software engineering** provides the development and architectural practices.
- **Distributed systems** provides principles for coordinating workers, managing state, handling failures, and organizing execution.
- **Applied AI** provides ways to integrate reasoning into software systems.
- **Platform engineering** provides principles for reusable infrastructure and execution environments.
- **Industrial engineering and operations research** provide perspectives on resource allocation, production efficiency, scheduling, and optimization.

The boundaries blur once intelligent workers become part of larger software systems. I don't see this as leaving software engineering to become an AI engineer. I see it as exploring a new class of software systems that AI makes possible.

## What I want to explore

I want an engineering mindset that doesn't let the current generation of commercial AI products set the limits of my technical imagination. I want to understand the principles behind those products, use them where they fit, and engineer the mechanisms that provide real value myself.

The goal isn't to reject established tools. It's to avoid confusing proficiency with those tools for mastery of the underlying discipline. A new AI product can introduce a useful implementation of an idea. As a software engineer, I should also be able to question that implementation, understand its tradeoffs, explore alternatives, and decide whether something more effective can be built.

## Open questions

- Are software engineers focusing too heavily on adopting available AI products?
- When does configuration stop being enough?
- Which parts of an agentic system are worth engineering independently?
- When do commercial abstractions reduce complexity, and when do they limit important capabilities?
- Can reliability be improved more efficiently through architecture than through more model reasoning?
- How should persistent knowledge be engineered?
- Which capabilities can stay independent of intelligence providers?
- How much vendor independence is practically achievable?
- When does custom infrastructure justify its development and maintenance cost?
- Can independently engineered agents and factories stay valuable as commercial products improve?
- What technical knowledge will still transfer after the current generation of AI products changes?
- How should engineers balance adopting technology with independent technical exploration?
