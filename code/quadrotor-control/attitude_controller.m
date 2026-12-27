% excerpt

roterr = state.rot - desired_state.rot;
rotdoterr = state.omega - desired_state.omega;

M = J * (-[Kpphi; Kptheta; Kppsi].*roterr - [Kdphi; Kdtheta; Kdpsi].*rotdoterr);
