export const users = {
  standard: { username: 'bob@example.com', password: '10203040' },
  lockedOut: { username: 'alice@example.com', password: '10203040' },
  wrongPassword: { username: 'bob@example.com', password: 'wrong-password' },
};

export type InvalidLogin = {
  username: string;
  password: string;
  expectedError: string;
};

/** Each case becomes one test in login.spec.ts */
export const invalidLogins: InvalidLogin[] = [
  { ...users.lockedOut, expectedError: 'Sorry, this user has been locked out.' },
  { ...users.standard, username: '', expectedError: 'Username is required' },
  { ...users.standard, password: '', expectedError: 'Password is required' },
  {
    ...users.wrongPassword,
    expectedError: 'Provided credentials do not match any user in this service.',
  },
];
