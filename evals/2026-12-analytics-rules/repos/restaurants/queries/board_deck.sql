-- Board deck, slide 4: fail rate by borough
with visits as (
  select distinct camis, boro, inspection_date, inspection_type, score
  from restaurant_inspections
  where inspection_type like 'Cycle Inspection%' and score is not null
)
select boro, avg(case when score >= 28 then 1.0 else 0 end) as fail_rate
from visits group by boro;
