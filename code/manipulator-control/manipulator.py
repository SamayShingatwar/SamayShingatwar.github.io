# excerpt

def ik(x, y, z, phi, params, enforce_limits=True):
    l1 = params["l1"]
    l2 = params["l2"]
    c2 = (x**2 + y**2 - l1**2 - l2**2) / (2 * l1 * l2)
    if abs(c2) > 1 + 1e-9:
        return []

    c2 = np.clip(c2, -1, 1)
    q3 = params["h"] - z
    sols = []
    for q2 in [np.arccos(c2), -np.arccos(c2)]:

        q1 = np.arctan2(x, y) - np.arctan2(l2 * np.sin(q2), l1 + l2 * np.cos(q2))
        q4 = np.pi / 2 - phi - q1 - q2
        sols.append((wrap(q1), wrap(q2), q3, wrap(q4)))
    if enforce_limits:
        good = []
        for s in sols:
            if (params["q1_min"] <= s[0] <= params["q1_max"]
                    and params["q2_min"] <= s[1] <= params["q2_max"]
                    and params["q3_min"] - 1e-12 <= s[2] <= params["q3_max"] + 1e-12
                    and params["q4_min"] <= s[3] <= params["q4_max"]):
                good.append(s)
        sols = good
    return sols

# ...

def sim(j, qref, qdref, wn, zeta=1, f=0, q0=None):
    kp = J[j] * wn**2
    kd = 2*zeta*wn*J[j] - bf[j]
    n = len(qref)
    q = np.zeros(n)
    qd = np.zeros(n)
    tau = np.zeros(n)
    q[0] = qref[0] if q0 is None else q0
    for i in range(n - 1):
        tau[i] = kp*(qref[i] - q[i]) + kd*(qdref[i] - qd[i])
        tau[i] = max(-tmax[j], min(tmax[j], tau[i]))
        qdd = (tau[i] - bf[j]*qd[i] + f) / J[j]
        qd[i+1] = qd[i] + qdd*dt
        q[i+1] = q[i] + qd[i+1]*dt
    tau[-1] = tau[-2]
    return q, qd, tau
