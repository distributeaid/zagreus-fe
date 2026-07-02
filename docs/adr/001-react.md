# ADR-001: Use NextJS/Typescript as basic app stack

**Status:** Accepted
**Date:** April 2026
**Authors:** Corey Hindersinn
**Project:** DistributeAid Needs Assessment

## Context

DistributeAid is building a new Needs Assessment system to replace a series of Google Forms and spreadsheets that have outgrown their capacity. The system needs to collect, store, and render structured aid needs from frontline organisations and hubs across multiple crisis contexts.

The team needed to choose a frontend framework. The constraints shaping this decision were:

- **Open source, volunteer-driven development.** Contributors will vary in experience and background. The codebase needs to be approachable and well-structured enough that a new volunteer can find their way around without deep institutional knowledge.
- **No US infrastructure dependency.** DistributeAid is actively trying to reduce reliance on US-based cloud providers for political and ethical reasons. The chosen stack must run cleanly on EU-based infrastructure.
- **Existing JavaScript/TypeScript and Python codebase.** Most current DA projects use JS/TS or Python.
- **Existing NextJs/Typescript project.** The most active current DA project uses NextJs/Typescript, so most of the tech team is already used to working in that framework.
One experienced C# developer on the founding engineering team.** Not a deciding factor, but relevant for initial momentum.

Candidates considered: React, Angular, Javascript, Typescript


## Decision

Use React, NextJS, and Typescript as the foundation for the FE.

## Reasoning

### Familiarity

NextJs/Typescript is already familiar to the tech team. It's also a generally well known stack, and is likely to be legible to new volunteers on the team.

### PWA

NextJs allows us to easily enable the progressive web app (PWA)
support to present the app in multiple form factors (desktop, mobile, app, etc)
using a single codebase.

## Alternatives considered

I considered the alternatives, but not very hard. This decision was largely made for reasons of familiarity.
