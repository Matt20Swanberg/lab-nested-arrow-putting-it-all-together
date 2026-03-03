// Function to create a Login tracker
function createLoginTracker(userInfo) {

  // This variable keeps track of the number of login attempts
  let attemptCount = 0;

  // This function handles each login attempt
  return (passwordAttempt) => {
    // Increase login attempt by 1 each time  function is called
    attemptCount += 1;

    // If the password matches AND the attempt is less than 3,
    // login is successful
    if (passwordAttempt === userInfo.password && attemptCount <= 3) {
      return `Login successful`
    }

    // If the password does NOT match AND the attempt is less than 3,
    // login failed
    // Display which numbered attempt failed (expected 1, 2, or 3)
    else if (passwordAttempt !== userInfo.password && attemptCount <= 3) {
      return `Attempt ${attemptCount}: Login failed`
    }

    // If the user has attempted to login more than 3 times,
    // the account becomes locked
    else if (attemptCount > 3) {
      return `Account locked due to too many failed login attempts`
    }
    // **If somehow the above statements fail,
    // throw an error
    else return `An error occurred`
  }
}

module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};