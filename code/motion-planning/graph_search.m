% excerpt

for k = 1:size(moves,1)
    nextX = x + moves(k,1);
    nextY = y + moves(k,2);

    if nextX >= 1 && nextX <= gridSize && nextY >= 1 && nextY <= gridSize && blocked(nextX,nextY) == 0 && done(nextX,nextY) == 0
        newCost = g(x,y) + norm(moves(k,:));
        if newCost < g(nextX,nextY)
            g(nextX,nextY) = newCost;
            parent(nextX,nextY,:) = [x y];
            open(nextX,nextY) = 1;
        end
    end
end
