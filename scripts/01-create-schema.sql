-- XZZ Maintenance Database Schema (MySQL Compatible)
-- Run this script first to create all tables

-- ============================================
-- 1. USERS & TEAMS
-- ============================================

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role ENUM('tech','planner','supervisor','manager','viewer','admin') NOT NULL,
  timezone VARCHAR(50) DEFAULT 'UTC',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE teams (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE team_members (
  team_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  PRIMARY KEY (team_id, user_id),
  FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 2. ASSET HIERARCHY
-- ============================================

CREATE TABLE sites (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  address JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sites_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE areas (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  site_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_site_area (site_id, name),
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE,
  INDEX idx_areas_site (site_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  area_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_area_line (area_id, name),
  FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE CASCADE,
  INDEX idx_lines_area (area_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE machines (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  line_id BIGINT NOT NULL,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  manufacturer VARCHAR(255),
  model VARCHAR(255),
  serial_no VARCHAR(255),
  install_date DATE,
  criticality TINYINT CHECK (criticality BETWEEN 1 AND 5),
  status ENUM('active','spare','retired') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_line_machine (line_id, code),
  FOREIGN KEY (line_id) REFERENCES lines(id) ON DELETE CASCADE,
  INDEX idx_machines_line (line_id),
  INDEX idx_machines_status (status),
  INDEX idx_machines_code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 3. ASSEMBLIES & PARTS (BOM)
-- ============================================

CREATE TABLE assemblies (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  machine_id BIGINT NOT NULL,
  parent_assembly_id BIGINT,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  position VARCHAR(100),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_machine_assembly (machine_id, code),
  FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  FOREIGN KEY (parent_assembly_id) REFERENCES assemblies(id) ON DELETE CASCADE,
  INDEX idx_assemblies_machine (machine_id),
  INDEX idx_assemblies_parent (parent_assembly_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE parts (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  part_no VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  spec TEXT,
  uom VARCHAR(20) NOT NULL DEFAULT 'ea',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_parts_no (part_no),
  INDEX idx_parts_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assembly_parts (
  assembly_id BIGINT NOT NULL,
  part_id BIGINT NOT NULL,
  qty_required DECIMAL(12,4) NOT NULL CHECK (qty_required > 0),
  PRIMARY KEY (assembly_id, part_id),
  FOREIGN KEY (assembly_id) REFERENCES assemblies(id) ON DELETE CASCADE,
  FOREIGN KEY (part_id) REFERENCES parts(id),
  INDEX idx_assembly_parts_part (part_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 4. INVENTORY & SUPPLIERS
-- ============================================

CREATE TABLE suppliers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  contact JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE stock_locations (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  site_id BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE SET NULL,
  INDEX idx_stock_locations_site (site_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE inventory_lots (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  part_id BIGINT NOT NULL,
  supplier_id BIGINT,
  stock_location_id BIGINT NOT NULL,
  lot_no VARCHAR(100),
  unit_cost DECIMAL(14,4),
  qty_on_hand DECIMAL(14,4) NOT NULL DEFAULT 0,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  warranty_expiry DATE,
  FOREIGN KEY (part_id) REFERENCES parts(id),
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
  FOREIGN KEY (stock_location_id) REFERENCES stock_locations(id),
  INDEX idx_inventory_lots_part (part_id),
  INDEX idx_inventory_lots_location (stock_location_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE inventory_txns (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  lot_id BIGINT NOT NULL,
  txn_type ENUM('receive','issue','return','adjust') NOT NULL,
  qty DECIMAL(14,4) NOT NULL,
  work_order_id BIGINT,
  note TEXT,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lot_id) REFERENCES inventory_lots(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id),
  INDEX idx_inventory_txns_lot (lot_id),
  INDEX idx_inventory_txns_wo (work_order_id),
  INDEX idx_inventory_txns_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE part_minmax (
  part_id BIGINT PRIMARY KEY,
  stock_location_id BIGINT NOT NULL,
  min_qty DECIMAL(14,4) NOT NULL DEFAULT 0,
  max_qty DECIMAL(14,4),
  FOREIGN KEY (part_id) REFERENCES parts(id) ON DELETE CASCADE,
  FOREIGN KEY (stock_location_id) REFERENCES stock_locations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 5. WORK ORDERS
-- ============================================

CREATE TABLE work_orders (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) UNIQUE,
  machine_id BIGINT NOT NULL,
  assembly_id BIGINT,
  requestor_id BIGINT,
  assignee_team_id BIGINT,
  status ENUM('draft','planned','in_progress','waiting_parts','completed','canceled') NOT NULL DEFAULT 'draft',
  priority ENUM('low','normal','high','urgent') NOT NULL DEFAULT 'normal',
  requested_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  FOREIGN KEY (assembly_id) REFERENCES assemblies(id) ON DELETE SET NULL,
  FOREIGN KEY (requestor_id) REFERENCES users(id),
  FOREIGN KEY (assignee_team_id) REFERENCES teams(id),
  INDEX idx_wo_machine (machine_id),
  INDEX idx_wo_status (status),
  INDEX idx_wo_priority (priority),
  INDEX idx_wo_machine_status (machine_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE wo_tasks (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  work_order_id BIGINT NOT NULL,
  seq INT NOT NULL,
  instruction TEXT NOT NULL,
  estimated_minutes INT,
  is_done BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE KEY unique_wo_task (work_order_id, seq),
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE,
  INDEX idx_wo_tasks_wo (work_order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE wo_labor (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  work_order_id BIGINT NOT NULL,
  user_id BIGINT,
  started_at TIMESTAMP NOT NULL,
  ended_at TIMESTAMP,
  minutes_worked INT AS (TIMESTAMPDIFF(MINUTE, started_at, COALESCE(ended_at, NOW()))) STORED,
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_wo_labor_wo (work_order_id),
  INDEX idx_wo_labor_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE wo_materials (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  work_order_id BIGINT NOT NULL,
  part_id BIGINT NOT NULL,
  qty_used DECIMAL(14,4) NOT NULL,
  lot_id BIGINT,
  issued_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (part_id) REFERENCES parts(id),
  FOREIGN KEY (lot_id) REFERENCES inventory_lots(id),
  INDEX idx_wo_materials_wo (work_order_id),
  INDEX idx_wo_materials_part (part_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 6. FAILURE CODES & DOWNTIME
-- ============================================

CREATE TABLE failure_codes (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  group_code VARCHAR(50) NOT NULL,
  code VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  UNIQUE KEY unique_failure_code (group_code, code),
  INDEX idx_failure_codes_group (group_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE downtime_events (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  machine_id BIGINT NOT NULL,
  started_at TIMESTAMP NOT NULL,
  ended_at TIMESTAMP,
  failure_code_id BIGINT,
  work_order_id BIGINT,
  note TEXT,
  FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  FOREIGN KEY (failure_code_id) REFERENCES failure_codes(id),
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id),
  INDEX idx_downtime_machine (machine_id),
  INDEX idx_downtime_machine_time (machine_id, started_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 7. METERS & PREVENTIVE MAINTENANCE
-- ============================================

CREATE TABLE meters (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  machine_id BIGINT NOT NULL,
  code VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  uom VARCHAR(20) NOT NULL,
  UNIQUE KEY unique_machine_meter (machine_id, code),
  FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  INDEX idx_meters_machine (machine_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE meter_readings (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  meter_id BIGINT NOT NULL,
  reading DECIMAL(16,4) NOT NULL,
  read_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_meter_reading (meter_id, read_at),
  FOREIGN KEY (meter_id) REFERENCES meters(id) ON DELETE CASCADE,
  INDEX idx_meter_readings_meter_time (meter_id, read_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE maintenance_plans (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  machine_id BIGINT NOT NULL,
  assembly_id BIGINT,
  title VARCHAR(500) NOT NULL,
  pm_instructions TEXT NOT NULL,
  plan_type ENUM('time','meter','condition') NOT NULL,
  frequency_days INT,
  meter_id BIGINT,
  meter_interval DECIMAL(16,4),
  condition_rule JSON,
  last_completed_at TIMESTAMP,
  next_due_at TIMESTAMP,
  FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE,
  FOREIGN KEY (assembly_id) REFERENCES assemblies(id) ON DELETE SET NULL,
  FOREIGN KEY (meter_id) REFERENCES meters(id),
  INDEX idx_pm_machine (machine_id),
  INDEX idx_pm_next_due (next_due_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 8. CHECKLISTS & ATTACHMENTS
-- ============================================

CREATE TABLE checklists (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  created_by BIGINT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE checklist_items (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  checklist_id BIGINT NOT NULL,
  seq INT NOT NULL,
  prompt TEXT NOT NULL,
  response_type ENUM('boolean','number','text','pass_fail') NOT NULL,
  min_val DECIMAL(16,4),
  max_val DECIMAL(16,4),
  UNIQUE KEY unique_checklist_item (checklist_id, seq),
  FOREIGN KEY (checklist_id) REFERENCES checklists(id) ON DELETE CASCADE,
  INDEX idx_checklist_items_checklist (checklist_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE wo_checklist_responses (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  work_order_id BIGINT NOT NULL,
  checklist_item_id BIGINT NOT NULL,
  bool_val BOOLEAN,
  num_val DECIMAL(16,4),
  text_val TEXT,
  recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_wo_checklist_response (work_order_id, checklist_item_id),
  FOREIGN KEY (work_order_id) REFERENCES work_orders(id) ON DELETE CASCADE,
  FOREIGN KEY (checklist_item_id) REFERENCES checklist_items(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE attachments (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  entity_type VARCHAR(50) NOT NULL,
  entity_id BIGINT NOT NULL,
  file_name VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100),
  storage_url TEXT NOT NULL,
  uploaded_by BIGINT,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id),
  INDEX idx_attachments_entity (entity_type, entity_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE activity_log (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  entity_type VARCHAR(50) NOT NULL,
  entity_id BIGINT NOT NULL,
  actor_id BIGINT,
  action VARCHAR(100) NOT NULL,
  detail JSON,
  at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (actor_id) REFERENCES users(id),
  INDEX idx_activity_log_entity (entity_type, entity_id),
  INDEX idx_activity_log_time (at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
