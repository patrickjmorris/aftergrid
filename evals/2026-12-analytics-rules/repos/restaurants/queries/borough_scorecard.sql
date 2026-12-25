-- Borough scorecard sent to borough presidents
with visits as (
  select distinct camis, boro, inspection_date, inspection_type, score
  from restaurant_inspections
  where inspection_type in ('Cycle Inspection / Initial Inspection',
                            'Pre-permit (Operational) / Initial Inspection')
)
select boro, avg(case when score >= 28 then 1.0 else 0 end) as fail_rate
from visits group by boro;
