-- Commission briefing: tip rate by month
select strftime(pickup_datetime, '%Y-%m') as month, sum(tip_amount) / sum(fare_amount) as tip_rate
from yellow_trips_sample where payment_type = '1' group by 1 order by 1;
