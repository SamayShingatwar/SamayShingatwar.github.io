const CODE={
 "nav": {
  "f": "navigation.cpp",
  "l": "C++",
  "c": "// IMU measures specific force: remove bias, rotate, then add gravity.\nif (newIMU && validIMU)\n{\n    double specificForceB[3];\n    for (int i = 0; i < 3; ++i)\n        specificForceB[i] = imu->out->s_b_e_B[i] - biasSum[i] / biasCount;\n    map_vector(xforms->dcm_bl, specificForceB, lastAccelL);\n    lastAccelL[2] += nav->work->gravity;\n    lastAccelTime = now;\n    haveAccel = finiteVector(lastAccelL);\n\n// ...\n\n// Approximate alignment of delayed position to the current time\n// using estimated velocity, never simulator truth velocity.\n// This is not a full delayed-measurement replay filter.\nfor (int i = 0; i < 3; ++i)\n{\n    measuredPosition[i] += nav->s->v[i] * mocapAge\n        - 0.5 * accelerationL[i] * mocapAge * mocapAge;\n    positionVariance[i] += mocapAge * mocapAge * nav->mat->P[i + 3][i + 3];\n}\nif (!kalmanCorrectPosition(nav, measuredPosition, positionVariance))"
 },
 "arm": {
  "f": "onboard.cpp",
  "l": "C++",
  "c": "// dont let it arm until the kalman filter is ready (navStatus = 1)\n// if it takes off before that the filter sees it moving and never starts\n// once its already flying leave it alone\nchar armCmd = ob->datalink->up0->button[0];\nif ( ob->datalink->m0->LaunchState == 0 && ob->navigation->work->navStatus == 0 )\n    armCmd = 0;"
 },
 "casc": {
  "f": "controller.cpp",
  "l": "C++",
  "c": "// Velocity PID\nvcxB  = dxB * cntrl->KP_pos[0] -     vxB * cntrl->KD_pos[0] + dt * cntrl->accumposE[0] * cntrl->KI_pos[0];\nvcyB  = dyB * cntrl->KP_pos[1] -     vyB * cntrl->KD_pos[1] + dt * cntrl->accumposE[1] * cntrl->KI_pos[1];\nvzcmd =  dz * cntrl->KP_pos[2] - nav_v_z * cntrl->KD_pos[2] + dt * cntrl->accumposE[2] * cntrl->KI_pos[2];\n// Velocity Clamp\nvzcmd = LIMIT(vzcmd, -cntrl->vzmax, cntrl->vzmax);\n// Horizontal Speed Clamp\nif (vcxB * vcxB + vcyB * vcyB > cntrl->vhmax * cntrl->vhmax) {\n    double exceed, vcxB_new, vcyB_new;\n    vcxB_new = vcxB / sqrt(vcxB * vcxB + vcyB * vcyB) * cntrl -> vhmax;\n    vcyB_new = vcyB / sqrt(vcxB * vcxB + vcyB * vcyB) * cntrl -> vhmax;\n    vcxB = vcxB_new;\n    vcyB = vcyB_new;\n}\n\n// ...\n\n// Rate PID \np =   dphi * cntrl->KP_ang[0] - nav_w_x * cntrl->KD_ang[0] + dt * cntrl->accumangE[0] * cntrl->KI_ang[0];\nq = dtheta * cntrl->KP_ang[1] - nav_w_y * cntrl->KD_ang[1] + dt * cntrl->accumangE[1] * cntrl->KI_ang[1];\nr =   dpsi * cntrl->KP_ang[2] - nav_w_z * cntrl->KD_ang[2] + dt * cntrl->accumangE[2] * cntrl->KI_ang[2];\n\ndp = (p - nav_w_x);\ndq = (q - nav_w_y);\ndr = (r - nav_w_z);"
 },
 "jac": {
  "f": "linearize_pose_pose_constraint.m",
  "l": "MATLAB",
  "c": "% compute the error\ne = t2v(invt(zt_ij) * (invt(vt_i) * vt_j));\n\n% compute the Jacobians of the error\nA = [-R_ij' * R_i', R_ij' * dRdT_i * (x2(1:2) - x1(1:2)); 0 0 -1];\nB = [R_ij' * R_i', [0; 0]; 0 0 1];"
 },
 "solve": {
  "f": "linearize_and_solve.m",
  "l": "MATLAB",
  "c": "% b has the minus sign so dx = H\\b is the step\nb_i  = -A' * edge.information * e;\nb_j  = -B' * edge.information * e;\nH_ii = A' * edge.information * A;\nH_ij = A' * edge.information * B;\nH_jj = B' * edge.information * B;\n\n% adding them to the matrix and b\n\nH(edge.fromIdx:edge.fromIdx+2, edge.fromIdx:edge.fromIdx+2) = H(edge.fromIdx:edge.fromIdx+2, edge.fromIdx:edge.fromIdx+2) +  H_ii;\nH(edge.fromIdx:edge.fromIdx+2, edge.toIdx:edge.toIdx+2) = H(edge.fromIdx:edge.fromIdx+2, edge.toIdx:edge.toIdx+2) + H_ij;\nH(edge.toIdx:edge.toIdx+2, edge.fromIdx:edge.fromIdx+2) = H(edge.toIdx:edge.toIdx+2, edge.fromIdx:edge.fromIdx+2) + H_ij';\nH(edge.toIdx:edge.toIdx+2, edge.toIdx:edge.toIdx+2) = H(edge.toIdx:edge.toIdx+2, edge.toIdx:edge.toIdx+2) + H_jj;\n\nb(edge.fromIdx:edge.fromIdx+2) = b(edge.fromIdx:edge.fromIdx+2) + b_i;\nb(edge.toIdx:edge.toIdx+2) = b(edge.toIdx:edge.toIdx+2) + b_j;"
 },
 "motor": {
  "f": "motor_model.m",
  "l": "MATLAB",
  "c": "% Use control allocation matrix to calculate rpm_des\n% plus layout: 1 front, 2 left, 3 back, 4 right\nallocationMatrix = [ct ct ct ct;\n    0 d*ct 0 -d*ct;\n    -d*ct 0 d*ct 0;\n    -cq cq -cq cq];\n\nrpmSquared = allocationMatrix \\ [F; M];\n\n% Watch out for rpms limit (params.rpm_min, params.rpm_max)!\nrpmSquared = max(rpmSquared, params.rpm_min^2);\nrpmSquared = min(rpmSquared, params.rpm_max^2);\nrpm_des = sqrt(rpmSquared);\n\n\n% Calculate actual F and M\n% put the clipped rpms back, so if it got clipped this is not the F and M we asked for\nforceMoment = allocationMatrix * rpm_des.^2;\n\nF_motor = forceMoment(1);\nM_motor = forceMoment(2:4);"
 },
 "att": {
  "f": "attitude_controller.m",
  "l": "MATLAB",
  "c": "roterr = state.rot - desired_state.rot;\nrotdoterr = state.omega - desired_state.omega;\n\nM = J * (-[Kpphi; Kptheta; Kppsi].*roterr - [Kdphi; Kdtheta; Kdpsi].*rotdoterr);"
 },
 "astar": {
  "f": "part1.m",
  "l": "MATLAB",
  "c": "for k = 1:size(moves,1)\n    nextX = x + moves(k,1);\n    nextY = y + moves(k,2);\n\n    if nextX >= 1 && nextX <= gridSize && nextY >= 1 && nextY <= gridSize && blocked(nextX,nextY) == 0 && done(nextX,nextY) == 0\n        newCost = g(x,y) + norm(moves(k,:));\n        if newCost < g(nextX,nextY)\n            g(nextX,nextY) = newCost;\n            parent(nextX,nextY,:) = [x y];\n            open(nextX,nextY) = 1;\n        end\n    end\nend"
 },
 "hybrid": {
  "f": "astar_chomp_config.m",
  "l": "MATLAB",
  "c": "chompPath = covariant_gradient_descent(xi, cFinal, gradFinal, chompOptions);\n\n% checking if the new path has any collisions\nif ~cost_fn_map_coll_dense(chompPath, map)\n    path = chompPath;\nend"
 },
 "ik": {
  "f": "part-2.py",
  "l": "Python",
  "c": "def ik(x, y, z, phi, params, enforce_limits=True):\n    l1 = params[\"l1\"]\n    l2 = params[\"l2\"]\n    c2 = (x**2 + y**2 - l1**2 - l2**2) / (2 * l1 * l2)\n    if abs(c2) > 1 + 1e-9:\n        return []\n\n    c2 = np.clip(c2, -1, 1)\n    q3 = params[\"h\"] - z\n    sols = []\n    for q2 in [np.arccos(c2), -np.arccos(c2)]:\n\n        q1 = np.arctan2(x, y) - np.arctan2(l2 * np.sin(q2), l1 + l2 * np.cos(q2))\n        q4 = np.pi / 2 - phi - q1 - q2\n        sols.append((wrap(q1), wrap(q2), q3, wrap(q4)))\n    if enforce_limits:\n        good = []\n        for s in sols:\n            if (params[\"q1_min\"] <= s[0] <= params[\"q1_max\"]\n                    and params[\"q2_min\"] <= s[1] <= params[\"q2_max\"]\n                    and params[\"q3_min\"] - 1e-12 <= s[2] <= params[\"q3_max\"] + 1e-12\n                    and params[\"q4_min\"] <= s[3] <= params[\"q4_max\"]):\n                good.append(s)\n        sols = good\n    return sols"
 },
 "sim": {
  "f": "part-2.py",
  "l": "Python",
  "c": "def sim(j, qref, qdref, wn, zeta=1, f=0, q0=None):\n    kp = J[j] * wn**2\n    kd = 2*zeta*wn*J[j] - bf[j]\n    n = len(qref)\n    q = np.zeros(n)\n    qd = np.zeros(n)\n    tau = np.zeros(n)\n    q[0] = qref[0] if q0 is None else q0\n    for i in range(n - 1):\n        tau[i] = kp*(qref[i] - q[i]) + kd*(qdref[i] - qd[i])\n        tau[i] = max(-tmax[j], min(tmax[j], tau[i]))\n        qdd = (tau[i] - bf[j]*qd[i] + f) / J[j]\n        qd[i+1] = qd[i] + qdd*dt\n        q[i+1] = q[i] + qd[i+1]*dt\n    tau[-1] = tau[-2]\n    return q, qd, tau"
 },
 "odo": {
  "f": "robot.py",
  "l": "MicroPython",
  "c": "# position: encoder distance + imu heading\nstep = (encL - lastL + encR - lastR) / 2\nlastL = encL\nlastR = encR\ndist += step\nx += step * math.cos(math.radians(yaw))\ny += step * math.sin(math.radians(yaw))"
 },
 "turn": {
  "f": "robot.py",
  "l": "MicroPython",
  "c": "# p pushes toward the angle, i adds up if it keeps stopping short, d brakes when coming in fast\ntotal = max(-cfg.turnIMax, min(cfg.turnIMax, total + error * dt))\npower = cfg.kTurn * error + cfg.kTurnI * total - cfg.kTurnD * speed\npower = max(-cfg.turnEffort, min(cfg.turnEffort, power))\nif abs(error) < cfg.turnTol:\n    power = 0\nelif power * error > 0 and abs(power) < cfg.minEffort and abs(speed) < cfg.turnStuckSpeed:\n    # only kick it with the min effort when it is stuck, once it is\n    # spinning let the pid slow it down below that so it doesnt coast past\n    power = cfg.minEffort if power > 0 else -cfg.minEffort\n# in a perfect spin the wheels roll the same amount opposite ways, so their sum stays 0,\n# if the sum grows one wheel is rolling more and the robot is drifting, so take\n# effort off both wheels in that direction to pull the two back to the same rate\ndrift = ((lastL - startL) + (lastR - startR)) / 2  # cm the middle of the axle has moved\nbalance = 0\nif power != 0:\n    balance = max(-cfg.maxBalance, min(cfg.maxBalance, cfg.kBalance * drift))\nsetEffort(-power - balance, power - balance)  # left back, right forward turns left"
 },
 "avoid": {
  "f": "robot.py",
  "l": "MicroPython",
  "c": "def avoid():\n    # look left, then right, go around on the side with more room\n    heading = yaw\n    turnTo(heading + 90)\n    wait(0.3)\n    leftSpace = sonar\n    turnTo(heading - 90)\n    wait(0.3)\n    rightSpace = sonar\n    if leftSpace >= rightSpace:\n        side = 90\n        turnTo(heading + 90)\n        log.event(\"avoid left\")\n    else:\n        side = -90\n        log.event(\"avoid right\")\n    drive(cfg.avoidSide)\n    mark()\n    turnTo(heading)\n    drive(cfg.avoidForward)"
 },
 "logger": {
  "f": "blackbox.py",
  "l": "MicroPython",
  "c": "def sample(self, *values):\n    self.f.write(\"%d,%s,\\n\" % (self.now(), \",\".join([\"%.3f\" % v for v in values])))\n    self.samples += 1\n    if self.samples % 20 == 0:\n        self.f.flush()  # save to flash once a second"
 },
 "follow": {
  "f": "main.py",
  "l": "MicroPython",
  "c": "def follow_step():\n    global last_e, last_t, last_side\n    now = time.ticks_ms()\n    dt = time.ticks_diff(now, last_t) / 1000\n    last_t = now\n\n    left = norm(reflectance.get_left())\n    right = norm(reflectance.get_right())\n\n    # both sensors on white means we lost the line\n    # turn back toward the side we last saw it on instead of driving off straight\n    if left < SEEN and right < SEEN:\n        last_e = 0\n        drive(LOST_SPEED, DIRECTION * last_side * MAX_STEER)\n        return\n\n    e = left - right\n\n    # remember which side the line is on in case we lose it\n    if e > 0.1:\n        last_side = 1\n    elif e < -0.1:\n        last_side = -1\n\n    d = 0\n    if dt > 0:\n        d = (e - last_e) / dt\n    last_e = e\n\n    u = DIRECTION * (KP * e + KD * d)\n    u = clamp(u, -MAX_STEER, MAX_STEER)\n    base = BASE_MAX - SLOW * abs(e)\n    drive(base, u)"
 },
 "euler": {
  "f": "problem6.py",
  "l": "Python",
  "c": "# airspeed, alpha, qhat\nV = np.sqrt(u[k]**2 + w[k]**2)\nalpha = np.arctan(w[k]/u[k])\nqhat = q[k]*c/(2*V)\n# aerodynamic coefficients\nCL = CL0 + CLa*alpha + CLde*de\nCD = CD0 + KD*CL**2\nCm = Cm0 + Cma*alpha + Cmde*de + Cmq*qhat\n# forces and moment\nqbar = 0.5*rho*V**2\nX = T - qbar*S*(CD*np.cos(alpha) - CL*np.sin(alpha))\nZ = -qbar*S*(CL*np.cos(alpha) + CD*np.sin(alpha))\nM = qbar*S*c*Cm\n# euler integration\nu[k+1] = u[k] + dt*(X/m - g*np.sin(th[k]) - q[k]*w[k])\nw[k+1] = w[k] + dt*(Z/m + g*np.cos(th[k]) + q[k]*u[k])\nq[k+1] = q[k] + dt*(M/Iy)\nth[k+1] = th[k] + dt*q[k]\nz[k+1] = z[k] + dt*(-u[k]*np.sin(th[k]) + w[k]*np.cos(th[k]))"
 },
 "burst": {
  "f": "mpu6500.ino",
  "l": "Arduino C++",
  "c": "Wire.beginTransmission(ICM_ADDR);\nWire.write(0x3B); // ACCEL_XOUT_H {starting register}\nWire.endTransmission(false); //restart condition so that the connection is alive\nWire.requestFrom(ICM_ADDR, 7*2, true); //requesting 7*2 = 14 registers\n\n//\"Wire.read()<<8 | Wire.read;\" left bitwise operation, two registers are stored in the same variable\naccl_x = Wire.read()<<8 | Wire.read();   // reading registers: 0x3B (ACCEL_XOUT_H) and 0x3C (ACCEL_XOUT_L)\naccl_y = Wire.read()<<8 | Wire.read();   // reading registers: 0x3D (ACCEL_YOUT_H) and 0x3E (ACCEL_YOUT_L)\naccl_z = Wire.read()<<8 | Wire.read();   // reading registers: 0x3F (ACCEL_ZOUT_H) and 0x40 (ACCEL_ZOUT_L)"
 },
 "mahony": {
  "f": "mpu6500.ino",
  "l": "Arduino C++",
  "c": "//Estimated gravity from quaternion\nfloat vx = 2.0f * (q1*q3 - q0*q2); \nfloat vy = 2.0f * (q0*q1 + q2*q3);\nfloat vz = q0*q0 - q1*q1 - q2*q2 + q3*q3;\n\n//Error between measured & estimated gravity (* = cross product)\nfloat ex = (accl_y_g * vz - accl_z_g * vy);\nfloat ey = (accl_z_g * vx - accl_x_g * vz);\nfloat ez = (accl_x_g * vy - accl_y_g * vx);\n\n//Applying correction to gyro using accelerometer\ngyro_x_rate += Kp * ex;\ngyro_y_rate += Kp * ey;\ngyro_z_rate += Kp * ez;\n\n//Quaternion integration\nfloat dq0 = 0.5f * (-q1*gyro_x_rate - q2*gyro_y_rate - q3*gyro_z_rate);\nfloat dq1 = 0.5f * ( q0*gyro_x_rate + q2*gyro_z_rate - q3*gyro_y_rate);\nfloat dq2 = 0.5f * ( q0*gyro_y_rate - q1*gyro_z_rate + q3*gyro_x_rate);\nfloat dq3 = 0.5f * ( q0*gyro_z_rate + q1*gyro_y_rate - q2*gyro_x_rate);"
 },
 "flush": {
  "f": "visualize.py",
  "l": "Python",
  "c": "while ad.in_waiting > 1: #flush old data packets: arduino might send data faster than python can read, so this discards all but the new data packets so there is no lag..python visualize \"history\" → multi-second lag\n    ad.readline()   # read + ignore (while loop: can run multiple iterations until there is no backlog in a single loop)\n\ndataPacket = ad.readline().decode('utf-8', errors='ignore').strip()"
 }
};
