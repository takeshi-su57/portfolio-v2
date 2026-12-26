---
title: "The Rule I Broke After Shipping V2"
part: 3
partTitle: "The High"
chapter: 10
period: "Aug – Sep 2025"
summary: "V2 made the system multi-platform and the GMX backtest looked strong. I went live too fast and lost most of the account in September 2025."
---

By August 2025 LuckyPlans, my copy trading system for perpetual DEXs, had been trading live on Gains Network for a few months, with results far below its backtest. The main finding from that period was that a single DEX no longer had enough strong traders to copy. The response was V2, a multi-platform version of the system. This chapter covers how V2 was built, and how I then lost most of the trading account soon after running it live.

## Why V2 was needed

Gains Network had been the right place to start. It gave me contracts to study, event logs to index, trader histories to analyze, and a real environment for the first version. By mid-2025, though, the backtests and live execution disagreed, and a backtest on recent data suggested that the pool of strong traders on the platform had thinned.

The goals for V2 followed from that:

- support for multiple perp DEX platforms, not one
- support for multiple chains
- support for multiple collateral types
- a more flexible architecture that could serve as a base for later platforms

## Adapters instead of a rewrite

Before writing code I went back to research, this time on how perp DEXs work in general: how they represent positions, markets, collateral, fees, liquidations, trader histories, and PnL, and what they emit as on-chain events. Each protocol has its own design. The question for LuckyPlans was how to add a platform without rebuilding the system each time.

A full rewrite was tempting, as it usually is when a codebase has grown under pressure. I decided against it. A rewrite would have taken longer and would have brought most of the old problems along with it.

The path I chose was to keep the core and isolate what differs per protocol. Each platform gets its own event parsers, ABIs, and a platform adapter. Above that layer, the core concepts stay shared: traders, events, leaderboards, bots, plans, and backtests. Adding a DEX then means writing its platform layer, while the rest of the system keeps working on the common model. It was still a large refactor, but it was a real improvement. LuckyPlans was no longer a Gains Network tool.

## GMX and a backtest I trusted too quickly

GMX was the first target. If one platform did not have enough good traders, GMX would widen the search. I built the integration, connected the data flow, and ran the backtest.

The result was much better than on Gains Network alone, with many more strong leaders and more active behavior to select from. It appeared to confirm the whole reasoning behind V2: the architecture worked, the integration worked, and the wider trader universe looked richer.

A disciplined operator would have treated this as the start of an observation period. I started executing with real assets immediately. It did not feel reckless at the time, because I had already been through RPC failures, vault logic bugs, broken leader links, and one round of backtest-versus-live disappointment, and I believed those lessons were now built in. Technically many of them were. But a better architecture says nothing about whether a strategy is safe, and I let one stand in for the other.

## What happened with real money

Live behavior diverged from the backtest at once. There were too many signals and too many positions, and no profit. More signals and more positions did not mean more edge.

I read this as a configuration problem and changed the main settings. That was the second mistake. Adjusting core parameters on a live account, under pressure, with no fresh validation, is not optimization. It replaces a tested configuration with an untested one at the worst possible moment.

One day in **September 2025** I checked the account and found it had fallen by almost half. I was shaken, and I kept the strategy running anyway. I had seen drawdowns recover before, in backtests and once in live trading, and I told myself this was the same pattern. That was the third mistake. A week later, most of the assets were gone.

## The rule I actually broke

The sequence is short enough to list.

1. I went from one good backtest straight to real capital, with no observation period.
2. I changed the main settings during a live drawdown.
3. I kept running the strategy after losing almost half the account.

None of these is a software defect. The honest summary is not that the system failed; it is that the system became more capable while my process for validating and operating it stayed the same. Blaming only the code would have produced engineering lessons and missed the more expensive ones.

> The more powerful a system becomes, the more its operating rules matter. A bigger system does not protect you from bad decisions; it can amplify them.

I still think V2 was the right technical direction. LuckyPlans needed multi-platform support and cleaner abstractions. The error was treating a technical upgrade as validation of the strategy. A backtest can compare strategies, reveal patterns, and rule out some bad ideas. It cannot guarantee a result, remove execution risk, or predict how the operator behaves while money is disappearing.

By the end of September 2025 the first approach to copy trading was finished. The V2 architecture was real, and so was the loss. What remained was a more capable system and a clear understanding that the problem was larger than code: strategy validation, risk control, and discipline under pressure all needed rethinking.
