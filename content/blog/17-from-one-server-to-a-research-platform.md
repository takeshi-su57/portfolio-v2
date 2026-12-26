---
title: "From One Server to a Research Platform"
part: 6
partTitle: "Now"
chapter: 17
period: "Late 2026"
summary: "By December 2026 LuckyPlans runs studies on a fleet of approved nodes, exposes its research tools to AI agents, and still sends no live orders."
---

In mid-2026 LuckyPlans was a simulation-first product with one rule: an idea has to survive validation before it gets real money. The second half of the year went into building the machinery that rule needs. This chapter is a snapshot of the platform at the end of 2026, written as an engineer's account of what exists and why it was built in this order.

## Validation became a product feature

Earlier in the project, validation was a habit I tried to keep. Habits fail under excitement, so I moved the rules into the system.

A strategy is now saved as an immutable version made of signals, filters, exits and position sizing. It is backtested on frozen price datasets, and every run records the strategy version, the dataset checksum, the engine revision and the cost models used. To test a candidate properly you register a study and state every threshold before it runs. The frozen candidate is then evaluated once on dates that no earlier study has touched, and those dates are marked as seen.

The verdict comes from the thresholds, not from how I feel about the curve. Missing data, too few trades, or dates that are not unseen make a study **Inconclusive**. Drawdown or liquidations above the stated limit fail it. Only a passing candidate may move to paper trading on live Hyperliquid candles, with simulated fills priced from the public order book.

> The rule I broke in 2025 is now something the software refuses to let me skip.

## A fleet that the server does not have to trust

Parameter searches and replay studies need far more compute than one server has, and the chapter on fee-destroyed backtests ended with me designing a distributed system that looked too heavy for one person. It got built in stages.

Work now runs on a fleet of independent nodes. A node never touches the database or the queues. It holds its own signing key, does nothing until an admin approves it, and talks only to a gateway: it polls for work, claims a task on a short lease, and renews the lease with heartbeats. If a node disappears, its lease expires and the task returns to the queue for another node. A node claims a task only when it already holds the history for that venue and date range and has capacity to spare.

Each node is run by a small host written in Go that supervises the TypeScript engine and carries heartbeats and task polling over gRPC. The split is deliberate: Go controls, TypeScript calculates. The calculation code stays in one language shared with the backend, while process control, upgrades and networking live in a small static binary that behaves the same on Linux, Windows and macOS. Nodes run a pinned, hash-verified runtime, and a fleet upgrade goes to one node first and stops if that node does not come back healthy.

## Research agents as first-class users

The other change is who does the research. The platform exposes its research tools over the Model Context Protocol, so an AI agent with an issued token can check a configuration, start a research run, compare simulations and read the report. There are more than a hundred such tools, and they share one permission list with the web app's API, with ownership, approvals and an audit trail on top.

I treat agents the way I would treat a new team member with a lot of energy: scoped access, a written protocol, and a record of everything they did. Unattended research sessions run on a dedicated host, and the interesting engineering was not the model calls. It was the supervision around them: what a session may start, what needs a human approval, and how a person takes over a session halfway through.

## Operating it alone

A platform with five backend roles, a fleet and unattended agents needs to explain itself, because there is no operations team. Every service writes structured events to one catalog in ClickHouse. Health goals and alerts are defined over those events, and a daily digest arrives on Telegram. Server upgrades are staged, verified against a checksum, backed up, migrated and health-checked, and they roll back automatically if the new release does not stay healthy.

None of this is glamorous. It is what lets one person ship several changes a day to a system that other machines depend on.

## Where it stands

At the end of 2026 the product has a new name, LuckyPlans, and a public description that matches what it does: find traders on perpetual DEXs, replay their trades under your own fees and portfolio limits, and validate a strategy before it trades. It indexes Gains Network, GMX and Avantis across five chains.

It still sends no live orders and holds no venue credentials. Live execution remains in design, behind the same gate described in the previous chapter. After two years, the most useful thing I have built is not the engine that can place a trade. It is the system that makes me prove a trade deserves to be placed.
