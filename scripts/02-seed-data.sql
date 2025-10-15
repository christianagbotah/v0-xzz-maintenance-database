-- XZZ Maintenance Database - Seed Data
-- Run this after creating the schema

-- ============================================
-- 1. USERS & TEAMS
-- ============================================

INSERT INTO users (email, full_name, role, timezone) VALUES
('admin@xzz.com', 'System Administrator', 'admin', 'UTC'),
('john.tech@xzz.com', 'John Smith', 'tech', 'Africa/Accra'),
('mary.planner@xzz.com', 'Mary Johnson', 'planner', 'Africa/Accra'),
('bob.supervisor@xzz.com', 'Bob Williams', 'supervisor', 'Africa/Accra'),
('alice.manager@xzz.com', 'Alice Brown', 'manager', 'Africa/Accra');

INSERT INTO teams (name) VALUES
('Maintenance Team A'),
('Maintenance Team B'),
('Planning Team');

INSERT INTO team_members (team_id, user_id) VALUES
(1, 2), -- John in Team A
(2, 2), -- John in Team B
(3, 3); -- Mary in Planning

-- ============================================
-- 2. SITES, AREAS, LINES
-- ============================================

INSERT INTO sites (code, name, address) VALUES
('XZZ-GHA', 'XinZhiZao Ghana Plant', '{"street": "Industrial Area", "city": "Accra", "country": "Ghana"}'),
('XZZ-NGR', 'XinZhiZao Nigeria Plant', '{"street": "Ikeja Industrial Estate", "city": "Lagos", "country": "Nigeria"}');

INSERT INTO areas (site_id, name) VALUES
(1, 'Press Shop'),
(1, 'Assembly Hall'),
(1, 'Paint Shop'),
(2, 'Welding Shop'),
(2, 'Quality Control');

INSERT INTO lines (area_id, name) VALUES
(1, 'Line-01'),
(1, 'Line-02'),
(2, 'Assembly-A'),
(2, 'Assembly-B'),
(3, 'Paint-01');

-- ============================================
-- 3. MACHINES
-- ============================================

INSERT INTO machines (line_id, code, name, manufacturer, model, serial_no, install_date, criticality, status) VALUES
(1, 'PRS-1001', '200T Hydraulic Press', 'XZZ Heavy Industries', 'HP-200', 'HP200-2023-001', '2023-01-15', 5, 'active'),
(1, 'PRS-1002', '150T Hydraulic Press', 'XZZ Heavy Industries', 'HP-150', 'HP150-2023-002', '2023-02-20', 4, 'active'),
(2, 'PRS-2001', '300T Hydraulic Press', 'XZZ Heavy Industries', 'HP-300', 'HP300-2023-003', '2023-03-10', 5, 'active'),
(3, 'ASM-3001', 'Robotic Assembly Station', 'RoboTech', 'RA-500', 'RA500-2023-004', '2023-04-05', 5, 'active'),
(4, 'ASM-4001', 'Manual Assembly Station', 'XZZ', 'MAS-100', 'MAS100-2023-005', '2023-05-12', 3, 'active'),
(5, 'PNT-5001', 'Spray Booth System', 'PaintPro', 'SB-2000', 'SB2000-2023-006', '2023-06-18', 4, 'active');

-- ============================================
-- 4. ASSEMBLIES & BOM
-- ============================================

-- Assemblies for PRS-1001
INSERT INTO assemblies (machine_id, parent_assembly_id, code, name, position) VALUES
(1, NULL, 'HYD', 'Hydraulic System', 'Main'),
(1, NULL, 'ELEC', 'Electrical System', 'Main'),
(1, NULL, 'FRAME', 'Frame & Structure', 'Main');

-- Sub-assemblies for Hydraulic System
INSERT INTO assemblies (machine_id, parent_assembly_id, code, name, position) VALUES
(1, 1, 'PUMP', 'Main Hydraulic Pump', 'HYD-01'),
(1, 1, 'VALVE', 'Control Valve Block', 'HYD-02'),
(1, 1, 'CYL', 'Main Cylinder', 'HYD-03');

-- Assemblies for ASM-3001
INSERT INTO assemblies (machine_id, parent_assembly_id, code, name, position) VALUES
(4, NULL, 'ROBOT', 'Robot Arm Assembly', 'Main'),
(4, NULL, 'CTRL', 'Control System', 'Main'),
(4, 7, 'GRIP', 'End Effector Gripper', 'ROBOT-01');

-- ============================================
-- 5. PARTS
-- ============================================

INSERT INTO parts (part_no, name, spec, uom) VALUES
('P-0001', 'Hydraulic Filter', '10 micron, 150 PSI', 'ea'),
('P-0002', 'Pump Shaft Seal', 'Viton, 50mm ID', 'ea'),
('P-0003', 'Hydraulic Oil', 'ISO VG 46', 'liter'),
('P-0004', 'Pressure Sensor', '0-300 bar, 4-20mA', 'ea'),
('P-0005', 'Solenoid Valve', '24VDC, 1/2" NPT', 'ea'),
('P-0006', 'Bearing 6205', 'Deep groove ball bearing', 'ea'),
('P-0007', 'V-Belt A-50', 'Classical V-belt', 'ea'),
('P-0008', 'Grease', 'Lithium complex EP2', 'kg'),
('P-0009', 'Electrical Cable', '3x2.5mm², 600V', 'meter'),
('P-0010', 'Proximity Sensor', 'M18, PNP, NO, 8mm', 'ea');

