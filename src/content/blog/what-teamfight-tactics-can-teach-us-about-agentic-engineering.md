---
type: note
title: "What Teamfight Tactics Can Teach Us About Agentic Engineering"
description: "How the strategy of a competitive game is making the new age of software engineering fun for me."
pubDate: 2026-12-12T09:00:00-05:00
tag: "Agentic Engineering"
series: "Agentic Engineering Perspectives"
aiUse: "organizing and editing my own brain dump"
draft: true
---

I've noticed that I'm starting to approach agentic engineering the same way I approach Teamfight Tactics, and it's making the work more fun.

When I play TFT competitively, most of the enjoyment isn't the playing itself. It's understanding the system behind the game: the mechanics, which builds work and why, where a composition falls apart, how to manage my economy, and how to find an edge other players miss. I like taking a composition apart to see what makes it strong.

Working with AI is giving me that same feeling. New models, tools, agents, and execution strategies keep arriving, each with its own strengths, weaknesses, and costs. Every release feels like a balance patch, and I catch myself researching it the way I would a new set:

- What's available now?
- How do these pieces interact?
- What's the strongest combination?
- What is everyone else overlooking?
- Can I get a better result with fewer resources?

Software engineering is changing fast, and a lot of that change could feel like pressure. Framing it as a strategy game turns it into something I want to dig into.

## Theorycrafting a composition

In TFT, I theorycraft before and during a game: how units, traits, items, and economy decisions could combine into something stronger than the sum of its parts. The strongest single unit doesn't make the strongest team. A weaker unit can be worth more because it fits what the others need. An expensive unit isn't always worth the gold.

Building with agents scratches the same itch. The most powerful model isn't automatically the best choice for every job. A specialized agent on a cheaper model, with the right tools and instructions, can be the better pick. Two agents can complement each other, or step on each other and waste effort. Figuring out which is the fun part.

| Teamfight Tactics | Agentic engineering |
| --- | --- |
| Gold economy | Token, compute, time, and money budgets |
| Units | Specialized agents |
| Traits and synergies | Capabilities that complement each other |
| Items | Tools, skills, memory, and knowledge |
| Team compositions | Agent setups and orchestration strategies |
| Positioning | Execution order, dependencies, and responsibilities |
| Pivoting | Changing strategy when the situation changes |
| Meta | What currently works best |
| Balance patches | New models, tools, APIs, and pricing |
| Min-maxing | Getting the best outcome under constraints |

These are analogies, not technical equivalences. But they map closely enough that the same instincts carry over.

## Managing the economy

Half of being good at TFT is economy: knowing when to save, when to spend, and when spending more won't change the outcome. Agentic work has the same tension. Every model call, reasoning pass, agent session, and validation step costs something. Sometimes spending more gets a much better result. Often it barely moves the needle.

So I find myself asking economy questions:

- Is this worth the expensive model, or will a smaller one do?
- Does this agent need more context, or is it already enough?
- Should these run one after another or at the same time?
- Is a second agent adding value, or just cost?
- Would plain deterministic code beat AI reasoning here?
- When should an agent give up and hand off to me?

Treating those as strategic decisions instead of settings to max out is a big part of what makes this enjoyable.

## A bigger board isn't a better build

I see a lot of excitement about running huge numbers of agents at once. My instinct comes straight from the game: a board full of expensive units isn't automatically a strong composition.

If one setup uses twenty agents and another uses five, I want to know which one actually won. Which produced better software, finished faster, needed less rework, and needed less of my time? The number of agents alone doesn't tell me. The result does.

## Learning the meta

What keeps a competitive game interesting is that the meta keeps moving. A patch drops, the strongest builds change, and the players who understand why things work adapt fastest. Memorizing last week's best build doesn't help for long.

AI moves the same way. A new model changes the economics of a workflow. A new tool makes a step unnecessary. That could be exhausting. Through the lens of the game, it's the opposite: every change is a new puzzle and a chance to find a better build before everyone else does. I'd rather understand the principles behind what works than depend on one setup that happens to work today.

## Keeping score

Games are fun partly because you can see whether you're improving. I want that in my engineering too. Not counting lines of code or agents, but tracking things that show whether a setup is actually better:

- Did it produce a working, verified result?
- What did it cost?
- How long did it take?
- How much did I have to step in?
- Would it work again on the next task?

Having a way to compare one approach against another is what turns experimenting into a game I can get better at.

## Where the analogy stops

Software engineering isn't a game with fixed rules and a clear scoreboard. Requirements are fuzzy, quality is hard to measure, and some consequences show up months later. Agents aren't predictable units either. The same setup can behave differently from one run to the next.

I'm not trying to turn engineering into a video game. I'm borrowing the parts of competitive games I already love, the theorycrafting, experimenting, optimizing, and adapting, and bringing that mindset to work I want to get better at.

## What I want to explore

I want to keep treating this new era of software engineering as a strategy game I enjoy studying. Learn the pieces, test compositions, manage the economy, adapt to the meta, and keep score honestly. If it stays fun, I'll keep getting better at it.

## Open questions

- How do I tell when adding another agent actually helps?
- What's a fair way to compare two setups against each other?
- Which of my game instincts transfer, and which mislead me?
- How do I keep score without optimizing for the wrong numbers?
- How do I keep up with a fast-moving meta without chasing every new release?
