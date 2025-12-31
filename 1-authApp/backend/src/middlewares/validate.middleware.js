// Validate request body using Joi/Zod schema
export const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.message });
  }
  next();
};
//👉 Joi / Zod validate incoming request data and stop wrong or invalid data before it reaches the controller.
