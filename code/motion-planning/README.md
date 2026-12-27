# Motion planning: A\*, RRT\* and CHOMP

Hybrid planner that smooths an A* path with CHOMP and falls back to the A* path if the result collides. Benchmarked against Dijkstra and RRT*.

**Result:** A* expanded 21 nodes against 111 for Dijkstra at equal path cost.

- Portfolio page: https://samayshingatwar.github.io/#planning

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `graph_search.m` | node expansion in A\* and Dijkstra |
| `astar_chomp_config.m` | collision-checked fallback of the hybrid planner |

## Objective

Compare search, sampling and optimization planners in the same environments, and combine them into a planner that returns a smooth, collision-free path.

## Hardware

- None, simulation only

## Software

- MATLAB
- CMU planning toolbox

## Approach and implementation

### Dijkstra and A\*

Written from scratch on an 11 × 11 grid with 8-connected motion. A\* adds a straight-line distance heuristic to the Dijkstra cost.

### RRT\* and CHOMP

RRT\* samples random points and rewires its tree as shorter connections are found. CHOMP reduces a smoothness and obstacle cost with gradients, and can converge to a local minimum in collision. Both come from the CMU planning toolbox.

### Hybrid A\*-CHOMP planner

- **Search:** A\* on an 8-connected lattice with a heuristic weight of 1.5, using up to 80% of the planning time
- **Resampling:** 100 evenly spaced points along the A\* path
- **Smoothing:** CHOMP, covariant gradient descent for up to 100 iterations
- **Collision check:** the A\* path is returned if the smoothed path collides

## Testing and validation

Ran CHOMP, A* and RRT* in three environments. From its default initialization, CHOMP returned colliding trajectories in two of them.

## Results

- A* expanded 81% fewer nodes than Dijkstra at equal path cost.
- The hybrid planner returns a collision-free path whenever A* finds one.

## Next steps

- Extend the hybrid planner to vehicle dynamics and moving obstacles.
