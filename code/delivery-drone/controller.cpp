// excerpt

// Velocity PID
vcxB  = dxB * cntrl->KP_pos[0] -     vxB * cntrl->KD_pos[0] + dt * cntrl->accumposE[0] * cntrl->KI_pos[0];
vcyB  = dyB * cntrl->KP_pos[1] -     vyB * cntrl->KD_pos[1] + dt * cntrl->accumposE[1] * cntrl->KI_pos[1];
vzcmd =  dz * cntrl->KP_pos[2] - nav_v_z * cntrl->KD_pos[2] + dt * cntrl->accumposE[2] * cntrl->KI_pos[2];
// Velocity Clamp
vzcmd = LIMIT(vzcmd, -cntrl->vzmax, cntrl->vzmax);
// Horizontal Speed Clamp
if (vcxB * vcxB + vcyB * vcyB > cntrl->vhmax * cntrl->vhmax) {
    double exceed, vcxB_new, vcyB_new;
    vcxB_new = vcxB / sqrt(vcxB * vcxB + vcyB * vcyB) * cntrl -> vhmax;
    vcyB_new = vcyB / sqrt(vcxB * vcxB + vcyB * vcyB) * cntrl -> vhmax;
    vcxB = vcxB_new;
    vcyB = vcyB_new;
}

// ...

// Rate PID 
p =   dphi * cntrl->KP_ang[0] - nav_w_x * cntrl->KD_ang[0] + dt * cntrl->accumangE[0] * cntrl->KI_ang[0];
q = dtheta * cntrl->KP_ang[1] - nav_w_y * cntrl->KD_ang[1] + dt * cntrl->accumangE[1] * cntrl->KI_ang[1];
r =   dpsi * cntrl->KP_ang[2] - nav_w_z * cntrl->KD_ang[2] + dt * cntrl->accumangE[2] * cntrl->KI_ang[2];

dp = (p - nav_w_x);
dq = (q - nav_w_y);
dr = (r - nav_w_z);
