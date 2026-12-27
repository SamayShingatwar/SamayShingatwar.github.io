# Quadrotor dynamics and control

6-DOF quadrotor simulation with motor dynamics, cascaded control and a mission state machine from takeoff to landing.

**Result:** Maximum altitude error of 2.5 cm and waypoint settling time of 1.35 s.

- Portfolio page: https://samayshingatwar.github.io/#quad

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `attitude_controller.m` | PD attitude controller |
| `motor_model.m` | control allocation and motor saturation |

## Objective

Fly a simulated quadrotor from takeoff through waypoints to landing, with a controller designed from its rigid-body dynamics.

## Hardware

- None, simulation only

## Software

- MATLAB
- ode45

## Approach and implementation

### Cascaded position and attitude control

A PD position loop generates commanded acceleration, which is mapped to roll and pitch setpoints. A PD attitude loop generates body moments.

### Control allocation with motor limits

Motor speeds come from inverting the mixing matrix and are saturated at the motor limits. The saturated speeds set the thrust and moments that are actually applied.

### Mission state machine

Transitions use a 2 cm position tolerance instead of elapsed time.

## Testing and validation

Measured the response to a 10 cm step. Reducing the attitude loop bandwidth raised the overshoot, which shows the need for bandwidth separation between the loops.

## Results

- Reaches every waypoint and lands.
- Maximum altitude error of 2.5 cm.

## Next steps

- Add sensor noise and a state estimator in place of ideal state feedback.
