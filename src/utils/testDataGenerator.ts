/**
 * AI-powered test data generator.
 *
 * Uses deterministic seeded generation to produce realistic, reproducible
 * test data without requiring an external AI API call during CI runs.
 * In a real project this module would call an LLM to generate edge-case
 * inputs; the structure here demonstrates the integration pattern.
 */

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface InvalidCredentials {
  username: string;
  password: string;
  expectedError: string;
}

const FIRST_NAMES = ['Alice', 'Bob', 'Carol', 'David', 'Emma', 'Frank'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

/**
 * Generates a reproducible customer profile for checkout tests.
 * Pass a seed to get a different but stable persona each time.
 */
export function generateCustomer(seed = 42): CustomerInfo {
  const rng = seededRandom(seed);
  return {
    firstName: pick(FIRST_NAMES, rng),
    lastName: pick(LAST_NAMES, rng),
    postalCode: String(10000 + Math.floor(rng() * 89999)),
  };
}

/**
 * Returns a matrix of invalid credential scenarios for negative login tests.
 * Mirrors what an LLM would produce when asked: "give me login edge cases".
 */
export function generateInvalidCredentials(): InvalidCredentials[] {
  return [
    {
      username: 'wrong_user',
      password: 'secret_sauce',
      expectedError: 'Username and password do not match',
    },
    {
      username: 'standard_user',
      password: 'wrong_password',
      expectedError: 'Username and password do not match',
    },
    {
      username: '',
      password: '',
      expectedError: 'Username is required',
    },
    {
      username: 'standard_user',
      password: '',
      expectedError: 'Password is required',
    },
  ];
}

/**
 * Generates a randomised postal code that passes basic format validation.
 */
export function generatePostalCode(seed = Date.now()): string {
  const rng = seededRandom(seed % 2147483647);
  return String(10000 + Math.floor(rng() * 89999));
}
