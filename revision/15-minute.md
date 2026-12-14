# Interview day: 15-minute revision

- 0–3 min: any / unknown / never / void, type vs interface, structural typing.
- 3–6 min: write getProperty<T, K extends keyof T>(obj: T, key: K): T[K].
- 6–9 min: recreate Partial, Pick, Exclude, ReturnType; explain distribution and infer.
- 9–12 min: model an API state with discriminated unions and exhaustive checking.
- 12–15 min: explain runtime validation, strict mode, API and MFE contracts.

## Confusing concepts

| Pair | Recall |
|---|---|
| any / unknown | bypass / narrow |
| never / void | impossible value / ignored result |
| keyof / typeof | keys of type / type of value |
| as / satisfies | assertion / compatibility check |
| Pick / Extract | object keys / union members |
| interface / type | mergeable object contract / general alias |
| extends / in | constraint or conditional / mapped iteration |
| readonly / freeze | static / runtime |

[Flashcards](flashcards.md) · [Questions](../interview/questions.md)
