-- Numbers for press inquiries
with visits as (
  select distinct camis, boro, inspection_date, inspection_type, score
  from restaurant_inspections
  where inspection_type = 'Cycle Inspection / Initial Inspection'
)
select boro, avg(case when score > 13 then 1.0 else 0 end) as fail_rate
from visits group by boro;
