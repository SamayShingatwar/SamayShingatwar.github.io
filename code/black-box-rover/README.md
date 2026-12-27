# Black Box Rover

Differential-drive rover that navigates waypoints, avoids obstacles and records every run in a 20 Hz data log for post-run analysis.

**Result:** Returns to within 8.4 cm of the start on average.

- Portfolio page: https://samayshingatwar.github.io/#rover

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `robot.py` | gyro-aided odometry; heading PID with wheel balance; obstacle avoidance |
| `blackbox.py` | 20 Hz logger |

## Objective

Follow a waypoint route, avoid obstacles, locate a sample and return to start using onboard sensing only. Log enough data to reconstruct each run.

## Hardware

- XRP robot
- Wheel encoders
- Gyro
- Sonar
- 2 reflectance sensors

## Software

- MicroPython
- Python
- Matplotlib

## Approach and implementation

### Gyro-aided odometry

Wheel slip corrupts encoder heading in turns. Position is integrated from encoder distance and gyro heading.

### Obstacle avoidance

At a 10 cm sonar range, the rover scans both sides, takes the direction with greater clearance and resumes the route.

### Tape detection from reflectance data

A sensor partially over a black strip reads like a different tape type. Detections must hold for three consecutive readings, which removes these false events.

## Testing and validation

Compared encoder-only and gyro-aided odometry on a square path, then measured the return error over three mission runs.

## Results

- Mean return-to-start error of 8.4 cm over three runs.
- Gyro heading reduced square-test error by 64%.

## Next steps

- Reduce run-to-run scatter from wheel slip, loop timing and turn tolerance.

## Team

Ishan Haque and Maria Rangwala.
