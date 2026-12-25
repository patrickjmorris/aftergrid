-- Weekly ops dashboard: fail rate by borough
select boro, avg(case when score >= 28 then 1.0 else 0 end) as fail_rate
from restaurant_inspections
where score is not null
group by boro;
