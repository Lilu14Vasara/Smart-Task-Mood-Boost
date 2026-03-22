const db = require("../config/db");

// Create Task
exports.createTask = (req, res) => {
  const { title, description, priority, status, due_date } = req.body;

  const sql =
    "INSERT INTO tasks (user_id, title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(
    sql,
    [req.userId, title, description, priority, status, due_date],
    (err) => {
      if (err) return res.status(500).json({ error: "Error creating task" });

      res.json({ message: "Task created" });
    }
  );
};

// Get User Tasks
exports.getTasks = (req, res) => {
  const sql = "SELECT * FROM tasks WHERE user_id = ?";

  db.query(sql, [req.userId], (err, results) => {
    if (err) return res.status(500).json({ error: "Error fetching tasks" });

    res.json(results);
  });
};

exports.updateTaskStatus = (req, res) => {
  const { status } = req.body;

  const sql =
    "UPDATE tasks SET status = ? WHERE id = ? AND user_id = ?";

  db.query(
    sql,
    [status, req.params.id, req.userId],
    (err, result) => {
      if (err)
        return res.status(500).json({ error: "Update failed" });

      res.json({ message: "Task updated successfully" });
    }
  );
};



exports.deleteTask = (req, res) => {
  const sql = "DELETE FROM tasks WHERE id = ? AND user_id = ?";

  db.query(sql, [req.params.id, req.userId], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });

    res.json({ message: "Task deleted" });
  });
};
