import * as fs from 'node:fs';
import * as path from 'node:path';

interface QaCredentials {
  username: string;
  password: string;
}

export function getQaCredentials(): QaCredentials {
  if (process.env.BASE_USER && process.env.BASE_PASS) {
    return { username: process.env.BASE_USER, password: process.env.BASE_PASS };
  }

  const envPath = path.resolve(process.cwd(), 'Environmental', 'EV.env');
  if (!fs.existsSync(envPath)) {
    throw new Error('Approved QA credential environment file is not configured.');
  }

  const values: Record<string, string> = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith('#')) continue;

    const separator = trimmedLine.indexOf('=');
    if (separator < 1) continue;

    const key = trimmedLine.slice(0, separator).trim();
    const value = trimmedLine.slice(separator + 1).trim().replace(/^"|"$/g, '');
    values[key] = value;
  }

  if (!values.BASE_USER || !values.BASE_PASS) {
    throw new Error('Approved QA credentials are incomplete.');
  }

  return { username: values.BASE_USER, password: values.BASE_PASS };
}

export const baseUrl = (process.env.BASE_URL ?? 'http://orangehrm.qedgetech.com').replace(/\/+$/, '');
export const loginUrl = `${baseUrl}/symfony/web/index.php/auth/login`;
export const dashboardUrl = `${baseUrl}/symfony/web/index.php/dashboard`;
