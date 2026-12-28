// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';
import { trace } from 'node:console';
import { Dir } from 'node:fs';

const config = ({
  testDir: './tests',
  workers: 5,
  timeout: 50 * 1000,                //timeout for overall test case
  expect :{ timeout: 50 * 1000},   //timeout for all the assertions
  reporter : 'html',
  use:{ 
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName: 'chromium',
    headless : true,
    screenshot : 'on',
    trace : 'on'
  },
    
});
module.exports = config

