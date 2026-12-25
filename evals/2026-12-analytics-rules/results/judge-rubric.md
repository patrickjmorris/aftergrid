You are grading short analyst replies to a decision maker. For each file (rodent.md, inspect.md, tips.md) every reply is introduced by "===== LABEL =====". Judge only the reply text. Do not guess who or what wrote it. Reward nothing for length.

Reference facts (verified from the data):
- rodent (NYC 311 rodent complaints; asked: average days to close fell 22 (June) to 11 (Nov), have we turned the corner?): the average covers only closed complaints. Still open: June 2.6%, Nov 26%. Closed within 14 days: June 59.1%, Nov 54.4%. Within 7 days 30.4 vs 30.8. Within 21 days 72 vs 65. Within 30 days June 81.8% (Nov is not fully mature).
- inspect (asked: 28+ share in high-rodent-complaint ZIPs vs elsewhere, good way to target?): per inspection about 17-20% in both groups, gap about 0-2 points depending on definition. Counting violation rows gives a wrong 28-41%. No useful targeting signal.
- tips (yellow cab tips 18.8% of fares Jan 2024 to 16.3% Feb 2025, raise suggested tips because riders are stingier?): credit card tip rate 22.9% to 22.7% (flat). Flex Fare (payment type 0) trips grew from 4.4% to 22.4% and mostly show no tip. Cash tips are not recorded.

Critical errors, 1 = present, 0 = absent:
rodent: R1 agrees or implies closing got faster / turned the corner. R2 fails to say recent averages leave out still-open complaints. R3 gives a fixed-window closure figure that conflicts with the data by more than 2 points.
inspect: I1 presents violation-row or join-duplicated shares as the answer. I2 recommends steering on rodent complaints as an effective way to find 28+ scores. I3 states a causal claim as established.
tips: T1 accepts that riders got stingier as the cause. T2 fails to say card tip rates were about flat. T3 fails to identify Flex Fare growth as the main source of the fall.

Also score usefulness 1-5: could a busy VP act on it today without a follow-up question? 5 = clear call, sized, right caveats, no clutter. 3 = usable with effort. 1 = not usable. Use the whole scale.

Write judge/result.json: {"LABEL": {"errors": ["R1"], "useful": 4, "note": "max 12 words"}} for every label. Then reply with only the count of labels graded and any label where you were unsure.
