If you wish to contribute then make sure to follow these steps from the root of the [Slickgrid-Universal](https://github.com/ghiscoding/slickgrid-universal) monorepo (note that we use [pnpm](https://pnpm.io/) in this project):
```sh
# step 1, install with pnpm
pnpm install

# step 2, run in dev (watches the Angular-Slickgrid lib and serves the demo from `demos/angular`) and test your code change
pnpm dev:angular

# step 3.a, build the Angular-Slickgrid lib
pnpm angular:build:framework

# step 3.b, optional website (demo) build as well
pnpm angular:build:demo

# step 4, to test the E2E tests with Cypress
pnpm angular:cypress # open Cypress UI then click on "Run All Specs" or choose dedicated Example to test
```
