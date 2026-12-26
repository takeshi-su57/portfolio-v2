---
title: "From 10 Hours to 3 Minutes: Building the Leaderboard"
part: 2
partTitle: "The Build"
chapter: 5
period: "Late 2024 – Early 2025"
summary: "Building a multi-chain trader leaderboard from raw Gains Network events, and cutting its rebuild from almost 10 hours to under 3 minutes."
---

LuckyPlans is a copy trading platform built on public on-chain trading data. Once its first proof of concept could copy a trader's position on testnet, an obvious gap appeared: the system could copy a trader, but it had no way to decide which one. A copy engine without trader discovery is like a search engine with one result. That gap led to the leaderboard, which I expected to be a table with some filters and which turned out to be the project's first real data infrastructure problem.

## Why a top 10 was not enough

Existing perp DEX leaderboards are useful, but they are highlight reels. A top 10 shows the most impressive traders and stops there. LuckyPlans is built around plans that combine several traders, so it needed a much broader set of traders and enough history on each to ask better questions:

- Who is consistent?
- Who is still active?
- Who had one lucky period?
- Who performs across different time windows?
- Who looks strong at first glance and weaker on inspection?

None of those can be answered from someone else's ranking of ten addresses, so I decided to build my own leaderboard from the underlying data.

## Indexing the raw history

The only source I trusted was on-chain history. I did not want to depend on screenshots, summaries or another platform's limited ranking. That meant fetching trade events from each smart contract's deployment date up to the present. At the time, Gains Network activity was spread across several chains, including Polygon, Base, Arbitrum and ApeChain.

That made the leaderboard a multi-chain indexing problem. Each chain had its own block ranges, RPC behavior, event history and sync state, and on most days at least one of them behaved differently from the rest.

In the beginning I followed the Gains Network event type system directly. It was the practical choice: before designing an ideal internal model, I needed to capture the raw data faithfully. The pipeline was four steps, each simple to state and slow to get right:

1. Fetch the events.
2. Decode them.
3. Store them.
4. Calculate trader performance from the stored history.

## The first build: 10GB and 10 hours

The first full historical build worked. The trade history database grew to almost **10GB**, and building the leaderboard from the historical logs took almost **10 hours**.

I was pleased for a short while, because the data was there and the leaderboard existed. Then the problem became clear. A leaderboard that takes 10 hours to rebuild cannot stay fresh, and this one was not decoration. It was meant to support trader discovery, plan creation, simulation and eventually strategy research. Rebuilding everything from zero on every run was not something I could build a product on.

## The incremental redesign

The redesign started from one question: what actually changes each day? Most of the data does not. Yesterday's closed trades do not need to be rediscovered, and last month's events do not need to be reprocessed because a new day has started.

So I rebuilt the leaderboard around snapshots and incremental updates. The first full build still has to be heavy, because the complete history must be processed once. After that, each run only asks what changed since the last snapshot. It carries forward the previous leaderboard values, applies the new daily activity, updates each trader's accumulated performance, and saves the next snapshot.

| | Full rebuild | Incremental update |
| --- | --- | --- |
| Input | All events since contract deployment | Previous snapshot plus new daily activity |
| Run time | Almost 10 hours | Less than 3 minutes |
| When it runs | Once, for the initial build | Every day |

The speedup mattered less as a benchmark than for what it allowed. With a 3-minute update, LuckyPlans could maintain daily rankings, expose a far wider set of traders than a top 10, and keep the data fresh enough for discovery and simulation.

## What the leaderboard gave the product

The executor answered whether the system could copy a trade. The leaderboard answered a better product question: who the system should study first. It gave LuckyPlans a memory by turning scattered on-chain events into structured trader history, and it became the base for comparing behavior, building plans and testing ideas before any real execution.

It also set the tone of the product. LuckyPlans was not supposed to say that a trader looks profitable and should be followed. It was supposed to present the data and the behavior and let the comparison be made on evidence, which is less exciting and considerably more useful.

> A leaderboard looks like a table. Making that table reliable took multi-chain indexing, historical event processing, database design, snapshot logic, duplicate protection and incremental updates.

After this work LuckyPlans had more than an executor. It had a data layer, a history layer and the beginning of trader discovery, and going from 10 hours to 3 minutes is what moved it from a side experiment toward infrastructure that could grow.
