---
title: "Shipping sync rewrite: from a 4-hour batch job to near-real-time updates"
summary: >-
  Built an incremental shipping sync that brought shipment updates from hours to
  minutes and runs without manual attention.
domain: E-commerce fulfillment
year: "2025"
role: "Lead engineer: owned design, implementation and rollout"
stack:
  - .NET 8
  - C#
  - SQL Server
  - Azure Service Bus
timeline: 10 weeks
aiAssisted: true
order: 1
diagram: /uploads/example-shipping-sync.png
diagramCaption: >-
  Before and after: a nightly batch export replaced by change capture, a queue
  and an idempotent consumer.
metrics:
  - value: 4h → 6m
    label: Time for a shipment update to reach the storefront
  - value: "0"
    label: Manual interventions needed in the 3 months after launch
  - value: -70%
    label: Database load during the old batch window
ai:
  summary: >-
    Agents handled the repetitive groundwork. I owned the design, the
    data-safety rules, and every change that touched production.
  delegated: >-
    Mapping the legacy job's SQL, generating test fixtures, first drafts of
    integration tests
  reviewed: >-
    Every generated query against production plans, idempotency and retry logic,
    the cutover runbook
  proof: >-
    Parallel run for 2 weeks with row-by-row diffing; zero mismatches before
    cutover
draft: true
---
> **Example**
> Every detail here is made up to show the format.

## The goal

Customers needed shipment updates within minutes of a package moving, not the next day. As order volume grew, the nightly export that published shipping status was getting longer and heavier on the orders database. The goal was a sync that kept pace with the business and needed no manual attention.

## Constraints

- **No downtime.** The storefront and warehouse systems had to keep running throughout the migration.
- **Shared database.** Other teams depended on the same orders tables, so I couldn't change their schema.
- **Peak season in 12 weeks.** The new system had to be stable before holiday volume arrived.

## My role

I owned the rewrite end to end: the design, the implementation, the rollout plan and the on-call handoff. I worked with the warehouse systems lead on carrier data, and with our DBA on indexing and load testing.

## Approach and tradeoffs

I replaced the full nightly export with an incremental sync. Shipment changes are captured as they happen, published to a queue, and applied by an idempotent consumer, so a retry can never double-apply an update.

> **Engineering decision**
> Chose queue-based incremental processing over optimizing the nightly job. Trade-off: more moving parts to operate, in exchange for minutes instead of hours.

**Alternatives I rejected:**

- **Optimizing the batch job.** Faster queries would have shortened the window, but customers would still wait up to a day for an update.
- **Calling the carrier APIs directly from the storefront.** Simple, but it would have tied page loads to third-party uptime and rate limits.

## Reliability

- **Parallel run.** The new sync ran beside the old job for two weeks, with a diff job comparing both outputs row by row.
- **Safe retries.** Every update carries a version, so the consumer ignores anything it has already applied.
- **Recovery.** Failed messages land in a dead-letter queue with an alert and a one-command replay tool.

## Result

The new sync shipped behind a feature flag with zero mismatches in the parallel run. After launch, updates reached the storefront in about six minutes and the sync ran without manual attention.

## What I would do differently

I'd bring the support team in earlier. Their view of customer questions turned out to be a clear measure of success, and I only started tracking it halfway through the project.
