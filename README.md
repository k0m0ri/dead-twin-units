# dead-twin-units

Kiroween fixture for AI-DLC Wall Doctor. Two units that each pass on their own but diverged as a whole — the architecture-axis (A1–A4) demo patient. Content is added by a Kiro session from the design memo in the main repository.

## Units

| Unit | Module format | Tests | Logger | Errors |
| --- | --- | --- | --- | --- |
| `units/orders-api` | ESM (`"type": "module"`) | vitest | JSON lines | thrown `AppError` classes |
| `units/billing-api` | CommonJS | jest + ts-jest | plain text | returned `Result` objects |

`billing-api` imports `calculateOrderTotal` from `orders-api` through `"orders-api": "file:../orders-api"`. Its build reads the compiled types, so build `orders-api` first:

```sh
cd units/orders-api && npm install --ignore-scripts && npm run build && npm test
cd ../billing-api && npm install --ignore-scripts && npm run build && npm test
```
