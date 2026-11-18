const roleBasedAuth = (role) => (req, res, next) => {
  if (req.user.roles.includes(role)) {
    return next();
  }

  return res.status(403).json({
    message: "Access Denied.",
  });
};

export default roleBasedAuth;
