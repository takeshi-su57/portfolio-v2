---
title: "My Passion Was Not Their Passion"
part: 3
partTitle: "The High"
chapter: 7
period: "Mar – Apr 2025"
summary: "I pitched a working copy trading MVP to friends and professional traders. Nobody committed, and their questions made backtesting the next priority."
---

By March 2025 I had a working MVP of LuckyPlans, a copy trading system for perpetual DEXs. It indexed public on-chain events, ranked traders on a leaderboard, and ran bots that copied positions on testnet, all deployed on a VPS. The technical question, whether I could build it, was answered for a first version. The next question was whether anyone else would put time, trust, or capital into it, and I assumed a working system would make that conversation easy. It did not.

## The first person who understood

The first serious pitch went to my elder brother, Hiroshi. He is a senior software engineer with almost ten years of experience, so I could explain the whole thing at full depth: public on-chain data, trader behavior, bots, plans, and how visible blockchain activity could be organized into trading strategies. He understood it quickly, became interested, and agreed to work on it with me.

That mattered more than I expected. After months of building alone, my judgment was shaped entirely by the project. Everything made sense to me because I had lived through every contract investigation and failed transaction. Hearing someone I respect say the idea was interesting was the first sign that it made sense outside my own head. It was not market validation, but the project now had a second engineer.

## Interest is not commitment

Next I showed LuckyPlans to friends: university friends, people from my workspace, people who knew me as an engineer. Most were interested. They asked good questions and understood the direction, and some were excited by the idea of turning public trader behavior into copy trading plans.

None of them joined. Most were focused on career development and steady income, and a product built around perps, crypto, and real money sits a long way from that. Their hesitation was reasonable. If a productivity tool fails, the cost is some wasted time; a trading system fails with money in it.

This was my first clear lesson in the difference between **interest** and **commitment**. People can like an idea, respect the work, and still keep their distance from the risk. A founder who wants the product to be believed can easily count polite curiosity as traction. I had been doing that.

## The questions I could not answer

I decided I needed feedback from people closer to trading and finance. About two weeks later, Hiroshi and I presented LuckyPlans in Hong Kong to Chung and his friend Joe. Both are strong in trading and finance. Chung has a mathematics degree and had worked as a professional trader at a large Swiss bank.

The conversation was different from the start. My friends had asked product questions: whether users could follow traders, whether positions were copied automatically, how plans were structured. Chung and Joe asked about evidence.

- What is the ROI?
- Where is the backtest, and what does it show?
- What exactly is the strategy?
- How is risk measured?

I could explain the architecture clearly: the event pipeline, the copy trading flow, the bot model, the plan structure, the backend. I could show that real engineering stood behind the idea. I could not answer any of the four questions above with numbers, and I was embarrassed, because the questions were plainly the right ones.

Their conclusion was fair. They thought the idea was smart, but not enough to invest in and not enough to join. They also told us that investors are careful people who do not commit easily. There was a gap on their side too: neither of them knew blockchain or DeFi in depth, so the part of the work I was proudest of was the part they were least equipped to weigh. That was not their problem to solve. It meant the proof had to be expressed in terms a trader already trusts, which are returns, drawdown, and method.

## Effort is not evidence

Engineers fall into a specific trap here. We build something difficult, and because it was difficult, we feel it should be valuable to others. From my side, LuckyPlans had months of history behind it: the contract research, the first copied testnet position, the leaderboard, the MVP running on a server. To me that was momentum. To the people across the table it was context.

> A working system is not the same as a convincing system.

They saw a trading product, an early system that worked, and a founder who believed in it. I had been asking people to close the evidence gap with their imagination, and serious people decline to do that.

## What changed afterwards

The pitches did not end the project. They reordered it. Backtesting stopped being a feature for later and became the foundation: before asking anyone to trust LuckyPlans, I needed historical results, a clearly stated strategy, and a way to describe risk. I also needed to become the first serious user of my own system, so that the proof came from usage and not from a presentation.

At the end of this period I had the same MVP, one committed collaborator in Hiroshi, and no investors or outside users. I also had a precise list of what was missing, supplied by people who knew trading far better than I did. The next phase of work was to reduce the amount of belief the product required, starting with a backtest engine built on the event data we had already collected.
