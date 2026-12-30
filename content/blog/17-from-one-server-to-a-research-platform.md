---
title: "From One Server to a Research Platform"
part: 6
partTitle: "Now"
chapter: 17
period: "Late 2026"
summary: "By December 2026 LuckyPlans runs its research on a fleet of approved machines, lets AI agents do research under supervision, and still sends no live orders."
---

In mid-2026 LuckyPlans was a simulation-first product with one rule: an idea has to survive validation before it gets real money. The second half of the year went into building the machinery that rule needs. This chapter is a snapshot of the platform late in 2026, written as an engineer's account of what grew and why it was built in this order.

## Validation became a product feature

Earlier in the project, validation was a habit I tried to keep. Habits fail under excitement, so I moved the rules into the system.

The details matter less than the principle. What counts as a pass is decided before a result is seen, a result that cannot be trusted is reported as inconclusive instead of being argued into a success, and every run keeps a record of what it was run with, so a number can be traced back and repeated. The verdict comes from those rules, not from how I feel about the curve.

That last part is the one I needed most. In 2025 a good-looking curve was enough to move me. Now a curve is only an input, and the system is allowed to tell me no.

> The rule I broke in 2025 is now something the software refuses to let me skip.

## More machines than one server

Honest validation is expensive. Testing an idea against years of history, under realistic costs, across many variations, needs far more compute than one server has. The chapter on fee-destroyed backtests ended with me designing a distributed system that looked too heavy for one person. It got built in stages.

Research work now runs on a fleet of separate machines. The principle I held on to while building it was that the central server should not have to trust them. A machine joins only after I approve it, it is given work and nothing more, and if one disappears in the middle of a job, the job is simply done again somewhere else. Losing a machine costs time, not data.

The fleet is upgraded the same careful way. A new version goes to one machine first, and the rollout stops if that machine does not come back healthy. None of that is exciting, and that is the point. I wanted adding compute to be boring.

## Research agents as supervised colleagues

The other change is who does the research. By late 2026, AI agents can use the platform's research tools directly: check a setup, start a run, compare results and read the report.

I treat agents the way I would treat a new team member with a lot of energy: limited access, a written protocol, and a record of everything they did. An agent can do research. It cannot touch anything outside what it has been granted, and the steps that matter wait for a person to approve them.

The interesting engineering was not the model calls. It was the supervision around them: what an agent may start on its own, what needs a human, and how a person takes over a piece of work halfway through. Agents made the research faster. The supervision is what made it safe to leave running.

## Operating it alone

A platform with a fleet and unattended agents needs to explain itself, because there is no operations team. So the system reports on its own health. It records what each part is doing, it raises an alert when something drifts, and it sends me a daily summary. Server upgrades are checked and backed up before they are applied, and they roll back automatically if the new release does not stay healthy.

None of this is glamorous. It is what lets one person ship several changes a day to a system that other machines depend on.

## Where it stands

At the time of this snapshot the product has a public description that matches what it does: find traders on perpetual DEXs, replay their trades under your own fees and account limits, and validate a plan before it trades. By December 2026 it reads traders on six perpetual DEXs.

It still sends no live orders. Live execution is still in design at this point, behind the same gate described in the previous chapter. After two years, the most useful thing I have built is not the engine that can place a trade. It is the system that makes me prove a trade deserves to be placed.
