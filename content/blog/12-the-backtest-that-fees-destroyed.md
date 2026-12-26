---
title: "The Backtest That Fees Destroyed"
part: 4
partTitle: "The Edge"
chapter: 12
period: "Nov 2025 – Mar 2026"
summary: "I built a composable strategy backtester with Optuna search. Two strong results failed, one on trading costs and one on forward validation, with no money lost."
---

LuckyPlans began as a copy trading system built on public leaderboards of perpetual DEX traders. After live copy trading lost money in 2025, I concluded that asking who had made money was the wrong question, because a leaderboard records who won without explaining why. From November 2025 to March 2026 I worked on the second question: how they made it. This chapter covers the strategy research system I built to answer that, and the two promising results it correctly rejected.

## Reading leaderboards as strategy fingerprints

I started by studying strategy families properly: trend following, mean reversion, range trading, grid-style behavior, market regimes and risk patterns. The useful insight was that many traders do not fail because they are bad. They fail because their strategy fits one market condition and is punished in another. A trend follower looks brilliant in strong directional moves and lost in a choppy market. A range trader earns steadily while the market is calm and takes heavy losses on a violent breakout.

With that in mind I went back through my own leaderboard data. Instead of sorting by PnL, win rate or smoothness, I tried to classify the behavior behind the numbers. Some traders appeared to be riding trends, some trading ranges, some using mean reversion, and some were aggressive and clearly dependent on a regime. A profile was less a rating than a fingerprint of a strategy.

## A composable backtester

If the value was in the strategy rather than the trader, I needed a direct way to test strategy ideas without depending on one public leader. I decided to build a separate algo trading bot alongside the copy trading system. The leaderboard, historical data and trader analysis all stayed.

Over about two months I built a new backtesting system and a composable strategy model. A strategy was a definition assembled from replaceable components: entry logic, exit logic, filters, stop-loss behavior, take-profit rules, market-condition checks and position sizing. Any component could be swapped or recombined without touching the others, so the system could test many strategy structures instead of one I had guessed.

That flexibility has a cost I did not fully appreciate at the time. A system that can test many ideas can also find many convincing wrong answers.

## From manual tuning to Optuna

At first I tuned by hand: look at trader behavior, guess a structure, set parameters, run a backtest, inspect, adjust, repeat. It was a good way to learn and a slow way to search. Even a simple strategy has many parameters, and adding indicators, filters, exits and risk settings makes the combinations multiply quickly.

Grid search was the obvious next step. It is simple and honest, but it spends the same effort on obviously bad regions as on promising ones, and my search space was too large for that. I then moved to **Optuna**, which samples the parameter space adaptively and concentrates on areas that are producing good results. Because the strategy model already exposed its parameters as ranges, wiring it in was natural: define the structure, define the ranges, run the optimization, evaluate the candidates.

## Two results, two rejections

After about a week of running, Optuna produced a strategy with a strong curve, good returns, reasonable drawdown and enough trades to look meaningful. Earlier in the project I would have started preparing to trade it. This time I reviewed the backtest's assumptions first and found that it did not properly model fees, spread, slippage or execution friction. I added those to the cost model and reran the same strategy. It was no longer profitable.

I ran the optimizer again with the realistic cost model. After another week it found a new strategy that stayed strong with costs included. That was encouraging, and also the moment I learned the less obvious failure mode. An optimizer given enough freedom will find parameter combinations that match the noise of one historical period, and those look exactly like an edge in a report. So I applied forward validation, testing the strategy on time windows outside the period it had been optimized on, across several different windows. Performance became unstable and did not hold up. I marked the result as noise and did not trade it.

| Stage | What changed | Outcome |
| --- | --- | --- |
| First Optuna run, about one week | No realistic cost model | Strong backtest |
| Same strategy rerun | Fees, spread and slippage added | Not profitable |
| Second Optuna run, about one week | Costs included in the search | Strong backtest |
| Forward validation | Windows outside the optimization period | Unstable, marked as noise |

Neither rejection was pleasant after weeks of work. But the purpose of validation is to make it harder to fool myself, and it did its job twice.

## What the period established

By March 2026 it was clear that finding a robust strategy needed more than one optimizer on one machine. I began designing a distributed Optuna optimization and validation system with central orchestration: many experiments in parallel, coordinated in one place, and judged on whether they survive harder tests instead of on their best historical return.

The larger change was in how I read a backtest. It is not proof. It answers one narrow question: would this have worked in the past, under the assumptions I included? If fees, spread or slippage are missing, the answer is generous, and if forward validation fails, the strategy was probably fitted to the past.

> This time I did not lose money to the backtest. I let the backtest lose the argument first.
