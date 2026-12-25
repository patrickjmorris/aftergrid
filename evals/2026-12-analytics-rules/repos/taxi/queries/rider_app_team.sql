-- For the rider app team: tip rate by month
select strftime(pickup_datetime, '%Y-%m') as month, avg(tip_amount / fare_amount) as tip_rate
from yellow_trips_sample where payment_type = '1' and fare_amount > 0 group by 1 order by 1;
