// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';
import { trace } from 'node:console';
import { channel } from 'node:diagnostics_channel';
import { permission } from 'node:process';


/**
 * @see https://playwright.dev/docs/test-configuration
 */

//configuration about test such as testdirectory,timeout,browsername 
// maximum time A test case waits for any action to happened ,by default it is 30sec

const config = ({
    testDir: './tests',
    //retries:1,// failed test cases should run again
    workers:3,// no of worksers for run all test file
    timeout: 100 * 1000,// maximum time A test will runs
    expect:
    {
        timeout: 5000//assertion level timeout(condtions inside testcase)
    },
    reporter: 'html',
    projects: [
        {
            name: "edge",
            use:
            {
                browserName: 'chromium',
                channel: 'msedge',
                headless: false,// now the test is on in headmode so no use of writting  npx playwright test --headed
                actionTimeout: 10 * 1000,// timeout for an particular action
                navigationTimeout: 20 * 1000,
                screenShot: 'on',// screenshot of every automation tool
                trace: 'on'//getting logs for each automation steps,only-on-failure
            },

        },
        {
            name: "chrome",
            use:
            {
                browserName: 'chromium',
                headless: false,// now the test is on in headmode so no use of writting  npx playwright test --headed
                video:'retain-on-failure',//('off','on','on-first-retry')
                actionTimeout: 10 * 1000,// timeout for an particular action
                navigationTimeout: 20 * 1000,
                screenShot: 'on',// screenshot of every automation tool("off",'only-on-failure')
                trace: 'on',//getting logs for each automation steps,only-on-failure,('off','retain-on-failure','on-first-retry')
                ignoreHttpsError:true,//accept the ssl certificate if the website is not ssl certified(if the website is not http)
                permissions:['geolocation'],//we goofle want to know our loaction then we aloow it to give
                //viewport:{width:720,height:720},//this decides the size of browser
                //...devices['iPhone 17 Pro Max']// testing for website for the screen of phone
            },

        }

    ],



});

module.exports = config

