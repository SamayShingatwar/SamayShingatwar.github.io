# excerpt

def follow_step():
    global last_e, last_t, last_side
    now = time.ticks_ms()
    dt = time.ticks_diff(now, last_t) / 1000
    last_t = now

    left = norm(reflectance.get_left())
    right = norm(reflectance.get_right())

    # both sensors on white means we lost the line
    # turn back toward the side we last saw it on instead of driving off straight
    if left < SEEN and right < SEEN:
        last_e = 0
        drive(LOST_SPEED, DIRECTION * last_side * MAX_STEER)
        return

    e = left - right

    # remember which side the line is on in case we lose it
    if e > 0.1:
        last_side = 1
    elif e < -0.1:
        last_side = -1

    d = 0
    if dt > 0:
        d = (e - last_e) / dt
    last_e = e

    u = DIRECTION * (KP * e + KD * d)
    u = clamp(u, -MAX_STEER, MAX_STEER)
    base = BASE_MAX - SLOW * abs(e)
    drive(base, u)
