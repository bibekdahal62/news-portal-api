import z, { ZodError } from "zod";

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);

    return next();
  } catch (error) {
    if (error instanceof ZodError) {
      const formattedError = z.flattenError(error);

      return res.status(400).json(formattedError);
    }

    res.status(400).json({
      message: error.message,
    });
  }
};

export default validate;
