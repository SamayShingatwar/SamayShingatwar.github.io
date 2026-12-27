# High-speed line-following robot

Line-following robot that adjusts its speed to tracking error, built for a timed out-and-back race.

**Result:** Fastest of 16 teams, with 10 of 10 competition runs completed.

- Portfolio page: https://samayshingatwar.github.io/#line
- Video: https://samayshingatwar.github.io/race.mp4

## Files

Excerpts of the main functions. They do not run on their own.

| File | Contents |
|---|---|
| `main.py` | PD line tracking and line-loss recovery |

## Objective

Complete an out-and-back line course with a 180° turn at the wall in minimum time.

## Hardware

- XRP robot
- 2 reflectance sensors
- Rangefinder
- Gyro

## Software

- MicroPython

## Approach and implementation

### PD steering with error-based speed

Base speed decreases linearly with tracking error. The robot runs at full speed on straights and slows in curves without a preset track profile.

### Recovery from line loss

- **Line loss:** steers toward the last known side of the line
- **Wall detection:** requires five consecutive rangefinder readings
- **Turn:** slows at 140° and ends when the line is detected again

## Testing and validation

Evaluated in timed competition runs against 15 other teams.

## Results

- Fastest of 16 teams.
- Completed 10 of 10 competition runs.

## Next steps

- Log tracking error over a full run and use it to tune the speed schedule.
