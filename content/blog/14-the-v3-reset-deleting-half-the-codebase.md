---
title: "The V3 Reset: Deleting Half the Codebase"
part: 5
partTitle: "The Reset"
chapter: 14
period: "May 2026"
summary: "In May 2026 I restarted LuckyPlans as V3 by removing almost half the codebase and narrowing the product to two things: leaderboards and simulation."
---

By May 2026, LuckyPlans had been a copy trading proof of concept, a leaderboard engine, a backtesting system, a real-money experiment and a multi-platform V2 architecture. The live execution period had lost money. The V2 expansion had made the system technically stronger and operationally more dangerous. Months of strategy research had shown how fees, spread, slippage and overfitting can make a backtest look far better than reality. I had good reasons to stop, and the question that month was a plain one: throw the project away, or rebuild it properly.

## Why I kept going

I decided to continue because the underlying problem still looked real after the first version of the plan had failed. Public on-chain trader behavior was still valuable data. The leaderboard was still useful. Simulation still made sense as a way to study that data, and the copy trading engine still existed and worked. I also understood the project better than I had when I started it.

What I could not do was rebuild it in the same shape. That constraint defined V3.

## Deleting what was once reasonable

Reading the V1 and V2 code was like reading a log of my own decisions. There was a real trading execution UI from the period when I wanted to prove the system with live funds. There was complex plan management from the time I believed multi-trader plans would be the main user experience. Around those sat bot settings, platform abstractions, strategy research components, admin tools and internal flows.

None of it had been added carelessly, and that was the difficulty. Bad features are easy to delete. The hard ones are the features that were reasonable when they were written. Together they meant LuckyPlans was trying to be a copy trading engine, a portfolio planner, a strategy research lab, a multi-platform infrastructure layer, an admin dashboard and a private trading cockpit at the same time. That is a great deal of surface area for one person to keep moving.

The first serious V3 work was not a feature. I removed **almost half of the codebase**.

Old modules went. Backend services became smaller. Unused flows disappeared, some database models were simplified, APIs were refactored, and the frontend lost pages. Internal tools that had once felt important were removed or moved out of the main product path.

Deleting code you worked hard to write is an odd experience. I could remember the night each module was built and the reason it had seemed necessary. The test I applied was whether it still helped the product explain itself, and a lot of it did not. The aim was not a smaller ambition. It was to remove the weight that kept the actual product from being visible.

## From private cockpit to public product

The most visible change was moving the interface from a dark theme to a light one. That sounds cosmetic, but it marked a change of audience.

The old LuckyPlans looked like a private control room: dark screens, logs, dashboards and execution flows. That suits a founder alone at night trying to understand why a bot did something strange, and for most of the project that founder was the only user. V3 had to be something a stranger could open and explore without a two-hour briefing from me. The product's implicit message changed from *connect funds and trust the engine* to *look at the data, study the behavior, understand the simulation*.

## Leaderboards and simulation at the center

With the surface area reduced, V3 focused on two things.

**Leaderboards** stayed because trader behavior was still the starting point. Analyzing traders had never been the mistake. The mistake was assuming that a great-looking trader was automatically a good copy target.

**Simulation** became the second pillar because it changed what the product asks of a user. The earlier versions effectively ran on a three-step flow that moved too fast. V3 put more steps between a signal and any capital.

| | Product flow |
| --- | --- |
| V1 and V2 | Find signal, build plan, execute |
| V3 | Study behavior, simulate first, observe results, validate harder, consider execution later |

In practice this meant the product did not open by asking for a deposit, a wallet connection or trust. It opened by showing behavior: inspect traders, look at simulated plans, and see what the system does before anything real is at risk. The copy trading engine was kept, but it was no longer what the product led with. Real execution was to follow stronger validation, not come before it.

## What the reset established

The earlier stages each contributed something. V1 taught me the system. V2 taught me the danger of scaling complexity too early. The trading losses taught me to respect execution risk, and the failed backtests showed how easily data produces false confidence. Work on an AI-agent product before the reset had convinced me I could rebuild faster and more cleanly than the first time.

The main thing V3 changed was the order of work: make the data understandable, make simulation useful, validate behavior carefully, and only then discuss execution. That order is less exciting than going live, and I had by then developed a real appreciation for plans that are merely not stupid.

> V3 did not start with a new feature. It started with deletion, because the vision had finally become clear enough to show what no longer belonged.

At the end of May 2026 the codebase was roughly half its former size and the product had a single direction. The next month went into making that direction public.
