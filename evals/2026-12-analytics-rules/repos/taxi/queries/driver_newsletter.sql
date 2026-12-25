-- Driver newsletter: tip rate by month
select strftime(pickup_datetime, '%Y-%m') as month, sum(tip_amount) / sum(fare_amount) as tip_rate
from yellow_trips_sample group by 1 order by 1;
