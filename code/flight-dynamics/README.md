# Aircraft stability and modal analysis

Linear and nonlinear stability analysis of the Navion and Boeing 747, and inertial coupling analysis of the F-100A.

**Result:** Simulated phugoid damping of 0.082 against 0.080 from the linear model.

- Portfolio page: https://samayshingatwar.github.io/#flight

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `longitudinal_sim.py` | longitudinal equations of motion with Euler integration |

## Objective

Identify the dynamic modes of an aircraft from its linearized equations of motion, and check them against a nonlinear simulation.

## Hardware

- None, analysis only

## Software

- MATLAB
- Python
- NumPy

## Approach and implementation

### Modes from the linear model

Natural frequency and damping ratio come from the eigenvalues of the linearized equations of motion.

### Effect of yaw damping on the spiral mode

Reducing yaw damping to 25% of nominal made the spiral mode unstable, with a time to double of 24.5 s.

### Inertial coupling of the F-100A

The Phillips criterion gives a critical roll rate of about 1.6 rad/s, which agrees with the NASA report and is within the roll capability of the aircraft.

## Testing and validation

Damping in the nonlinear simulation was estimated by logarithmic decrement and compared with the linear model.

## Results

- All five Navion modes identified.
- Linear and simulated phugoid damping agree within 3%.

## Next steps

- Add a yaw damper and evaluate its effect on the Dutch roll and spiral modes.
