export function readToken() {
  try {
    return localStorage.getItem('accessToken');
  } catch (error) {
    // Add custom error handling later on
    console.error('Failed to read Token from localStorage: ' + error); // Console error to bypass linting for now
    throw error;
  }
}