-- ============================================
-- 6. ASSEMBLY PARTS (BOM)
-- ============================================

INSERT INTO assembly_parts (assembly_id, part_id, qty_required) VALUES
-- Hydraulic System
(1, 1, 2.0000), -- 2 filters
(1, 3, 50.0000), -- 50 liters oil
(1, 4, 3.0000), -- 3 pressure sensors
-- Pump
(4, 2, 2.0000), -- 2 seals
(4, 6, 4.0000), -- 4 bearings
(4, 8, 0.5000), -- 0.5 kg grease
-- Valve Block
(5, 5, 4.0000), -- 4 solenoid valves
(5, 4, 2.0000), -- 2 pressure sensors
-- Electrical
(2, 9, 25.0000), -- 25 meters cable
(2, 10, 8.0000); -- 8 proximity sensors

-- ============================================
-- 7. SUPPLIERS & STOCK LOCATIONS
-- ============================================

INSERT INTO suppliers (name, contact) VALUES
('HydroTech Supplies', '{"phone": "+233-20-123-4567", "email": "sales@hydrotech.com"}'),
('ElectroParts Ghana', '{"phone": "+233-20-234-5678", "email": "info@electroparts.gh"}'),
('Industrial Bearings Ltd', '{"phone": "+233-20-345-6789", "email": "orders@bearings.com"}');

INSERT INTO stock_locations (code, name, site_id) VALUES
('WH-GHA-01', 'Main Warehouse - Ghana', 1),
('WH-GHA-02', 'Press Shop Storage', 1),
('WH-NGR-01', 'Main Warehouse - Nigeria', 2);

-- ============================================
-- 8. INVENTORY
-- ============================================

INSERT INTO inventory_lots (part_id, supplier_id, stock_location_id, lot_no, unit_cost, qty_on_hand, warranty_expiry) VALUES
(1, 1, 1, 'LOT-2024-001', 45.50, 12.0000, '2025-12-31'),
(2, 1, 1, 'LOT-2024-002', 28.75, 8.0000, '2025-06-30'),
(3, 1, 1, 'LOT-2024-003', 12.00, 200.0000, '2026-12-31'),
(4, 2, 1, 'LOT-2024-004', 125.00, 6.0000, '2027-12-31'),
(5, 2, 1, 'LOT-2024-005', 85.00, 15.0000, '2026-12-31'),
(6, 3, 1, 'LOT-2024-006', 15.50, 24.0000, NULL),
(7, 3, 1, 'LOT-2024-007', 22.00, 10.0000, NULL),
(8, 1, 1, 'LOT-2024-008', 8.50, 50.0000, NULL),
(9, 2, 2, 'LOT-2024-009', 3.25, 100.0000, NULL),
(10, 2, 2, 'LOT-2024-010', 45.00, 20.0000, '2026-12-31');

-- Set min/max levels
INSERT INTO part_minmax (part_id, stock_location_id, min_qty, max_qty) VALUES
(1, 1, 5.0000, 20.0000),
(2, 1, 4.0000, 15.0000),
(3, 1, 100.0000, 300.0000),
(4, 1, 3.0000, 10.0000),
(5, 1, 8.0000, 25.0000),
(6, 1, 10.0000, 50.0000),
(7, 1, 5.0000, 20.0000),
(8, 1, 20.0000, 100.0000),
(9, 2, 50.0000, 200.0000),
(10, 2, 10.0000, 30.0000);

-- ============================================
-- 9. FAILURE CODES
-- ============================================

INSERT INTO failure_codes (group_code, code, description) VALUES
('MECH', 'MECH-01', 'Bearing failure'),
('MECH', 'MECH-02', 'Belt breakage'),
('MECH', 'MECH-03', 'Shaft misalignment'),
('HYD', 'HYD-01', 'Hydraulic leak'),
('HYD', 'HYD-02', 'Pump failure'),
('HYD', 'HYD-03', 'Valve malfunction'),
('ELEC', 'ELEC-01', 'Sensor failure'),
('ELEC', 'ELEC-02', 'Motor overload'),
('ELEC', 'ELEC-03', 'Control system error'),
('OPER', 'OPER-01', 'Operator error'),
('OPER', 'OPER-02', 'Material jam');

-- ============================================
-- 10. METERS
-- ============================================

INSERT INTO meters (machine_id, code, name, uom) VALUES
(1, 'CYCLES', 'Press Cycles', 'cycles'),
(1, 'HOURS', 'Operating Hours', 'hours'),
(4, 'CYCLES', 'Assembly Cycles', 'cycles'),
(4, 'HOURS', 'Operating Hours', 'hours');

