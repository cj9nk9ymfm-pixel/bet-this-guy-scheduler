-- Novig auto-bet (Dec 1, Tim): one row per pick per mode (paper or live).
-- The row is claimed (status 'placing') before any order is sent, so a pick
-- is never bought twice. See worker/novig.js.
CREATE TABLE IF NOT EXISTS `novig_bets` (
	`id` text NOT NULL,
	`mode` text NOT NULL,
	`day` text NOT NULL,
	`player` text,
	`market` text,
	`side` text,
	`line` real,
	`posted_odds` integer,
	`stake` real NOT NULL,
	`status` text NOT NULL,
	`reason` text,
	`market_id` text,
	`outcome_id` text,
	`ask` real,
	`limit_price` real,
	`qty` integer,
	`client_id` text,
	`order_id` text,
	`filled_qty` integer,
	`cost` real,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	PRIMARY KEY (`id`, `mode`)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `novig_bets_day` ON `novig_bets` (`mode`, `day`);
