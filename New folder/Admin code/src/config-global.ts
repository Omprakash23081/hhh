import packageJson from '../package.json';

// ----------------------------------------------------------------------

export type ConfigValue = {
  appName: string;
  appVersion: string;
};

// ----------------------------------------------------------------------

export const CONFIG: ConfigValue = {
  // appName: 'Minimal UI',
  appName: 'Hariom Eng Admin',
  appVersion: packageJson.version,
};
