# 4-DOF manipulator control

Simulated four-joint arm that moves through target poses using inverse kinematics, synchronized trajectories and joint-space PD control.

**Result:** Completed a three-pose trajectory in 4.8 s with a maximum revolute joint error of 0.015 rad.

- Portfolio page: https://samayshingatwar.github.io/#arm
- Video: https://samayshingatwar.github.io/arm.mp4

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `manipulator.py` | closed-form inverse kinematics; joint PD control simulation |

## Objective

Move a four-joint manipulator through three target poses within its joint, velocity and torque limits.

## Hardware

- None, simulation only

## Software

- Python
- NumPy
- Matplotlib

## Approach and implementation

### Closed-form inverse kinematics

Solves both elbow configurations, rejects solutions outside the joint limits and selects the one closest to the previous waypoint.

### Synchronized trapezoidal trajectories

The slowest joint sets the segment duration. The other joints are slowed so all of them finish together.

### PD control with torque limits

Gains come from the target natural frequency and damping ratio. Commanded torque is saturated at the motor limit.

## Testing and validation

Tested acceleration limits, controller bandwidth and gravity loading.

## Results

- Maximum revolute joint error of 0.015 rad.
- Peak torque stayed below 50% of the motor limit.

## Next steps

- Add gravity compensation to remove the steady-state error in the vertical joint.
