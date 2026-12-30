---
title: "The Backtest That Looked Too Good"
part: 3
partTitle: "The High"
chapter: 8
period: "May – Jun 2025"
summary: "We built a backtest engine with automatic trader scoring, cut a run from one hour to five minutes, and found a result that looked far too good."
---

In spring 2025, LuckyPlans was a working copy trading MVP for perpetual DEXs with no evidence that its strategies made money. Professional traders had asked me for ROI, a backtest, and an exact strategy, and I had none of the three. This chapter covers the month in which my brother and I built the backtest engine, automated trader selection, and produced a result that was far better than we had any right to expect.

## Backtest first, not a rebuild

My first instinct was to improve the product with a cleaner architecture and more features. My brother argued for the opposite. Leave the system as it was and work only on backtest logic.

He was right, and the reason was data. The system had already collected the event logs and leaderboard history needed to replay the past, so nothing new had to be built before we could start asking what that history supported.

The backtest also forced a product decision. Until then, choosing whom to copy was manual: inspect trader profiles, pick candidates, create a plan, run bots. The system needed to choose the best candidates from the leaderboard by itself, and a backtest needed to verify the choice before any plan was created. LuckyPlans would move from manual analysis and manual plan creation to automatic plan generation checked against history.

## Scoring traders

To find a selection rule, my brother asked how the original idea had started. It started with one trader whose profile had caught my attention, and what stood out was not the final profit. It was how steadily the profit had been earned, with no single lucky trade doing the work.

That gave us something concrete to build: a score for how steadily a trader had earned, calculated from the trader's own history. We tried several candidates before settling on one.

The score does not predict anything. It is a filter that asks whether a trader's history looks like the one that started the project. The strategy settings built on top of it were then tuned through the backtest.

## From one hour to five minutes

The first results were unimpressive, and iterating on them was slow. One set of settings took almost **one hour** to test, because each run replayed about two years of event logs across four chains. At that rate, the search barely moved.

We split the work. My brother searched for better settings, and I worked on the speed of the engine. I spent five days reading the existing implementation before changing anything.

The first version reused the approach we had built for leaderboard snapshots. That approach suits a leaderboard. It did not suit trader scoring, and forcing the scoring through it cost both complexity and time.

After several failed attempts, the fix was to restructure the computation. One run dropped to about **five minutes**, and a large amount of complexity went away with it. The work took roughly one week and two weekends. The gain came from changing the shape of the calculation, not from tuning the code that was already there.

## The result that looked too good

With runs roughly twelve times faster, the search became practical. Over the following week my brother's results improved, and then one combination stood well apart from the rest. The backtest showed around **200% profit per month**, with a smooth curve and a drawdown that looked manageable. I am writing the number down because of what happened next: it was wrong about the future, and the following two chapters are the record of that.

We had hoped for a good result and were still surprised by this one. What made it persuasive was that it came out of our own engine running on real historical events. A curve computed from two years of on-chain data is hard to doubt, which is exactly why it deserved more suspicion than I gave it.

My confidence rose sharply. I started thinking about what the returns could become, and I did not sleep much that night. We decided not to go back to investors or publish anything, and to run the strategy quietly ourselves first. That was partly caution and partly the wish to keep a discovery to ourselves.

## What the result did and did not show

The lasting outcome of this month was the product direction. LuckyPlans stopped being only a system that follows traders the user picks, and became a system that scores traders, tests a strategy against history, and generates plans from the result.

The number itself was a different matter. I understood, in principle, that a backtest is only a backtest. In practice I treated it as proof and began planning around it. The engine had shown that a strategy fit the past very well. It had not shown that the strategy would survive live execution or a change in market conditions, and we had not yet tested either. The next step was to run it with real money, which is where those two questions were answered.
