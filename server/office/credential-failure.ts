/** A positive GitHub credential refusal. A provider timeout or bare 403 does not give this evidence. */
export const credentialFailure = /\bHTTP 401\b|bad credentials|invalid.*token|expired.*token|not logged in/i;
