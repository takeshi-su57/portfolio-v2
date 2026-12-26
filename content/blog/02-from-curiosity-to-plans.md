---
title: "From Curiosity to Plans"
part: 1
partTitle: "The Spark"
chapter: 2
period: "Late 2024"
summary: "Research into existing copy trading products turned a copy-one-trader idea into the plan model: several bots, weighted by ratio, under one structure."
---

LuckyPlans started from a single question: can I copy a profitable on-chain trader I found on a public leaderboard? Before writing any code I spent time researching that question, and the research changed the product. This chapter covers what I found in the market, why copying one trader looked too fragile, and how the plan model became the core idea.

## The market already existed

The first thing I learned was that copy trading was not a new idea. Binance had copy trading. Copin.io was tracking on-chain traders. Other platforms already offered leaderboards, trader profiles, win rates, realized PnL and follower-style systems. For a short while that was disappointing, in the usual way: you believe you have found an empty island, and a search turns up hotels and an airport.

The disappointment did not last, because the same evidence showed that the demand was real. People understood the concept and already wanted to follow traders. So I stopped asking whether the idea was new and started asking what was still missing, which turned out to be a much more useful question.

## The problem before the copy button

Most copy trading products follow the same flow: find a trader, check the stats, click follow, copy the trades. That simplicity is a strength. But the more products I looked at, the more I became interested in what happens before the follow button:

- How do you discover enough traders to have a real choice?
- How do you compare them beyond one attractive number?
- How do you know a trader is still active, and not just historically impressive?
- How do you test an idea before putting real money behind it?

Copying is the mechanical part. Choosing what deserves to be copied is the hard part, and it is a decision problem, not a button. In trading, the difference between the two gets expensive quickly.

## Why one trader was too fragile

The original idea was to copy one good trader. The weakness is that one trader is a single point of failure. If everything depends on one address, you are trusting that address to keep the same discipline, edge, timing and behavior indefinitely, however good the leaderboard numbers look today.

I did not have a mature risk framework at that stage. I was not yet thinking carefully about slippage, execution delay, market regime changes or hidden tail risk, and those lessons arrived later. Even so, the fragility was obvious enough to change the question from how to copy one trader to how to organize several.

## The plan model

The answer was a **plan**. Instead of one bot following one trader, a plan groups multiple bots under one structure, where each bot follows a different trader or represents a different copy behavior. One trader might be the core of the plan, another an experiment, another a different trading style, and another an interesting record that deserves only a small allocation.

Once several traders are involved, weighting matters. Equal weighting ignores the fact that some traders deserve more confidence than others, so I started thinking in ratios. A simple plan might look like this:

| Trader | Share of plan |
| --- | --- |
| Trader A | 50% |
| Trader B | 30% |
| Trader C | 20% |

There is nothing sophisticated in that table, but it changes what the user is doing. A follow action expresses trust in one person, and it either works or it hurts. A plan expresses how the user wants to structure their exposure, and it can be adjusted, compared, simulated and improved.

> A copy button says "I trust this trader." A plan says "this is how I want to structure my exposure."

This is also when the name made sense. The product was called LuckyPlans at the time and has since been shortened to LuckyPlans. The "lucky" half came from the original impulse of seeing a great trader and wanting to follow that luck. The "plan" half is what made it a serious product: structure applied to public trader behavior.

## The first product shape

By the end of this phase I had more questions than answers, but the direction was settled. LuckyPlans would not be another follow-this-trader product. It needed:

- trader discovery
- plans built from multiple traders
- ratio-based sizing
- analysis of public on-chain data
- simulation before trust
- backtesting before real execution

None of this was built, validated, or ready for real capital. It was, however, specific enough to start building. The trader on the leaderboard supplied the question and the market research confirmed the demand, but it was the plan model that gave the product its direction, and the next step was to understand the protocol well enough to build on it.
