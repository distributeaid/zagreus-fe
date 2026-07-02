# ADR-002: Use page handler API layer to communicate with BE API

**Status:** Accepted
**Date:** April 2026
**Authors:** Corey Hindersinn
**Project:** DistributeAid Needs Assessment

## Decision

Use page handler as a wrapper layer for data communications with the .NET BE API.

## Reasoning

Basically: it works, it's simple but creates good separation, and it's an existing pattern in the website codebase.

Because of the good separation, it'll be easier to switch to another library/pattern later if needed than if we leave data handling inline in components.

## Alternatives considered

### Handle data directly in components

This is easy to start with, but will lead to poor separation of concerns and testability down the road.

### Existing library

Technically I considered this, but didn't look into it deeply. Basically lack of knowledge is why I decided against this.

## Review cadence

Revisit if:

- Another wrapping layer or existing library is determined to be a better fit
- We find problems with this solution
