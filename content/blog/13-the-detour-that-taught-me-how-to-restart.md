---
title: "The Detour That Taught Me How to Restart"
part: 4
partTitle: "The Edge"
chapter: 13
period: "Mar – May 2026"
summary: "Work on an AI-agent connector platform for identity governance showed how cheap iteration had become, and gave me a practical way to restart LuckyPlans."
---

By early 2026, LuckyPlans, my trading research and copy trading project, had a clear technical diagnosis and no practical way forward. A year of building, a failed live run and months of strategy research had shown that a good backtest, a strong trader profile and a working system were each insufficient. What I needed next was a real research system: distributed Optuna optimization, central orchestration, parallel strategy search, forward validation across multiple windows and more realistic cost modeling. For one person building everything by hand, that was a heavy plan. What changed my view of it was work that had nothing to do with trading.

## An AI-agent connector platform

I had the chance to work with an Israeli founder building a cybersecurity product in identity governance and administration (IGA). The product was a connector layer for IGA platforms, but not a conventional one. The goal was an AI-agent-based platform that could learn an IGA system such as SailPoint, study a legacy application's architecture, analyze its authorization logic, read the official documentation and the data a customer provided, and then generate a highly accurate connector automatically.

Connectors are normally tedious but well understood work. You read the docs, inspect the APIs, map fields, handle authentication, write the integration and test the edge cases. Then you discover that the customer's standard setup contains decisions from three different decades. This project asked whether an agent could do that work reliably, which meant turning documentation, architecture and access-control logic into correct software output.

## Reliability was the actual problem

Getting a language model to generate a connector is easy. Models produce code, explanations and confidence on request, including when they should not. The hard part was making the output accurate, repeatable and reliable enough for enterprise workflows.

That shaped the engineering. Most of the effort went into how context was structured, how outputs were evaluated, how randomness was reduced and how the model was guided through complex requirements. The target was a result that could be trusted, which is a different thing from one that impresses in a demo.

This was familiar. In LuckyPlans I had learned that a backtest can look strong and still fail under proper validation. Here an LLM output could look right and still be unreliable if the system around it was weak. The domains had nothing in common, but in both of them a convincing output was not evidence.

## What the workflow changed

The project also put me inside a development workflow I had not used seriously before: vibe coding, AI-assisted architecture, LLM agents, Claude and Codex-style development, fast prototyping and systematic accuracy evaluation. When I started LuckyPlans in 2024, AI tools existed but most of the difficult work was still designed and implemented by hand. By 2026 that had shifted enough to matter.

It was not the fantasy where one prompt builds a company. The practical change was that a solo founder who understands architecture, product trade-offs and engineering quality could shape a proof of concept in days where it used to take weeks, and bring an MVP to demo quality without a small team. The first LuckyPlans cycle, from POC through MVP, V1 and V2 with its backtests, leaderboard infrastructure and platform adapters, had taken almost a year. The comparison was hard to avoid.

The gain I cared about was not typing speed. It was the time between idea, prototype, validation, feedback and the next attempt. In the first cycle every loop was expensive: a new backtest structure, a new platform integration or a new strategy experiment each took real time to build. When a loop is that slow, you become attached to its result, because admitting the path is wrong means writing off weeks. I think that attachment contributed to my earlier mistakes.

Cheaper iteration changes that relationship. You can test more ideas, discard bad ones earlier, and reserve conviction for the ones that survive validation.

## The research plan became reachable

The work did not solve anything in LuckyPlans directly. It changed how large the next step looked. The distributed optimization system stopped being something that needed a team before I could begin. It became something I could build in stages: a simple orchestrator first, then worker processes, then result evaluation, validation windows, dashboards and tools for comparing strategy candidates.

The caveat applied in both domains. A fast hallucination is still a hallucination, and a fast bad strategy is still a bad strategy. Speed had already hurt me once, when I moved from backtest to live trading too quickly. Faster tools only help if validation gets stronger at the same rate.

## The state in May 2026

By May 2026 I had two things that had not existed together before. The first LuckyPlans cycle had taught me what not to trust: smooth curves, unvalidated optimizer output, and my own enthusiasm when a graph looks good. It had left me more aware of fees, slippage, overfitting, regime changes and infrastructure cost. The detour taught me how much faster the next version could be built, and that speed without evaluation is worth very little. It was an expensive education, but at least the curriculum was complete.

That combination is why I restarted the project instead of closing it.

> I did not come back to LuckyPlans because I forgot the pain. I came back because I finally had a better way to build after it.

The restart that followed, V3, began with deleting code.
