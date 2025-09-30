-- Create the missing BiddingSession table to fix delete error
CREATE TABLE IF NOT EXISTS `realestate_backend_biddingsession` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `start_time` datetime(6) NOT NULL,
  `end_time` datetime(6) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'scheduled',
  `created_at` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  `listing_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `realestate_backend_biddingsession_listing_id` (`listing_id`),
  CONSTRAINT `realestate_backend_biddingsession_listing_id_fk` 
    FOREIGN KEY (`listing_id`) REFERENCES `realestate_backend_listing` (`id`) 
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;