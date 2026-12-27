% excerpt

% Use control allocation matrix to calculate rpm_des
% plus layout: 1 front, 2 left, 3 back, 4 right
allocationMatrix = [ct ct ct ct;
    0 d*ct 0 -d*ct;
    -d*ct 0 d*ct 0;
    -cq cq -cq cq];

rpmSquared = allocationMatrix \ [F; M];

% Watch out for rpms limit (params.rpm_min, params.rpm_max)!
rpmSquared = max(rpmSquared, params.rpm_min^2);
rpmSquared = min(rpmSquared, params.rpm_max^2);
rpm_des = sqrt(rpmSquared);


% Calculate actual F and M
% put the clipped rpms back, so if it got clipped this is not the F and M we asked for
forceMoment = allocationMatrix * rpm_des.^2;

F_motor = forceMoment(1);
M_motor = forceMoment(2:4);
