export const createUser = (req, res) => {
  const { name, email } = req.body;

  const user = {
    id: Date.now(),
    name,
    email
  };

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: user
  });
};