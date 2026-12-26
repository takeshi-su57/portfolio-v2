---
title: "A Fullstack Engineer Meets the Perp DEX Engine"
part: 2
partTitle: "The Build"
chapter: 3
period: "Late 2024"
summary: "A month spent reading Gains Network contracts on Etherscan to learn the position lifecycle, and the first architecture that research produced."
---

LuckyPlans is a copy trading platform built on public on-chain data from perpetual DEXs such as Gains Network. When I started building it I had solid Web3 application experience and assumed that would carry me most of the way. This chapter is about the month in which I found out how much of a perp engine sits behind the interface, and the architecture I chose once I understood it.

## What the interface hides

I had built Web3 applications before. I knew how to connect frontends to smart contracts, manage wallet flows, read contract state and send transactions with wagmi and viem. From the interface side a perp DEX is familiar: connect a wallet, show positions, open and close trades, keep the UI in sync.

A trading interface is deliberately simple. A user clicks Open Long, Open Short or Close Position, and behind that click sit collateral management, leverage, fees, liquidations, open interest, pair configuration, oracle pricing, callbacks, event logs and a complete position lifecycle. A frontend engineer can wire up the button. LuckyPlans had to understand everything that happens after it.

## An assumption that did not survive the contracts

My starting assumption was a tidy chain of reasoning: trading events are public, so I can index them; if I can index them I can understand them; and if I can understand them I can copy them.

Reading the contracts made this much less tidy. A leader's trade was not a single transaction I could observe and repeat. It was a sequence of contract calls, emitted events, calculated values, callbacks and state updates, all governed by protocol-specific rules. Before I could build anything I needed answers to several questions:

- Where does a position actually begin?
- Which event represents the real trading action?
- Which data can be trusted directly from the chain, and which has to be reconstructed?
- How are fees applied?
- How does the protocol move from user intent to an executed position?

At that point LuckyPlans stopped being a normal fullstack project and became a protocol interpretation problem. The system had to translate on-chain behavior into a form that an indexer, a backend, a bot and an executor would all read the same way. In trading software "mostly correct" is not a comfortable target.

## A month in Etherscan

The research took around one month, and Etherscan was effectively my second IDE for all of it. I read verified contracts, opened transactions, traced event logs, compared function calls, and tried to match what happened on-chain with what a user saw in the trading interface.

Some days it felt closer to forensic accounting than engineering. One contract pointed to another, which pointed to storage, which pointed to callbacks, which emitted events. More than once an event looked like exactly what I needed until I found that the value I cared about was calculated somewhere else.

AI coding tools were also weaker then than they are now, so handing the protocol to an agent and asking for an explanation was not an option. I traced the logic by hand and built the mental model myself. Slowly a map formed: which events mattered, how positions were opened and closed, what could be indexed safely, and what LuckyPlans would have to normalize on its own.

The month produced no launch, no interface and no demo. It produced notes, transaction hashes and one rule I have kept since:

> Before automating something, understand it. A copy trading system that only knows that something happened is not automation; it is a very fast misunderstanding.

## The first architecture

Once the protocol flow was clear enough, I chose the stack. Each choice was made for the system I expected LuckyPlans to become, not for the prototype.

| Layer | Choice | Reason |
| --- | --- | --- |
| Frontend | Next.js | A proper web application, not a script with a dashboard attached |
| Server state | TanStack Query | Heavy dependence on server data: traders, bots, plans, positions, leaderboards, simulations, history |
| Backend | NestJS | Structure from the start: modules, services, jobs, guards, resolvers, clear domain boundaries |
| Database | PostgreSQL with Prisma | A model that becomes relational quickly: traders, bots, plans, events, chains, contracts, actions, simulations |
| API | GraphQL | Dashboards and trading views each need a different shape of data |

It was not a perfect or final architecture, but it was concrete enough to build on, and it assumed from the first day that the system would not stay small.

## What the month taught me

Being fullstack is useful, but it does not replace domain understanding. I knew how to build applications and how to connect contracts to interfaces. LuckyPlans needed me to understand the engine behind the interface, which made it a protocol data problem, an indexing problem, a backend architecture problem and eventually a trading execution problem.

The first technical wall was not writing code. It was learning what the code had to respect. The project looked harder at the end of that month than at the start, and also more worth building. With the protocol mapped and the stack chosen, the next step was a proof of concept: one copied position on testnet.
