-- Trips by pickup zone
select pu_location_id, count(*) as trips from yellow_trips_sample group by 1 order by 2 desc;
