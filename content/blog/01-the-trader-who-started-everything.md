---
title: "The Trader Who Started Everything"
part: 1
partTitle: "The Spark"
chapter: 1
period: "May – Aug 2024"
summary: "How one Gains Network trader with over $500K in verifiable on-chain profit led me to treat public trading history as product material."
---

LuckyPlans, the copy trading platform I have been building since 2024, did not begin with a pitch deck or a market thesis. It began with a public leaderboard and one trader whose results I could verify myself. This chapter covers that first observation, the second look a few months later, and the change in perspective that came out of both.

## Where I was in May 2024

Around May 2024 I was working as a frontend engineer on a perpetual DEX for the Botanix chain. The product was based on a Gains Network-style perp engine, and my work sat close to the interface layer: building trading pages, reading smart contract data, and wiring transactions with wagmi and viem. Most of the job was making protocol complexity usable for ordinary users. It was technical work, but familiar technical work.

Then one day I opened the Gains Network leaderboard, and one entry stood out. A single trader had more than **$500K** in realized profit, a very high win rate, and a full trading history that anyone could inspect.

## A track record that could be checked

The last point is what held my attention. Performance claims are common in crypto, and most of them arrive as screenshots or threads with the inconvenient context removed. This one was on-chain. The address, the individual trades, the history and the profit were all visible, so I could check the record directly instead of taking anyone's word for it.

My first reaction was to ask whether it was real. The second, which followed almost immediately, was to ask whether I could copy him.

The reasoning looked straightforward. A trader opens a position, the protocol emits an event, the event is public, and a system that can watch the event can react to it. That was simple enough to be exciting and simple enough to be suspicious. At the time I did not understand what would make it hard: execution delay, sizing mismatch, RPC reliability, liquidity, slippage, fees, changes in trader behavior, and the gap between seeing a good trade and copying it well. All of that came later.

## From ranking page to raw material

The more durable insight was about transparency. In traditional trading you rarely see behavior directly. You get claims, signals, reports and commentary after the fact, while the actual decisions stay hidden. On-chain trading leaves a trail. It is not a clean or convenient trail, but it is there for anyone willing to read it.

That changed how I read the leaderboard. Before, it was a ranking page. Afterwards, it looked like raw material:

- A trader address was a behavioral record, not just a wallet.
- An event log was a possible signal, not just backend noise.
- A public trading history was something that could be organized, tested, and possibly turned into a product.

The question I started with was whether I could copy one trader. The question underneath it was broader: whether public trading behavior could become usable infrastructure.

## The second look

I did not start building. There were features to ship and contracts to connect, and the day job does not pause because you had an idea. The question kept coming back anyway.

A few months later, after August 2024, I checked the same trader again. I half expected the story to be over. The first result could have been one good period, a helpful market, or a temporary anomaly the leaderboard happened to capture. Instead he was still active and still profitable, and his total profit was getting close to **$1M USDC**.

That changed the weight of the idea. The first look had been curiosity. The second raised a less comfortable question: what would have happened if I had copied him earlier? It is not always a healthy question to ask, but it is an effective one, because it makes the distance between observing and acting concrete. I still did not know whether copying would survive real execution or whether any of this could become a product. I did know the question was now strong enough to investigate properly.

## What the trader actually changed

Looking back, the trader himself was the trigger, not the point. What mattered was that I stopped seeing on-chain trading data as something that only feeds dashboards and started seeing it as a product layer in its own right.

> Public trading history can support discovery, discovery can support comparison, comparison can support plans, plans can support simulation, and simulation can eventually support safer execution.

That chain was not fully clear to me in 2024, but the direction was. LuckyPlans did not come from certainty. It came from a question that was too practical to leave in a notes app, and the next step was to research whether anyone had already answered it.
