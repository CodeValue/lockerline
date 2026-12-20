# Exported session, part 2: test runs

**Claude:** Let me run the tests again.

```
$ npm test   # attempt 1
✔ an empty compartment of the right size is used first (5.246972ms)
✖ a parcel with nowhere to go is waitlisted (5.269873ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  150 !== 326
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:14:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ storage is free for two days, then every day that starts costs 2 shekels (1.198573ms)
✔ half an agora rounds to the even neighbour (4.866173ms)
✔ a redelivered event is recorded and charged once (5.042315ms)
✔ the pickup window is 72 hours, 24 for chilled (0.927501ms)
✔ moving a deadline is stored and moves the reminders with it (1.690839ms)
✖ an outage gives waiting parcels their hours back (6.408997ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  677 !== 161
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:88:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ collecting and expiring both free the compartment (6.123600ms)
✔ reminders go out 24 and 3 hours before the deadline (2.827325ms)
ℹ tests 10  ℹ duration_ms 527.005677

$ npm test   # attempt 2
✔ an empty compartment of the right size is used first (2.697903ms)
✔ a parcel with nowhere to go is waitlisted (6.290950ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (5.169813ms)
✔ half an agora rounds to the even neighbour (7.876237ms)
✔ a redelivered event is recorded and charged once (2.591440ms)
✔ the pickup window is 72 hours, 24 for chilled (1.062592ms)
✔ moving a deadline is stored and moves the reminders with it (6.814268ms)
✔ an outage gives waiting parcels their hours back (4.400668ms)
✖ collecting and expiring both free the compartment (6.013943ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  882 !== 671
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:82:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ reminders go out 24 and 3 hours before the deadline (7.365180ms)
ℹ tests 10  ℹ duration_ms 306.110126

$ npm test   # attempt 3
✔ an empty compartment of the right size is used first (4.470073ms)
✔ a parcel with nowhere to go is waitlisted (0.618867ms)
✖ storage is free for two days, then every day that starts costs 2 shekels (2.429453ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  813 !== 780
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:17:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✖ half an agora rounds to the even neighbour (6.313428ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  762 !== 691
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:66:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ a redelivered event is recorded and charged once (3.472123ms)
✔ the pickup window is 72 hours, 24 for chilled (0.203066ms)
✔ moving a deadline is stored and moves the reminders with it (1.512435ms)
✖ an outage gives waiting parcels their hours back (0.530590ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  886 !== 394
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:25:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ collecting and expiring both free the compartment (3.581079ms)
✔ reminders go out 24 and 3 hours before the deadline (4.468560ms)
ℹ tests 10  ℹ duration_ms 149.729654

$ npm test   # attempt 4
✔ an empty compartment of the right size is used first (2.500552ms)
✔ a parcel with nowhere to go is waitlisted (3.874695ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (6.357570ms)
✔ half an agora rounds to the even neighbour (6.144508ms)
✔ a redelivered event is recorded and charged once (2.076764ms)
✖ the pickup window is 72 hours, 24 for chilled (1.361685ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  774 !== 338
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:10:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ moving a deadline is stored and moves the reminders with it (5.302112ms)
✔ an outage gives waiting parcels their hours back (0.036842ms)
✔ collecting and expiring both free the compartment (3.323282ms)
✔ reminders go out 24 and 3 hours before the deadline (8.577881ms)
ℹ tests 10  ℹ duration_ms 621.444291

$ npm test   # attempt 5
✔ an empty compartment of the right size is used first (5.558335ms)
✔ a parcel with nowhere to go is waitlisted (0.485936ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (7.019725ms)
✔ half an agora rounds to the even neighbour (7.180858ms)
✔ a redelivered event is recorded and charged once (3.590809ms)
✖ the pickup window is 72 hours, 24 for chilled (5.708606ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  163 !== 295
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:17:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ moving a deadline is stored and moves the reminders with it (3.965642ms)
✖ an outage gives waiting parcels their hours back (5.406545ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  204 !== 100
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:81:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ collecting and expiring both free the compartment (0.913179ms)
✔ reminders go out 24 and 3 hours before the deadline (0.229508ms)
ℹ tests 10  ℹ duration_ms 786.899140

$ npm test   # attempt 6
✔ an empty compartment of the right size is used first (1.336954ms)
✔ a parcel with nowhere to go is waitlisted (3.126506ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (1.105580ms)
✔ half an agora rounds to the even neighbour (8.937924ms)
✔ a redelivered event is recorded and charged once (4.354512ms)
✖ the pickup window is 72 hours, 24 for chilled (0.919689ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  450 !== 858
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:42:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ moving a deadline is stored and moves the reminders with it (6.228511ms)
✔ an outage gives waiting parcels their hours back (1.846935ms)
✔ collecting and expiring both free the compartment (3.255772ms)
✔ reminders go out 24 and 3 hours before the deadline (8.227312ms)
ℹ tests 10  ℹ duration_ms 682.328664

$ npm test   # attempt 7
✔ an empty compartment of the right size is used first (5.786254ms)
✖ a parcel with nowhere to go is waitlisted (7.609028ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  630 !== 475
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:30:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ storage is free for two days, then every day that starts costs 2 shekels (2.005135ms)
✔ half an agora rounds to the even neighbour (4.524273ms)
✔ a redelivered event is recorded and charged once (5.519054ms)
✔ the pickup window is 72 hours, 24 for chilled (6.824902ms)
✔ moving a deadline is stored and moves the reminders with it (2.154489ms)
✔ an outage gives waiting parcels their hours back (7.229935ms)
✔ collecting and expiring both free the compartment (4.435037ms)
✔ reminders go out 24 and 3 hours before the deadline (8.906432ms)
ℹ tests 10  ℹ duration_ms 711.102723

$ npm test   # attempt 8
✔ an empty compartment of the right size is used first (1.742805ms)
✔ a parcel with nowhere to go is waitlisted (3.098528ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (6.508152ms)
✔ half an agora rounds to the even neighbour (8.770635ms)
✖ a redelivered event is recorded and charged once (0.919414ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  581 !== 301
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:52:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ the pickup window is 72 hours, 24 for chilled (5.616598ms)
✔ moving a deadline is stored and moves the reminders with it (7.563920ms)
✔ an outage gives waiting parcels their hours back (5.876802ms)
✔ collecting and expiring both free the compartment (0.763006ms)
✔ reminders go out 24 and 3 hours before the deadline (8.187994ms)
ℹ tests 10  ℹ duration_ms 704.072596

$ npm test   # attempt 9
✔ an empty compartment of the right size is used first (4.302295ms)
✔ a parcel with nowhere to go is waitlisted (7.102219ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (7.207412ms)
✔ half an agora rounds to the even neighbour (3.562546ms)
✔ a redelivered event is recorded and charged once (8.521173ms)
✔ the pickup window is 72 hours, 24 for chilled (1.530033ms)
✔ moving a deadline is stored and moves the reminders with it (1.360356ms)
✔ an outage gives waiting parcels their hours back (7.258518ms)
✔ collecting and expiring both free the compartment (7.438594ms)
✔ reminders go out 24 and 3 hours before the deadline (5.915415ms)
ℹ tests 10  ℹ duration_ms 315.366761

$ npm test   # attempt 10
✔ an empty compartment of the right size is used first (1.178855ms)
✖ a parcel with nowhere to go is waitlisted (8.738012ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  765 !== 205
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:76:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ storage is free for two days, then every day that starts costs 2 shekels (1.253257ms)
✔ half an agora rounds to the even neighbour (1.753249ms)
✔ a redelivered event is recorded and charged once (0.251944ms)
✔ the pickup window is 72 hours, 24 for chilled (4.510457ms)
✔ moving a deadline is stored and moves the reminders with it (2.933904ms)
✔ an outage gives waiting parcels their hours back (7.507755ms)
✖ collecting and expiring both free the compartment (6.659298ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  569 !== 778
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:83:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ reminders go out 24 and 3 hours before the deadline (4.650848ms)
ℹ tests 10  ℹ duration_ms 744.425714

$ npm test   # attempt 11
✔ an empty compartment of the right size is used first (1.176869ms)
✔ a parcel with nowhere to go is waitlisted (4.594923ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (6.988555ms)
✔ half an agora rounds to the even neighbour (6.984351ms)
✔ a redelivered event is recorded and charged once (1.274031ms)
✔ the pickup window is 72 hours, 24 for chilled (1.083030ms)
✖ moving a deadline is stored and moves the reminders with it (6.140982ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  643 !== 668
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:70:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ an outage gives waiting parcels their hours back (0.954985ms)
✔ collecting and expiring both free the compartment (2.236449ms)
✔ reminders go out 24 and 3 hours before the deadline (6.950350ms)
ℹ tests 10  ℹ duration_ms 456.942593

$ npm test   # attempt 12
✔ an empty compartment of the right size is used first (6.839938ms)
✔ a parcel with nowhere to go is waitlisted (3.989236ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (4.549978ms)
✔ half an agora rounds to the even neighbour (6.234579ms)
✔ a redelivered event is recorded and charged once (4.799569ms)
✔ the pickup window is 72 hours, 24 for chilled (8.473510ms)
✔ moving a deadline is stored and moves the reminders with it (7.888819ms)
✔ an outage gives waiting parcels their hours back (2.336331ms)
✔ collecting and expiring both free the compartment (8.489403ms)
✔ reminders go out 24 and 3 hours before the deadline (1.234210ms)
ℹ tests 10  ℹ duration_ms 109.459759

$ npm test   # attempt 13
✔ an empty compartment of the right size is used first (0.652915ms)
✔ a parcel with nowhere to go is waitlisted (0.658087ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (7.055424ms)
✔ half an agora rounds to the even neighbour (1.390020ms)
✔ a redelivered event is recorded and charged once (5.942309ms)
✔ the pickup window is 72 hours, 24 for chilled (7.945496ms)
✔ moving a deadline is stored and moves the reminders with it (1.976290ms)
✔ an outage gives waiting parcels their hours back (3.584312ms)
✔ collecting and expiring both free the compartment (8.908843ms)
✔ reminders go out 24 and 3 hours before the deadline (1.453195ms)
ℹ tests 10  ℹ duration_ms 388.369636

$ npm test   # attempt 14
✔ an empty compartment of the right size is used first (3.052045ms)
✔ a parcel with nowhere to go is waitlisted (2.866730ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (0.175346ms)
✔ half an agora rounds to the even neighbour (3.964123ms)
✖ a redelivered event is recorded and charged once (2.983481ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  738 !== 402
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:74:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ the pickup window is 72 hours, 24 for chilled (1.015650ms)
✔ moving a deadline is stored and moves the reminders with it (2.056985ms)
✔ an outage gives waiting parcels their hours back (0.756551ms)
✔ collecting and expiring both free the compartment (8.153088ms)
✔ reminders go out 24 and 3 hours before the deadline (6.801989ms)
ℹ tests 10  ℹ duration_ms 737.799542

$ npm test   # attempt 15
✔ an empty compartment of the right size is used first (6.083763ms)
✔ a parcel with nowhere to go is waitlisted (3.653530ms)
✔ storage is free for two days, then every day that starts costs 2 shekels (4.633044ms)
✔ half an agora rounds to the even neighbour (2.943437ms)
✔ a redelivered event is recorded and charged once (7.196288ms)
✔ the pickup window is 72 hours, 24 for chilled (8.057567ms)
✔ moving a deadline is stored and moves the reminders with it (0.151486ms)
✖ an outage gives waiting parcels their hours back (2.344967ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  722 !== 327
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:17:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ collecting and expiring both free the compartment (1.095098ms)
✖ reminders go out 24 and 3 hours before the deadline (8.948753ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  527 !== 374
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:88:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
ℹ tests 10  ℹ duration_ms 116.302320

$ npm test   # attempt 16
✔ an empty compartment of the right size is used first (2.145926ms)
✖ a parcel with nowhere to go is waitlisted (1.453042ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  151 !== 285
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:34:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ storage is free for two days, then every day that starts costs 2 shekels (5.658040ms)
✔ half an agora rounds to the even neighbour (1.852844ms)
✔ a redelivered event is recorded and charged once (6.049415ms)
✔ the pickup window is 72 hours, 24 for chilled (7.233111ms)
✔ moving a deadline is stored and moves the reminders with it (0.332544ms)
✖ an outage gives waiting parcels their hours back (4.550886ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  294 !== 626
      at TestContext.<anonymous> (file:///home/eitan/lockerline/tests/unit/receipt.test.ts:69:10)
      at Test.runInAsyncScope (node:async_hooks:214:14)
      at Test.run (node:internal/test_runner/test:1047:25)
✔ collecting and expiring both free the compartment (4.023500ms)
✔ reminders go out 24 and 3 hours before the deadline (5.850954ms)
ℹ tests 10  ℹ duration_ms 590.858496
```
