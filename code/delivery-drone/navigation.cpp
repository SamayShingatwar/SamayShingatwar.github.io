// excerpt

// IMU measures specific force: remove bias, rotate, then add gravity.
if (newIMU && validIMU)
{
    double specificForceB[3];
    for (int i = 0; i < 3; ++i)
        specificForceB[i] = imu->out->s_b_e_B[i] - biasSum[i] / biasCount;
    map_vector(xforms->dcm_bl, specificForceB, lastAccelL);
    lastAccelL[2] += nav->work->gravity;
    lastAccelTime = now;
    haveAccel = finiteVector(lastAccelL);

// ...

// Approximate alignment of delayed position to the current time
// using estimated velocity, never simulator truth velocity.
// This is not a full delayed-measurement replay filter.
for (int i = 0; i < 3; ++i)
{
    measuredPosition[i] += nav->s->v[i] * mocapAge
        - 0.5 * accelerationL[i] * mocapAge * mocapAge;
    positionVariance[i] += mocapAge * mocapAge * nav->mat->P[i + 3][i + 3];
}
if (!kalmanCorrectPosition(nav, measuredPosition, positionVariance))
