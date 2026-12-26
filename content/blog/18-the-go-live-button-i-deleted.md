---
title: "The Go-Live Button I Deleted"
part: 6
partTitle: "Now"
chapter: 18
period: "Dec 2026"
summary: "In December 2026 I built the path to real money, found that its safety gate could be passed by doing nothing, and removed the button that opened it."
---

The previous chapter ended with live execution still in design. In the weeks that followed, that design became code. By December 24, 2026, LuckyPlans could take a copy trading plan from simulation to paper to a real account. It had still not sent a real order. This chapter covers what I built in between, and a mistake in the gate that was supposed to protect me from myself.

## Paper that does not know it is paper

In 2025 I went from one good backtest straight to real capital. The missing step was a period of watching the system trade without money, so that step came first.

The easy way to build paper trading is a separate mode: when the system would send an order, write a row in a table and call it filled. The trouble is that a separate mode tests separate code. The part that later touches money is the part that never ran.

So I built each paper exchange to answer the way the real one does. For an exchange that lives in smart contracts, that means a network with blocks, transaction receipts and event logs. For Hyperliquid, it means the exchange's own API. Behind both is only an engine that fills orders at live prices and charges the venue's fees. The copy trading service sends a signed order and cannot tell the difference.

The signing works the same way. Wallet keys live in a separate process, the vault, which rebuilds every order itself and refuses to sign one that breaks its rules. Paper orders go through it too. One of its rules is that a paper wallet can never sign for a real network, and a real wallet can never sign for a paper one.

This paid off quickly. While I was writing the real-network side, I found two pricing bugs in the shared code. A copied close was priced at the leader's opening price, and a copied increase at the leader's average price. Once a market had moved, the exchange would cancel such an order for slippage, and each cancel cost a fee. Both bugs were on the path that paper and real money share, so one fix covered both.

## The gate that opened for nothing

With paper running, I needed a rule for when a plan had earned real money. The first version sounded reasonable. A paper run covers a fixed window of days. When the window ends, a simulation replays the same days, and the two are compared. A checked window made the plan eligible.

On December 20 I reviewed the whole paper trading path, and the most serious finding was in that rule. A window could be checked, and count as evidence, even if its bots had not made a single trade.

Nothing had gone wrong in such a window, because nothing had happened in it. The check compared an empty result with its simulation and found no reason to object.

> A gate that only looks for problems will open for a system that did nothing.

I had written that gate to stop the person I was in September 2025, and it had the same weakness he did. It treated the absence of bad news as good news.

The new rule asks for proof that something worked. A paper window counts only when all of these are true:

- it was checked, and the check picked the same leaders
- the simulation of that window traded
- paper closed at least one copied trade
- paper missed none of the trades the simulation copied
- no copy is still open
- paper did not fall short of the simulation of the same trades by more than a quarter, or by more than 1% of the account if that is larger

When a window fails, the system says which condition is missing.

## One account, honestly counted

The same week exposed a quieter kind of optimism. A research plan can follow leaders from several exchanges, and each exchange had been simulated as if it had the whole account to itself. In real life they would share one balance.

They now share it in the simulation too. When the money is tied up in open copies, a new copy is refused, and when the money is gone, nothing opens. The results changed in the direction you would expect: with shared money, fewer copies are taken. A less impressive number that describes a real account is more useful than a good one that does not.

## Deleting the button

Until December 23 there was a "go live" button. It took a paper run and created one real-money plan by hand. From there the real plan lived in its own world, with its own steps, while paper had runs, accounts, windows and a trading desk.

That was the old mistake in a new place. However carefully paper had been tested, the button led to a different path.

I removed it. Real money is now a paper run with one flag changed. The same steps pick the leaders, start the bots, end the window and check the result, and the same desk shows it. An exchange that has not passed on paper is skipped, with the reason shown.

| | Before | Now |
| --- | --- | --- |
| Start | A button, pressed by hand | Published like a paper run |
| Evidence | A checked window | A window that traded and matched |
| After the start | Its own steps | The same steps as paper |
| Loss limit | Could be added | Required |

A day later the scope got smaller as well. LuckyPlans still reads traders on six exchanges, but every copy now trades on one of them, Hyperliquid.

## Ice and fire

The last piece was visual. In a tool like this, a simulated profit and a real one are both a green number on a page, and I did not want the difference to depend on reading a label.

So I gave the difference a temperature. Research is ice: white, clear and cold, for everything that can be tried again. Real money is fire: the moment a page holds live capital, the whole app turns to charcoal and ember. The layout, the components and the words stay the same. Profit stays green in both, because fire is not a warning that something is wrong. It is a reminder that this one counts.

## Where it stands

The path to real money is complete in code, and it is switched off. Several separate switches have to be turned on by hand before an order can leave the system, and the exchange connections have been tested without sending a real transaction. What real fills will look like is still an open question, and I would rather write that down than guess.

In 2025 I had an engine that could trade and no process for deciding when it should. Now the process exists, and it does not have a button. A plan reaches real money by passing through the same steps as every plan before it, or it does not get there.
