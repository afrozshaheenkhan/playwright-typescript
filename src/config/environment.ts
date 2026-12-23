import dotenv from 'dotenv';

dotenv.config();

function required(name: string, value: string | undefined): string {
  if (!value?.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const baseUrl = process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com';

export const environment = {
  name: process.env.ENV || 'demo',
  baseUrl: baseUrl.replace(/\/$/, ''),
  loginPath: process.env.LOGIN_PATH || '/web/index.php/auth/login',
  username: process.env.TEST_USERNAME,
  password: process.env.TEST_PASSWORD,
  headless: process.env.HEADLESS !== 'false',
  apiBaseUrl: process.env.API_BASE_URL || '',
  apiSmokePath: process.env.API_SMOKE_PATH || ''
} as const;

export function getRequiredCredentials(): { username: string; password: string } {
  return {
    username: required('TEST_USERNAME', environment.username),
    password: required('TEST_PASSWORD', environment.password)
  };
}

export function hasTestCredentials(): boolean {
  return Boolean(environment.username?.trim() && environment.password?.trim());
}
