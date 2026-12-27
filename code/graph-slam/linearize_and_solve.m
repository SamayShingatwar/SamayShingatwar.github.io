% excerpt

% b has the minus sign so dx = H\b is the step
b_i  = -A' * edge.information * e;
b_j  = -B' * edge.information * e;
H_ii = A' * edge.information * A;
H_ij = A' * edge.information * B;
H_jj = B' * edge.information * B;

% adding them to the matrix and b

H(edge.fromIdx:edge.fromIdx+2, edge.fromIdx:edge.fromIdx+2) = H(edge.fromIdx:edge.fromIdx+2, edge.fromIdx:edge.fromIdx+2) +  H_ii;
H(edge.fromIdx:edge.fromIdx+2, edge.toIdx:edge.toIdx+2) = H(edge.fromIdx:edge.fromIdx+2, edge.toIdx:edge.toIdx+2) + H_ij;
H(edge.toIdx:edge.toIdx+2, edge.fromIdx:edge.fromIdx+2) = H(edge.toIdx:edge.toIdx+2, edge.fromIdx:edge.fromIdx+2) + H_ij';
H(edge.toIdx:edge.toIdx+2, edge.toIdx:edge.toIdx+2) = H(edge.toIdx:edge.toIdx+2, edge.toIdx:edge.toIdx+2) + H_jj;

b(edge.fromIdx:edge.fromIdx+2) = b(edge.fromIdx:edge.fromIdx+2) + b_i;
b(edge.toIdx:edge.toIdx+2) = b(edge.toIdx:edge.toIdx+2) + b_j;
