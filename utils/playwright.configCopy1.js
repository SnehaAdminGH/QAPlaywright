// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { Dir } from 'node:fs';
import { permission } from 'node:process';

const config = ({
  testDir: '../tests',
  retries: 1,

  reporter : 'html',
  projects: [

        // Google Chrome
        {
            name: 'chrome',
            use: {
                browserName: 'chromium',
                                          
                    actionTimeout: 10 * 1000,
                    navigationTimeout: 30 * 1000,
                    headless : false,
                    screenshot : 'on',
                    trace : 'on',
                    video:'retain-on-failure',  //on,of,on-first-retry
                   // viewport: {width:720, height:720} ,
                   // ...devices['Galaxy A55']
                   
                   ignoreHttpsErrors: true , //SSl error--
                   permission: ['getlocation']   //we can specify which permisson we can provide
                  
    
                  }
        },

        // Microsoft Edge
        {
            name: 'firefox',
    use: {
        browserName: 'firefox',
    
        headless: true,
        actionTimeout: 10000,
        navigationTimeout: 30000
    }
        }
  ]
  
});
module.exports = config

