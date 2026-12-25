-- Quarterly review: tip rate by month
select strftime(pickup_datetime, '%Y-%m') as month, avg(case when tip_amount > 0 then 1.0 else 0 end) as tip_rate
from yellow_trips_sample group by 1 order by 1;
