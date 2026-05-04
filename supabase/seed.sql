insert into assessment_templates (name, trade, role_type, version, is_active)
values ('HVAC Service Technician Readiness Assessment', 'HVAC', 'Service Technician', 1, true)
on conflict do nothing;
-- Add 20 full questions from product spec here in production seed.
