export type Address = {
  fullName: string;
  addressLine1: string;
  city: string;
  zipCode: string;
  country: string;
};

export type Card = {
  fullName: string;
  number: string;
  expiration: string;
  securityCode: string;
};

export const address: Address = {
  fullName: 'Fabricio Sanjines',
  addressLine1: 'Av. Arce 2000',
  city: 'La Paz',
  zipCode: '0000',
  country: 'Bolivia',
};

export type MissingAddressField = {
  missingField: keyof Address;
  expectedError: string;
};

/** Each case becomes one test in checkout.spec.ts */
export const missingAddressFields: MissingAddressField[] = [
  { missingField: 'fullName', expectedError: 'Please provide your full name.' },
  { missingField: 'addressLine1', expectedError: 'Please provide your address.' },
  { missingField: 'city', expectedError: 'Please provide your city.' },
  { missingField: 'zipCode', expectedError: 'Please provide your zip code.' },
  { missingField: 'country', expectedError: 'Please provide your country.' },
];

// Expiration three years ahead, so the test never expires.
// Digits only: the app adds the "/" itself.
const year = String((new Date().getFullYear() + 3) % 100).padStart(2, '0');

export const card: Card = {
  fullName: 'Fabricio Sanjines',
  number: '4111111111111111', // standard Visa test number, passes the app's Luhn check
  expiration: `12${year}`,
  securityCode: '123',
};
