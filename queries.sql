-- Which devices need repair and who has them?
SELECT device_id, device_type, assigned_to
FROM devices WHERE status = 'Repair' ORDER BY device_id;

-- How many devices are in each status?
SELECT status, COUNT(*) AS device_count
FROM devices GROUP BY status ORDER BY status;

-- Which equipment is available as a spare?
SELECT device_id, device_type, assigned_to
FROM devices WHERE status = 'Spare' ORDER BY device_id;
