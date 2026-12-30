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

So I built paper trading the hard way. A paper order travels the same route a real one would, through the same checks, and the part of the system that copies trades cannot tell which kind it is sending. Whatever is proven on paper is proven about the code that would handle money.

This paid off quickly. While I was writing the real-money side, I found bugs in the code that both sides share. On a real account each of them would have cost fees, one failed order at a time. Because paper and real money use the same path, one fix covered both, and I found them before they cost anything.

## The gate that opened for nothing

With paper running, I needed a rule for when a plan had earned real money. The first version sounded reasonable. A paper run is compared with a simulation of the same period, and a run that passed the comparison made the plan eligible.

On December 20 I reviewed the whole paper trading path, and the most serious finding was in that rule. A run could pass, and count as evidence, even if it had not made a single trade.

Nothing had gone wrong in such a run, because nothing had happened in it. The check compared an empty result with its simulation and found no reason to object.

> A gate that only looks for problems will open for a system that did nothing.

I had written that gate to stop the person I was in September 2025, and it had the same weakness he did. It treated the absence of bad news as good news.

The new rule asks for proof that something worked. A paper run counts only when it actually traded, kept up with what its simulation did, and landed close to the simulated result. When a run does not count, the system says what is missing, so a refusal is something I can read and not something I have to guess at.

## Deleting the button

Until December 23 there was a "go live" button. It took a paper run and created one real-money plan by hand. From there the real plan lived in its own world, with its own steps, while paper had its own.

That was the old mistake in a new place. However carefully paper had been tested, the button led to a different path.

I removed it. Real money now follows the same steps as a paper run, checked the same way and shown on the same screens. Anything that has not passed on paper is skipped, with the reason shown.

| | Before | Now |
| --- | --- | --- |
| Start | A button, pressed by hand | The same steps as a paper run |
| Evidence | A run that raised no objection | A run that traded and matched |
| After the start | Its own steps | The same steps as paper |
| Loss limit | Could be added | Required |

## Ice and fire

The last piece was visual. In a tool like this, a simulated profit and a real one are both a green number on a page, and I did not want the difference to depend on reading a label.

So I gave the difference a temperature. Research is ice: white, clear and cold, for everything that can be tried again. Real money is fire: the moment a page holds live capital, the whole app turns to charcoal and ember. The layout, the components and the words stay the same. Profit stays green in both, because fire is not a warning that something is wrong. It is a reminder that this one counts.

## Where it stands

The path to real money is complete in code, and it is switched off. It has not sent a real order. What real fills will look like is still an open question, and I would rather write that down than guess.

In 2025 I had an engine that could trade and no process for deciding when it should. Now the process exists, and it does not have a button. A plan reaches real money by passing through the same steps as every plan before it, or it does not get there.
