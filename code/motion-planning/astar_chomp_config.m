% excerpt

chompPath = covariant_gradient_descent(xi, cFinal, gradFinal, chompOptions);

% checking if the new path has any collisions
if ~cost_fn_map_coll_dense(chompPath, map)
    path = chompPath;
end
