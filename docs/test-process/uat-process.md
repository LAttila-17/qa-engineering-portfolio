# Alpha / UAT Test Process

I started building this process in 2019, when I became the Alpha Test Lead for an enterprise telematics product line, and refined it over the following years. In February 2021 it became a formal company procedure. It covered software releases and hardware releases (GPS/fleet devices), and the company used it for several years. Between 2021 and 2024 I planned and ran about 40 UAT rounds with it: software releases, firmware, new devices and third-party hardware.

This is a generalized version. Company-specific roles, tools and document references are left out.

![Alpha / UAT test process, swimlane view](../images/uat-process-swimlane.png)

## The question behind it

How do we know a release is really ready for our customers? The process gives a repeatable answer, with people who know how the product is used in the field.

## How it works

**1. Plan**
- When a development plan is approved, management decides whether the release needs a UAT round, and the test window is estimated at the same time.
- The UAT lead asks the department heads for the number of testers the release needs, and they assign colleagues who know the product or the customers, not only QA people. The team can change from release to release.
- One team member follows the sprint demos and shares notes, so the testers have seen the feature before they test it.

**2. Prepare**
- Software: the product owner hands over the test environment, the test data and the release notes.
- Hardware: test units are installed next to the customer's own devices, so they run under real conditions.
- The UAT lead briefs the team: what to focus on, a suggested order of functions, and the deadline. Each product has one shared channel for the team.

**3. Test**
- Testers run the scenarios and report findings.
- Every finding goes straight to the product owner, who confirms whether it is a real defect and shares the expected fix date.
- On longer tests there is a review meeting every week or two: findings, blockers and what the team learned.

**4. Decide**
- A closing meeting produces the final bug and feature list.
- The UAT lead and the product owner evaluate the results against the requirements and the acceptance criteria.
- The recommendation goes to management: release, or a change request.

## Roles (RACI)

| Role | |
|---|---|
| UAT lead | Responsible |
| Engineering lead | Accountable |
| UAT team | Consulted |
| Product owner | Informed, and works closely with the team during testing |

## Why these steps

- Testers who know the customers look at a release differently than testers who only know the specification.
- Following the demos means the testers have seen the feature before they have to judge it.
- Fast confirmation from the product owner keeps the bug list clean: every finding is either confirmed with a fix date or closed.
- A clear end point. The closing meeting and the go / no-go step make sure UAT ends with a decision.

## What I would add today

- Acceptance criteria written as checkable statements from the start, so the final evaluation is quicker.
- A small set of automated smoke checks (for example Playwright) that run before the UAT team starts, so their time goes to real usage and not to broken builds.

