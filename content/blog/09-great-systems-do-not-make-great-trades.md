---
title: "Great Systems Do Not Automatically Make Great Trades"
part: 3
partTitle: "The High"
chapter: 9
period: "May – Aug 2025"
summary: "Live trading with 5,000 USDC exposed vault bugs, server outages, an RPC-caused liquidation, and a strategy that no longer worked on recent Gains Network data."
---

In mid-2025 LuckyPlans, my copy trading system for perpetual DEXs, had a backtest showing roughly 200% profit per month on historical Gains Network data. My brother Hiroshi, who was building it with me, wanted to stay careful. I was less patient, and I believed the system needed a first real user, so I became that user with real USDC on mainnet. This chapter covers what the following three months of live trading showed.

## The first deposit

My wife and I agreed to deposit **5,000 USDC**. She had not followed the technical details, but she trusted my confidence, which made the decision heavier. The amount would not have damaged our family finances, and it was still large enough to change how every transaction felt.

The system opened its first real position correctly. After one week it had opened only four positions, too few to mean anything. Our first theory was that the parameters were too strict, so we loosened the filters and waited another week. Automated trading gives feedback slowly, and a week is a long time to wait to find out whether a change was right.

## Problems that only appeared with real money

During that second week the operational issues started. The logger showed errors that were hard to identify. Some copied positions lost their link to the leader position they were following, and a few cases needed manual handling.

Then I found that our vault management logic was wrong. This was core logic, not a display issue. We refactored it, the system became more stable, and several behaviors that had confused us now had an explanation. The server still went down once every four to seven days.

Through June we kept fixing the engine and watching trades. Over that month the result moved from a profit of about 500 USDC to a loss of about 300 USDC. That is not a disaster, but it looked nothing like the backtest.

## A liquidation while the leader made money

In the first week of July, an RPC problem caused one of my positions to be liquidated, at a loss of around **1,000 USDC**. The leader position it was copying was profitable, by almost 2,500 USDC.

So the signal was right and the opportunity existed. The loss came entirely from our side: execution reliability, infrastructure, and state handling. A follower can lose on a trade the leader wins, because the follower depends on timing, RPC availability, and consistent state as well as on the signal. In a copy trading system, infrastructure is part of the strategy.

Collateral was now around 3,500 USDC. Hiroshi then added **5,000 USDC** of his own. That gave us room to continue, and it meant every bug now also cost my brother money. About two weeks later the account had recovered to around 11,000 USDC.

| Point in time | Account, approximate |
| --- | --- |
| Initial deposit | 5,000 USDC |
| During June | from about 500 up to about 300 down |
| After the July liquidation | 3,500 USDC |
| After Hiroshi's deposit and two more weeks | 11,000 USDC |

On paper that is a recovery to slightly above the 10,000 USDC we had put in. We were not satisfied, because nothing about the path resembled the backtest. So we stopped asking how to make more profit and started asking why live results diverged so far from the simulation.

## Rerunning the backtest on recent data

To separate execution bugs from strategy problems, we ran the backtest again on the recent window only, **May 2025 to July 2025**. The result was not good.

That told us the gap was not only our bugs. The strategy that looked strong over the full history was weak in the current market. Digging further, we concluded that Gains Network alone no longer had enough strong traders for the strategy we wanted. Our hypothesis was that Hyperliquid had absorbed many of the active, high-quality traders. A copy trading system is limited by the quality of the traders available to copy, and engineering on our side could not change who was trading on the platform.

## The cost of going multi-platform

The decision that followed was to stop depending on one DEX and expand to GMX, Avantis, and Jupiter Perps. This looked like an integration task: different contracts, different events, different position models.

The details were more expensive than that. Free and paid RPC endpoints differ widely in reliability, latency, and data availability, and RPC cost became a line item in the strategy instead of a background expense. Each protocol also has its own structure. Jupiter Perps was the hardest case. Solana is a different environment from EVM, with a different data model and tooling, its data is not public in the same way, and Solana RPC infrastructure is much more expensive.

From May to August we made real progress: fixed vault logic, a better understanding of RPC reliability, adjusted parameters, and a clearer view of how platforms differ. We found edges, and some of them disappeared or needed frequent fixes. None of it added up to the result the backtest had promised.

> Building a great system and executing profitable trades are different games.

Profitability turned out to depend on execution quality, infrastructure reliability, the supply of good traders, market regime, cost, and discipline, and software addresses only part of that list. By August the system was stronger and the full-history backtest had lost its authority. The conclusion we acted on was that the trader universe had to be wider, which led to a V2 built for multiple platforms.
