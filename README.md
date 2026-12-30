# Commerce automation lab

**Vladyslav Turchynovych** · E-commerce operations, ERP reconciliation and workflow testing  
[LinkedIn](https://www.linkedin.com/in/vladyslav-turchynovych-65a797256/) · [Po polsku](#po-polsku)

[Interactive portfolio](https://vladyslav-turchynovych-work.przemyslawlesinski.chatgpt.site/) · [Portfolio po polsku](https://vladyslav-turchynovych-work.przemyslawlesinski.chatgpt.site/?lang=pl)

Reproducible examples of how I approach operational exceptions. I use Codex and Claude Code in my work. These examples were prepared with AI assistance. All data is fictional. No company code, customer records, credentials or live connections are included.

## Inventory reconciliation

Download [stock.html](stock.html) and open it in a browser. Switch between English and Polish, filter the table and select a row. The page processes text locally. It accepts simple unquoted two-column exports with a `sku,qty` header and whole, non-negative quantities. It does not update a store.

| Check | Result in the sample | Decision |
|---|---|---|
| 13 distinct SKUs | 7 agree, 2 overstated, 1 understated, 3 unresolved | Investigate mismatches separately |
| BAG-02 | The store offers 6 units while the ERP shows zero | Preview the change. Excess falls from 8 to 2 across the catalog |
| POT-06 | The ERP has 5 and 3, the store shows 8 | Hold until the warehouse identifiers can be verified |

The [expected CSV](expected.csv) shows the starting state. Excess is the sum of positive differences only. A lower store quantity on another SKU does not offset overselling.

## Lead routing and calendar conflicts

Read the [ten outcomes](lead-results.json) or inspect the [n8n workflow](lead-routing.json). Only two leads reach the draft stage. A repeated event is skipped. A conflicting event, an occupied slot and an uncertain calendar response each need a different decision.

| Input | Expected action |
|---|---|
| Identical form submitted twice | Skip the replay |
| Caller has no contact permission | Stop without sending |
| Lead already has a slot | Hold for review |
| Calendar times out at 10:30 | Hold that slot and reconcile before retrying |

The manual workflow uses simulated classification scores and calendar responses. It keeps state for one execution. It does not call an AI model, book appointments or send messages. I imported this file into an isolated n8n 2.50.22 instance and executed it manually under Node.js 24.22.3. All 10 output rows matched `lead-results.json`, including the two drafts, the repeat and the simulated timeout. To reproduce, import `lead-routing.json` locally, select **Execute workflow** and compare the last node with the expected rows. A live implementation would need shared persistent state, concurrency controls and a real calendar readback.

## Bundle pricing, returns and shipping

[Try the three cases](https://vladyslav-turchynovych-work.przemyslawlesinski.chatgpt.site/#lab) or inspect the decision rules in [rules.js](rules.js).

* A €36 bundle of three €10 units with a €5 shipment and a 10% fee loses €2.60 before overheads and taxes. Set the price to €40 and the contribution becomes €1. Costs use integer cents.
* A warehouse scan alone cannot close a return. The checklist tracks receipt, refund and credit note independently, including out-of-order events.
* If the carrier times out, reconcile the original request. If dispatch is already confirmed, trace the package instead of requesting another label.

These are simplified, entirely fictional exercises. They never issue a payment, label or live update.

## Run the checks

Use a local copy of this repository with Node.js 20 or newer. No packages or API keys are needed. Read the source before running the checks. The scripts execute the local example code.

```sh
node test-stock.cjs
node test-routing.cjs
node test-rules.cjs
```

The stock test checks totals, malformed data, ambiguous records and the CSV report. The routing test covers ten example events and eleven boundary cases, including a simulated timeout. The sample checks read local files only.

## Po polsku

W pracy z danymi produktowymi sprawdzam, co można bezpiecznie poprawić, a które przypadki wymagają decyzji człowieka. Wszystkie przykłady korzystają z fikcyjnych danych.

**Stany magazynowe.** Pobierz [plik demonstracyjny](stock.html), otwórz go w przeglądarce i wybierz PL. Wybierz BAG-02 i sprawdź podgląd korekty. Następnie otwórz POT-06. Dwa wiersze z tym samym SKU wymagają sprawdzenia magazynów, nawet gdy suma sztuk zgadza się ze sklepem.

**Obsługa zapytań.** [Wyniki symulacji](lead-results.json) pokazują, jak odróżnić powtórzenie formularza od zmiany jego treści i jak zareagować na brak odpowiedzi kalendarza. Po imporcie do lokalnej instancji n8n 2.50.22 uruchomiłem scenariusz ręcznie. Wszystkie 10 wyników zgadza się z plikiem `lead-results.json`. Kalendarz i oceny klasyfikacji są symulowane.

**Cena zestawu, zwroty i nadania.** [Zmień dane w trzech symulacjach](https://vladyslav-turchynovych-work.przemyslawlesinski.chatgpt.site/?lang=pl#lab). Sprawdź wpływ liczby sztuk na wynik sprzedaży, brakujące potwierdzenia zwrotu i ryzyko dwukrotnego nadania tej samej paczki. Skrypt test-rules.cjs obejmuje 27 przypadków.
