---
title: "The First Copied Position on Testnet"
part: 2
partTitle: "The Build"
chapter: 4
period: "Late 2024 – Early 2025"
summary: "A one-month proof of concept on Gains Network testnet: indexer, parser, position manager and executor turning a leader's trade into a copied position."
---

LuckyPlans is a copy trading platform that watches public on-chain trades on perpetual DEXs and mirrors them for followers. After about a month of reading Gains Network contracts and tracing events, research alone had stopped being useful. I needed proof that the central idea worked, so I set one goal: detect a leader trader's on-chain action and open a copied position from it.

## Scope: only the loop

The proof of concept was not a product. It had no plan editor, no user accounts, no frontend and no analytics. I already knew I could build an interface, so building one would have proved nothing. All of the effort went into four engine components:

1. **Indexer**: watch the chain and catch the leader's trading events.
2. **Parser**: turn the raw event into trade data the rest of the system can use.
3. **Position manager**: decide what the follower should do in response.
4. **Executor**: send the copied transaction.

On paper the flow is short. A leader opens a position, the system detects the event, interprets it, decides on the follower's action and submits a transaction. In code, every step carried an open question. Which event is the real source of truth? Which values come directly from the chain and which have to be reconstructed? How should the follower's position be sized? What happens if execution is delayed, or the transaction fails?

This was where the idea stopped being theoretical. A system with moving parts is very good at showing you what you only half understood during research.

## Why testnet came first

Gains Network had testnet contracts, and that made this stage possible. Copy trading is not something to test casually in production. In a typical application a bad bug breaks a page. In trading software a bad bug opens a position with the wrong pair, size, direction, leverage or timing, and the cost is immediate.

Testnet gave me a place to make those mistakes safely. I could send bad transactions, inspect the failures, adjust the parser, fix the executor and try again without each bug becoming a financial event. I was not trying to write correct code on the first attempt. I was trying to be wrong cheaply enough to keep learning.

## The first time it worked

I worked on the proof of concept for about a month. Parts of it were hardcoded, parts were rough, and the structure was not something I would present as a final architecture. That was acceptable, because elegance was not what I was testing. I was testing the riskiest assumption in the whole project: that LuckyPlans could observe a leader's on-chain behavior and turn it into a copied trade.

Then one day the loop completed. A leader event came in, the indexer caught it, the backend processed it, the executor sent the transaction, and a copied position opened on testnet. I checked the logs, then the position, then both again, since excitement is not a verification method. It held up. The position had not been opened by hand, and it was not just a database row standing in for progress. It was a real testnet position opened end to end by the first LuckyPlans flow.

I came close to yelling. It is possible that I did.

## What changed afterwards

From the outside this was not much of a milestone. There were no users, no revenue, no announcement and no dashboard. There was one copied testnet position produced by a rough internal system. For the project, though, it converted a month of contract research, event tracing, backend planning and executor logic into a working result.

It also changed the questions I was asking. Before the proof of concept the question was whether this could work at all. Afterwards the questions were practical ones:

- How do I make the loop reliable?
- How should state be managed properly?
- How does it support more traders?
- How should bots and plans be organized around it?

The proof of concept did not solve the product. It removed the main reason not to build it.

## The lesson

> An early demo does not need to be polished. It needs to prove the hardest assumption.

For LuckyPlans the hardest assumption was never the interface. It was whether a system could observe a trader's on-chain action and respond with a copied position. The proof of concept answered that. It was rough and script-like, and nowhere near ready for public use, but it worked.

Once the engine had run end to end, LuckyPlans was no longer a research project. It was something I had to build properly, and the first practical question that raised was which traders the system should be copying in the first place.
