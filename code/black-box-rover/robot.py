# excerpt

# position: encoder distance + imu heading
step = (encL - lastL + encR - lastR) / 2
lastL = encL
lastR = encR
dist += step
x += step * math.cos(math.radians(yaw))
y += step * math.sin(math.radians(yaw))

# ...

# p pushes toward the angle, i adds up if it keeps stopping short, d brakes when coming in fast
total = max(-cfg.turnIMax, min(cfg.turnIMax, total + error * dt))
power = cfg.kTurn * error + cfg.kTurnI * total - cfg.kTurnD * speed
power = max(-cfg.turnEffort, min(cfg.turnEffort, power))
if abs(error) < cfg.turnTol:
    power = 0
elif power * error > 0 and abs(power) < cfg.minEffort and abs(speed) < cfg.turnStuckSpeed:
    # only kick it with the min effort when it is stuck, once it is
    # spinning let the pid slow it down below that so it doesnt coast past
    power = cfg.minEffort if power > 0 else -cfg.minEffort
# in a perfect spin the wheels roll the same amount opposite ways, so their sum stays 0,
# if the sum grows one wheel is rolling more and the robot is drifting, so take
# effort off both wheels in that direction to pull the two back to the same rate
drift = ((lastL - startL) + (lastR - startR)) / 2  # cm the middle of the axle has moved
balance = 0
if power != 0:
    balance = max(-cfg.maxBalance, min(cfg.maxBalance, cfg.kBalance * drift))
setEffort(-power - balance, power - balance)  # left back, right forward turns left

# ...

def avoid():
    # look left, then right, go around on the side with more room
    heading = yaw
    turnTo(heading + 90)
    wait(0.3)
    leftSpace = sonar
    turnTo(heading - 90)
    wait(0.3)
    rightSpace = sonar
    if leftSpace >= rightSpace:
        side = 90
        turnTo(heading + 90)
        log.event("avoid left")
    else:
        side = -90
        log.event("avoid right")
    drive(cfg.avoidSide)
    mark()
    turnTo(heading)
    drive(cfg.avoidForward)