-- Sample meter readings
INSERT INTO meter_readings (meter_id, reading, read_at) VALUES
(1, 125000, '2024-01-01 08:00:00'),
(1, 126500, '2024-01-08 08:00:00'),
(1, 128200, '2024-01-15 08:00:00'),
(2, 2450, '2024-01-01 08:00:00'),
(2, 2498, '2024-01-08 08:00:00'),
(2, 2546, '2024-01-15 08:00:00');

-- ============================================
-- 11. MAINTENANCE PLANS
-- ============================================

INSERT INTO maintenance_plans (code, machine_id, assembly_id, title, pm_instructions, plan_type, frequency_days, next_due_at) VALUES
('PM-PRS1001-01', 1, 1, 'Hydraulic System Monthly Check', 
'1. Check hydraulic oil level\n2. Inspect for leaks\n3. Replace filters if dirty\n4. Check pressure readings\n5. Lubricate pump bearings', 
'time', 30, DATE_ADD(NOW(), INTERVAL 15 DAY)),

('PM-PRS1001-02', 1, 2, 'Electrical System Quarterly Inspection', 
'1. Check all electrical connections\n2. Test sensors\n3. Inspect cables for damage\n4. Clean control panel\n5. Test emergency stops', 
'time', 90, DATE_ADD(NOW(), INTERVAL 45 DAY)),

('PM-PRS1001-03', 1, NULL, 'Annual Overhaul', 
'1. Complete machine inspection\n2. Replace all wear parts\n3. Recalibrate sensors\n4. Update software\n5. Performance testing', 
'time', 365, DATE_ADD(NOW(), INTERVAL 180 DAY));

INSERT INTO maintenance_plans (code, machine_id, title, pm_instructions, plan_type, meter_id, meter_interval, next_due_at) VALUES
('PM-PRS1001-04', 1, 'Filter Change - Cycle Based', 
'1. Stop machine\n2. Drain hydraulic system\n3. Replace filters\n4. Refill with fresh oil\n5. Check for leaks\n6. Test operation', 
'meter', 1, 10000, DATE_ADD(NOW(), INTERVAL 20 DAY));

-- ============================================
-- 12. WORK ORDERS
-- ============================================

INSERT INTO work_orders (code, machine_id, assembly_id, requestor_id, assignee_team_id, status, priority, title, description, requested_at) VALUES
('WO-2024-001', 1, 1, 2, 1, 'in_progress', 'high', 'Hydraulic leak repair', 
'Hydraulic oil leak detected at pump seal. Requires immediate attention.', 
DATE_SUB(NOW(), INTERVAL 2 DAY)),

('WO-2024-002', 1, NULL, 3, 1, 'planned', 'normal', 'Monthly PM - Hydraulic System', 
'Scheduled preventive maintenance for hydraulic system.', 
DATE_SUB(NOW(), INTERVAL 1 DAY)),

('WO-2024-003', 4, 7, 2, 2, 'completed', 'urgent', 'Robot gripper malfunction', 
'End effector gripper not closing properly. Production stopped.', 
DATE_SUB(NOW(), INTERVAL 5 DAY)),

('WO-2024-004', 1, 2, 4, 1, 'waiting_parts', 'high', 'Pressure sensor replacement', 
'Pressure sensor reading erratic values. Replacement required.', 
DATE_SUB(NOW(), INTERVAL 3 DAY)),

('WO-2024-005', 6, NULL, 2, 2, 'draft', 'low', 'Paint booth filter change', 
'Routine filter replacement for paint booth system.', 
NOW());

-- Work order tasks
INSERT INTO wo_tasks (work_order_id, seq, instruction, estimated_minutes, is_done) VALUES
(1, 1, 'Isolate machine and lock out', 15, TRUE),
(1, 2, 'Drain hydraulic system', 30, TRUE),
(1, 3, 'Remove old pump seals', 45, TRUE),
(1, 4, 'Install new seals', 45, FALSE),
(1, 5, 'Refill hydraulic oil', 20, FALSE),
(1, 6, 'Test for leaks', 30, FALSE);

-- Work order labor
INSERT INTO wo_labor (work_order_id, user_id, started_at, ended_at) VALUES
(1, 2, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY) + INTERVAL 3 HOUR),
(3, 2, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY) + INTERVAL 2 HOUR);

-- ============================================
-- 13. DOWNTIME EVENTS
-- ============================================

INSERT INTO downtime_events (machine_id, started_at, ended_at, failure_code_id, work_order_id, note) VALUES
(1, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY) + INTERVAL 3 HOUR, 4, 1, 'Hydraulic leak at pump seal'),
(4, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY) + INTERVAL 2 HOUR, 7, 3, 'Gripper sensor malfunction'),
(1, DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY) + INTERVAL 1 HOUR, 7, NULL, 'Pressure sensor reading error'),
(1, DATE_SUB(NOW(), INTERVAL 15 DAY), DATE_SUB(NOW(), INTERVAL 15 DAY) + INTERVAL 4 HOUR, 6, NULL, 'Control valve stuck');
