const validateQuery = (schema) => (req, res, next) => {
  try {
    req.validatedQuery = schema.parse(req.query);

    return next();
  } catch (error) {
    return next(error);
  }
};

export default validateQuery;
