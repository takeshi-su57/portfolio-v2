---
title: "The Hardest Bug Was My Own Assumption"
part: 4
partTitle: "The Edge"
chapter: 11
period: "Oct – Dec 2025"
summary: "After live copy trading failed, I spent three months finding out why. The fault was not in the code but in assuming a strong leader is a safe copy target."
---

By October 2025, LuckyPlans, my copy trading system for perpetual DEXs, was in better technical shape than it had ever been. The second version was no longer tied to one exchange. It had platform adapters, event parsers and a design closer to multi-platform trading infrastructure than a single bot. It had also just failed with real money. This chapter covers the three months after that, when I stopped building and tried to work out why a stronger system had produced a worse result.

## The situation after the failure

Until then the project had been shared. My brother Hiroshi had been involved in the backtest idea, the parameter research, the strategy discussions and the first live execution attempts, and he was often the one slowing me down when I got ahead of the evidence. After the failure he had to step back. He had his own business and responsibilities, and he could return to his previous company. He was disappointed, but his path was clear.

Mine was less clear. Earlier in 2025 I had left stable company work because I did not believe LuckyPlans could succeed as a part-time project. That made the failure more expensive, because I now needed two things at once: an explanation and an income. For a while my days went to finding work and my nights went to the post-mortem. It was a low period, and I spent part of it asking whether LuckyPlans was still a startup direction or had become an expensive hobby with a very serious backend. The two look alike from the outside. The difference is whether the work is moving toward evidence or protecting the founder's belief, and at that point some of mine was doing the second.

## Researching why copy trading fails

I made one rule for the night work: no new features, no refactor, and no new version number offered as a cure. Before the failure I had researched contracts, leaderboards and backtesting because I wanted to build. Now I was researching the opposite question, which was why copy trading so often does not work.

I read accounts from other copy traders and articles on the subject, and the same pattern kept appearing. It was uncomfortable mostly because it matched my own experience:

- A public trader looks excellent, with a steadily rising PnL curve and an attractive win rate.
- Followers arrive after the good part of the curve is already visible.
- Then something changes: one large loss, a shift in market regime, or a move to another venue.
- Meanwhile the copier's execution is worse than the leader's, because fees, spread, slippage, timing and liquidation risk all take a share.

From a distance, copy trading looks like borrowing someone else's skill. Up close it is often borrowing someone else's risk after the reward has already been advertised.

## Two problems with public leaders

The first problem is durability. If a trader is consistently profitable and safe to copy, there is little reason for that opportunity to stay public and easy. Good traders can hide, move platforms, change behavior or simply lose the edge that made them attractive. I still think leaderboards are valuable, but a leaderboard is a snapshot, and I had been treating it as a forecast.

The second problem is the smooth curve itself. Many traders I studied looked stable for weeks or months and then gave back a large part of their profit in one aggressive position or one reversal. A clean PnL curve shows the risks that have already appeared and says nothing about the ones that have not. A follower also never joins at the start of a trader's edge. They join once the trader looks good enough to follow, which can mean arriving late for the edge and early for the collapse.

## Rewriting the assumption

By November and December I understood that the thing I was debugging had changed. It was no longer the indexer, the bot, the vault logic or a platform adapter. It was the mental model that had made me expect the system to work at all. Code tells you when it is wrong: the compiler complains, the test fails, the logs fill up. An assumption sits quietly under every decision until the result contradicts it.

| | Assumption |
| --- | --- |
| Before | If I can find great traders, analyze them well and copy them through a strong system, LuckyPlans creates value. |
| After | If I can identify the strategy behind a trader's behavior, check that it survives different market conditions, model realistic execution costs and operate with strict risk discipline, then LuckyPlans may create value. |

The second version is harder to put on a landing page, but it is the one the evidence supported.

> A leader is not a strategy, a leaderboard is not proof, a backtest is not a guarantee, and a working system is not automatically a winning plan.

## Where this left the project

The failure had real technical contributors. Server issues, RPC problems and individual settings all mattered, but none of them was the root cause. I had trusted the idea of a great-looking leader too much, and no amount of engineering quality could compensate for that.

The research did give me a direction. If profiles, win rates and PnL curves were not enough, I needed to understand what my leaders were actually doing: whether they were following trends, fading moves, trading ranges, or increasing risk after losses, and whether they were skilled or simply in the right market at the right time. That question led me into algorithmic trading, and it is what moved LuckyPlans from copying traders toward studying strategies.
