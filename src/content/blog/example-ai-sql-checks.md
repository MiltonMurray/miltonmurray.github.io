---
title: What I check before trusting AI-generated SQL
description: >-
  AI agents write SQL fast. Here are the five checks I run before any of it
  touches production.
pubDate: 2026-12-01
updatedDate: 2026-12-08
tag: Agentic Engineering
cover: /uploads/example-ai-sql-checks-cover.png
coverAlt: A SQL query marked as an agent draft beside a five-item review checklist
aiUse: outlining and editing
draft: true
---
> **Example**
> This shows the format and tone of a finished post.

AI agents are now the fastest way I know to get a first draft of a query. They're also the fastest way I know to ship a slow, wrong, or dangerous one. The draft isn't the problem. Trusting it is.

## 1. Does it return the right rows?

The query compiling is not evidence it's correct. I run it against a copy of production data next to the query it replaces, and diff the results.

```sql
-- Rows in the new result that aren't in the old one
SELECT order_id FROM #new_result
EXCEPT
SELECT order_id FROM #old_result;
```

## 2. What does the plan look like?

Generated queries love functions on indexed columns and accidental scans. I read the actual execution plan and look for table scans on large tables, key lookups inside loops, and implicit conversions.

## 3. Is it safe to run twice?

Anything that writes data has to be idempotent. Retries happen, from queues, schedulers and people.

```csharp
// Skip updates we've already applied
if (shipment.Version >= incoming.Version) return;
shipment.Apply(incoming);
```

## 4. What happens with bad input?

NULLs, empty strings, duplicates, timezone edges. I ask the agent for the nastiest inputs it can think of, then check the query against them myself.

## 5. Could I explain it in a code review?

If I can't walk a teammate through every line, I don't understand it well enough to own it.

## The point

> **Key takeaway**
> The agent saves me the typing. It doesn't save me the thinking.
