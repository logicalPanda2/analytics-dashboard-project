START TRANSACTION;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    membership_type ENUM('FREE', 'PAID', 'PREMIUM') NOT NULL DEFAULT 'FREE',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    published_sites INT NOT NULL DEFAULT 0,
    paid_membership_start_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE websites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_websites (
    user_id INT NOT NULL,
    website_id INT NOT NULL,
    user_role ENUM('PUBLISHER', 'CONTRIBUTOR') NOT NULL,

    PRIMARY KEY (user_id, website_id),

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (website_id)
        REFERENCES websites(id)
        ON DELETE CASCADE
);

COMMIT;
