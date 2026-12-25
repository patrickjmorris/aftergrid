-- Share of visits citing mice (04L), by cuisine
with visits as (
  select camis, cuisine_description, inspection_date, inspection_type,
         max(case when violation_code = '04L' then 1 else 0 end) as mice
  from restaurant_inspections
  where inspection_type like 'Cycle Inspection%'
  group by all
)
select cuisine_description, avg(mice) as mice_rate, count(*) as visits
from visits group by 1 having count(*) >= 100 order by 2 desc;
