# excerpt

# airspeed, alpha, qhat
V = np.sqrt(u[k]**2 + w[k]**2)
alpha = np.arctan(w[k]/u[k])
qhat = q[k]*c/(2*V)
# aerodynamic coefficients
CL = CL0 + CLa*alpha + CLde*de
CD = CD0 + KD*CL**2
Cm = Cm0 + Cma*alpha + Cmde*de + Cmq*qhat
# forces and moment
qbar = 0.5*rho*V**2
X = T - qbar*S*(CD*np.cos(alpha) - CL*np.sin(alpha))
Z = -qbar*S*(CL*np.cos(alpha) + CD*np.sin(alpha))
M = qbar*S*c*Cm
# euler integration
u[k+1] = u[k] + dt*(X/m - g*np.sin(th[k]) - q[k]*w[k])
w[k+1] = w[k] + dt*(Z/m + g*np.cos(th[k]) + q[k]*u[k])
q[k+1] = q[k] + dt*(M/Iy)
th[k+1] = th[k] + dt*q[k]
z[k+1] = z[k] + dt*(-u[k]*np.sin(th[k]) + w[k]*np.cos(th[k]))
