CREATE TABLE ticket_status_history (
  id SERIAL PRIMARY KEY,
  ticket_id INT REFERENCES tickets(id),
  old_status VARCHAR(50),
  new_status VARCHAR(50),
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
