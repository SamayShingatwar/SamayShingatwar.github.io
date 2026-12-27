# 2D graph-based SLAM

Pose-graph SLAM back end that corrects accumulated odometry drift, using Gauss-Newton optimization with analytical Jacobians.

**Result:** Converged to the reference error on four datasets in 10 iterations or fewer.

- Portfolio page: https://samayshingatwar.github.io/#slam

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `linearize_pose_pose_constraint.m` | residual and analytical Jacobians, pose-pose constraint |
| `linearize_and_solve.m` | sparse linear system assembly |

## Objective

Estimate the robot trajectory and landmark positions that minimize the total constraint error.

## Hardware

- None, recorded datasets

## Software

- MATLAB

## Approach and implementation

### Error function over the pose graph

Each constraint compares the measured and predicted relative transform between two nodes, weighted by its information matrix.

### Analytical Jacobians

Derived for pose-pose and pose-landmark constraints, and verified against numerical differentiation.

### Sparse linear solver

Each constraint only fills the blocks of its two nodes, so the system is assembled and solved with sparse matrices.

## Testing and validation

Tested on two simulated and two real-world datasets against the reference error.

## Results

- Converged on all four datasets in 10 iterations or fewer.
- The Intel dataset converged in five.

## Next steps

- Add a robust cost function to reject false loop closures.
- Build the graph from live sensor data.
