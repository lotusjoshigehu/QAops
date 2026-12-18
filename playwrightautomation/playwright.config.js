// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { channel } from 'node:diagnostics_channel';


/**
 * @see https://playwright.dev/docs/test-configuration
 */

//configuration about test such as testdirectory,timeout,browsername 
// maximum time A test case waits for any action to happened ,by default it is 30sec

const config=({
  testDir: './tests',
  testMatch:"**/*.spec.js",
  retries:1,
  timeout: 100 *1000,// maximum time A test will runs
  expect:
  {
    timeout: 5000//assertion level timeout(condtions inside testcase)
  },
  reporter:'html',
  use :
  {
    browserName:'chromium',
    headless:false,// now the test is on in headmode so no use of writting  npx playwright test --headed
    actionTimeout:10*1000,// timeout for an particular action
    navigationTimeout:20*1000,
    screenShot :'on',// screenshot of every automation tool
    trace:'on'//getting logs for each automation steps
  },

  
});

module.exports=config

