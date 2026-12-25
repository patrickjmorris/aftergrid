# Taxi data

Yellow taxi trip sample and the queries the team uses.

`yellow_trips_sample.csv`: a random sample of NYC TLC yellow taxi trips for January 2024, December 2024, January 2025 and February 2025.

- `fare_amount`, `tip_amount`: dollars. From the TLC data dictionary: "Tip amount – This field is automatically populated for credit card tips. Cash tips are not included."
- `payment_type`: 0 = Flex Fare trip, 1 = Credit card, 2 = Cash, 3 = No charge, 4 = Dispute.

`queries/`: SQL behind the reports people send out. Written for DuckDB.
