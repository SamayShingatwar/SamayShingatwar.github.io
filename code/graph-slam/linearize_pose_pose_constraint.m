% excerpt

% compute the error
e = t2v(invt(zt_ij) * (invt(vt_i) * vt_j));

% compute the Jacobians of the error
A = [-R_ij' * R_i', R_ij' * dRdT_i * (x2(1:2) - x1(1:2)); 0 0 -1];
B = [R_ij' * R_i', [0; 0]; 0 0 1];
