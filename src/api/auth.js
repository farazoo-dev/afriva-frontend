// src/api/auth.js

/**
 * Mock Login Request
 * ------------------
 * This is a temporary function so your frontend works without the backend.
 * When your backend colleague gives you the real API endpoint, you will replace
 * the inside of this function with a real `fetch()` or `axios` call.
 */
 export async function loginRequest(email, password) {
  console.log("Mock API: Attempting to login with", email, password);

  // Simulate a 1-second network delay (like a real server)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate a basic validation error (Optional: remove this if you don't want it)
  if (!email.includes('@')) {
    throw new Error("Invalid email format");
  }

  // Simulate a successful response from the backend
  return {
    token: "fake-jwt-token-12345",
    message: "Login successful",
    data: {
      user: {
        name: "Test User",
        email: email
      }
    }
  };
}

/**
 * Mock Signup Request
 * -------------------
 * If your Signup page also needs a mock API, you can add it here later.
 */
export async function signupRequest(name, email, password) {
  console.log("Mock API: Attempting to signup", name, email);
  
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    token: "fake-jwt-token-signup",
    message: "Signup successful"
  };
}