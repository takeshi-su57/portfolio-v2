---
title: "Five Months, Four Hours a Night, and One Working MVP"
part: 2
partTitle: "The Build"
chapter: 6
period: "Late 2024 – Mar 2025"
summary: "How LuckyPlans went from a proof of concept to a deployed testnet MVP by March 2025, built solo in about four hours a night over five months."
---

By March 2025, LuckyPlans, my copy trading platform for on-chain perpetual DEXs, had moved from a technical experiment to a working system. It was deployed on a VPS with **8GB RAM, 160GB NVMe storage** and a stable network connection, and it ran continuously on testnet with mock assets. It could listen to on-chain events, process copy trading logic, manage bots, organize them into plans, and open copied positions in a controlled environment. This chapter covers what it took to get there and what the MVP did and did not prove.

## From proof of concept to system

The earlier proof of concept had answered one question: can an on-chain trader event become a copied testnet position? It could. That did not make it a product. A proof of concept can live with hardcoded values, rough assumptions and a developer who remembers which script to start first. A real system cannot rely on its founder as a hidden piece of infrastructure.

So the question became what had to exist around the loop. The list was long: persistent state, event history, bot management, plan management, GraphQL APIs, database models, indexing jobs, deployment and a frontend direction. Above all it had to run unattended, not only when I started it by hand and watched. The MVP had to show that the copy loop could live inside a system with structure, state and recovery.

## Plans as the core model

The most important design decision in this period was making **plans** the center of the product. The simplest copy trading setup is one bot following one trader. It is easy to explain and easy to build, and it leaves the user dependent on a single trader.

In LuckyPlans a bot represents one trader-following relationship or one specific copy behavior, and a plan organizes several bots. A bot is an action; a plan is a structure. A plan can include multiple traders, give them different ratios, represent a strategy, and be paused, changed, tested and compared over time. That moves the product from "follow this trader" to "organize this idea". It is also where the name came from. The product was called LuckyPlans at the time, later shortened to LuckyPlans: "lucky" kept the original impulse, and "plans" described what the product actually did.

## Four hours a night

The MVP took around five months, and it was not built full time. I had a day job and treated that responsibility seriously, so LuckyPlans had to fit around it. Most of the work happened at night, usually about four hours a day, across backend services, database models, indexers, bot logic, plan structure, deployment and testnet execution.

It was not a glamorous routine. Some nights produced real progress, and others produced only a better understanding of why the system was broken. At least one bug turned out to have three separate causes, all of them mine. But the routine held. Four hours is unremarkable on any single day and substantial over five months. I had no team, only a direction, a schedule, and enough stubbornness to come back to it every evening.

## Running on its own server

For the first time the system ran on the VPS without me holding the pieces together. The backend listened for events, the indexer collected activity, the copy logic processed actions, bots reacted to trader behavior, plans organized those bots, and the executor opened copied positions on testnet. To anyone else the logs would have looked dull. To me they showed a complete flow finishing on its own.

It was still rough. It needed better monitoring, safer state handling, stronger recovery logic and more production hardening. A side project running on its own server, even a modest one, also stops being a hobby in one specific way: uptime becomes your problem.

## Why it stayed on testnet

Technically, the system could have moved toward real trading once real USDC was funded to the connected Arbitrum address. I did not want to treat that as a small configuration change. In ordinary SaaS a backend bug breaks a page. In copy trading a backend bug can open a position with the wrong size, direction, leverage or timing, which is a financial event and not a bug report.

Testnet was therefore the right checkpoint, not a limitation. It let me validate the core behavior without pretending the system had earned the right to touch real capital. Before that, it needed stronger monitoring, safer execution, better risk controls, reliable recovery and more evidence.

## What the MVP proved

By March 2025 LuckyPlans had the foundation of a real product:

- backend architecture and database models
- on-chain event indexing and leaderboard infrastructure
- bot and plan management
- testnet execution
- a deployed, continuously running instance

> The MVP did not prove the business, profitability, or readiness for real capital. It proved that the system could exist.

Progress during those five months rarely looked significant on any given day: one database model, one indexer bug, one failed transaction finally understood. The lesson I took from it is that steady rhythm matters more than speed, because the pieces only connect if you keep returning to them. At the end of this stage LuckyPlans was not public and not safe for real funds, but it was deployed and working. The open question had moved from whether copy trading could technically work to whether it could become a structured product around discovery, plans, simulation and safer execution.
