export const validateTask = (req, res, next) => {
  const { title, status } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      uccess: false,
      message: "Title is required",
    });
  }

  if (status && !["Pending", "In Progress", "Completed"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid status",
    });
  }

  next();
};
