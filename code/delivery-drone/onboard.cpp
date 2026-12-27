// excerpt

// dont let it arm until the kalman filter is ready (navStatus = 1)
// if it takes off before that the filter sees it moving and never starts
// once its already flying leave it alone
char armCmd = ob->datalink->up0->button[0];
if ( ob->datalink->m0->LaunchState == 0 && ob->navigation->work->navStatus == 0 )
    armCmd = 0;
