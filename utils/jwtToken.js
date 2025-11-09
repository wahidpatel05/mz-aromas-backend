// backend/utils/jwtToken.js

// Create Token and save in cookie
const sendToken = (user, statusCode, res) => {
  const token = user.getJWTToken();

  // Calculate cookie expiry
  const cookieExpire = parseInt(process.env.COOKIE_EXPIRE) || 7;

  // Cookie options
  const options = {
    expires: new Date(Date.now() + cookieExpire * 24 * 60 * 60 * 1000),
    httpOnly: true,
    // Development vs Production cookie policy:
    // - In production we use SameSite=None and secure so cookies work across origins (https)
    // - In development (http + different ports) use SameSite=lax to improve compatibility
    sameSite: process.env.NODE_ENV === "PRODUCTION" ? "None" : "lax",
    secure: process.env.NODE_ENV === "PRODUCTION",
    path: "/",
  };

  // Log for debugging
  console.log("🍪 Setting cookie with options:", {
    ...options,
    expires: options.expires.toISOString(),
    nodeEnv: process.env.NODE_ENV,
  });

  // Remove password from user object before sending
  const userResponse = { ...user._doc };
  delete userResponse.password;

  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    user: userResponse,
    token, // Also send token in response body as backup
  });
};

module.exports = sendToken;
