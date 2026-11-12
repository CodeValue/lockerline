# 0004 VAT is rounded half to even

Accepted, November 2026. Replaces the half-up rule from the first billing version. The auditor found half-up overcharged senders by 0.4% over a year of small amounts. `money.vat()` implements it. Nothing else rounds VAT.
