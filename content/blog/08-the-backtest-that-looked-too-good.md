---
title: "The Backtest That Looked Too Good"
part: 3
partTitle: "The High"
chapter: 8
period: "May – Jun 2025"
summary: "We built a backtest engine with regression-based trader scoring, cut a run from one hour to five minutes, and found a 200% per month result."
---

In spring 2025, LuckyPlans was a working copy trading MVP for perpetual DEXs with no evidence that its strategies made money. Professional traders had asked me for ROI, a backtest, and an exact strategy, and I had none of the three. This chapter covers the month in which my brother Hiroshi and I built the backtest engine, automated trader selection, and produced a result that was far better than we had any right to expect.

## Backtest first, not a rebuild

My first instinct was to improve the product with a cleaner architecture and more features. Hiroshi argued for the opposite. Leave the system as it was and work only on backtest logic.

He was right, and the reason was data. The system had already collected the event logs and leaderboard history needed to replay the past, so nothing new had to be built before we could start asking what that history supported.

The backtest also forced a product decision. Until then, choosing whom to copy was manual: inspect trader profiles, pick candidates, create a plan, run bots. The system needed to choose the best candidates from the leaderboard by itself, and a backtest needed to verify the choice before any plan was created. LuckyPlans would move from manual analysis and manual plan creation to automatic plan generation checked against history.

## Scoring traders with linear regression

To find a selection rule, Hiroshi asked how the original idea had started. It started with one trader whose profile had caught my attention, and what stood out was the shape of the PnL curve more than the final profit. It rose steadily, close to a straight line, with no single lucky trade doing the work.

That gave us a concrete hypothesis: detect traders whose PnL grows linearly. We tried several candidates and settled on plain linear regression over a trader's PnL history. It gives two numbers. **Slope** measures how fast the PnL grows. **R²** measures how closely the real curve follows the fitted line, which makes it a measure of steadiness.

| Slope | R² | Reading |
| --- | --- | --- |
| Strong | Weak | Profitable but unstable, possibly a few lucky trades |
| Weak | Strong | Consistent, but too slow to be useful |
| Strong | Strong | Candidate for deeper testing |

The model does not predict anything. It is a filter that asks whether a trader's history looks like the one that started the project. The strategy parameters built on top of it were then tuned through the backtest.

## From one hour to five minutes

The first results were unimpressive, and iterating on them was slow. One parameter set took almost **one hour** to test, because each run replayed about two years of event logs across four chains. At that rate, parameter optimization barely moved.

We split the work. Hiroshi searched for better strategy parameters, and I worked on the speed of the engine. I spent five days reading the existing implementation before changing anything.

The first version was a direct replay: it walked the history day by day and filled in state as it went, the same approach we had used to build leaderboard snapshots. That approach suits a leaderboard, which is a daily picture of everyone at once. Trader scoring is trickier, and forcing it through the same day-by-day structure cost both complexity and time.

After several failed attempts, the fix was to change the axis of iteration. The engine now takes one trader, computes that trader's values for every day in the period, and then moves to the next trader. This removed a large amount of complexity, and one strategy run dropped to about **five minutes**. The work took roughly one week and two weekends. The gain came from restructuring the computation, not from tuning the code that was already there.

## The 200 percent result

With runs roughly twelve times faster, parameter search became practical. Over the following week Hiroshi's results improved, and then one combination stood well apart from the rest. The backtest showed around **200% profit per month**, with a smooth curve and a drawdown that looked manageable.

We had hoped for a good result and were still surprised by this one. What made it persuasive was that it came out of our own engine running on real historical events. A curve computed from two years of on-chain data is hard to doubt, which is exactly why it deserved more suspicion than I gave it.

My confidence rose sharply. I started thinking about what the returns could become, and I did not sleep much that night. We decided not to go back to investors or publish anything, and to run the strategy quietly ourselves first. That was partly caution and partly the wish to keep a discovery to ourselves.

## What the result did and did not show

The lasting outcome of this month was the product direction. LuckyPlans stopped being only a system that follows traders the user picks, and became a system that scores traders, tests a strategy against history, and generates plans from the result.

The number itself was a different matter. I understood, in principle, that a backtest is only a backtest. In practice I treated it as proof and began planning around it. The engine had shown that a strategy fit the past very well. It had not shown that the strategy would survive live execution or a change in market conditions, and we had not yet tested either. The next step was to run it with real money, which is where those two questions were answered.
