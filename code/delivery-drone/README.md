# Autonomous delivery drone

GPS-denied quadcopter that searches an indoor arena, identifies a package by its AprilTag, picks it up magnetically and carries it back along uplinked waypoints.

**Result:** Full mission completed in simulation. Flight testing starts in spring 2027.

- Portfolio page: https://samayshingatwar.github.io/#aiar
- Video: https://samayshingatwar.github.io/aiar-sim.mp4

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `navigation.cpp` | state estimator: bias removal, frame rotation and measurement latency correction |
| `onboard.cpp` | arming interlock on the estimator state |
| `controller.cpp` | velocity and rate loops of the PID cascade |

## Objective

Search a 30 × 18 ft arena without GPS, identify one AprilTag-marked package among decoys, pick it up and return along waypoints received in flight.

## Hardware

- Raspberry Pi 4
- Navio2
- Pi Camera 3
- OptiTrack motion capture
- SunnySky X2206 motors
- 45 A 4-in-1 ESC
- 3S 2,200 mAh LiPo
- Magnetic capture probe

## Software

- C++
- Python
- MATLAB
- PACE simulator
- Linux
- SSH

## Approach and implementation

### Cascaded PID control

Four nested loops: position, velocity, attitude and body rate. Each loop sets the target of the next, and bandwidth increases toward the rate loop.

### Latency-compensated Kalman filter

Fuses OptiTrack position with IMU acceleration.

- **Latency:** position data arrives about 20 ms late and is propagated forward before the update
- **Bias:** accelerometer bias is initialized from 200 stationary samples
- **Interlock:** motors cannot arm until the filter is initialized
- **Dropouts:** the filter runs on prediction only

### Package search

Objective: select the search height, pattern and speed that detect the package in a single pass, with margin for motion blur, lighting, height drift and lens distortion, and without starting a pickup on a false detection.

- **Height, 3 ft:** greatest height that keeps the tag above 30 px (36 px, calculated from camera field of view and resolution)
- **Pattern, four lanes 4.5 ft apart:** more than 40% of the floor is seen twice, so a package at the distorted frame edge in one lane is near the image center in the next
- **Speed, 0.5 m/s:** 1.4 px of motion blur at a fixed 5 ms exposure, with the tag in view for 9 to 19 frames
- **Confirmation:** two detections in non-adjacent frames, each with at least 60% confidence

### Magnetic pickup and capture verification

The drone aligns the probe with the tag, lands on the package and climbs to 1.5 ft to verify capture.

- **Camera check:** no tag visible on the floor
- **Power check:** hover power increases from 68 W to about 78 W
- **Retry limit:** three attempts, then return-to-home

### Ground control station

Displays mission phase, position, battery and status log, with an abort command. Telemetry runs over SSH, so no separate radio is needed. An RC kill switch cuts motor power independently.

## Testing and validation

The flight code runs in the PACE simulator with the vehicle’s mass, inertia and motor characteristics. Five randomized missions were used to size the battery for five consecutive flights with a 15% energy reserve.

## Results

- Control, estimation and mission logic work end to end in simulation.
- Tag width and motion blur meet both requirements by analysis.
- Takeoff mass is 27% below the limit.

## Next steps

- Component and thrust stand testing in January 2027.
- Flight Readiness Review in February.
- Manual, autonomous and full-mission flights before the April competition.

## Team

Charlie McManus, Jagruti Sharma, Daniel Korol and Roman Eschert. Airframe, power and capture hardware were designed by teammates.
