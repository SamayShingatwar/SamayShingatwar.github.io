// my skills. area > skill > what it breaks into, then the projects i used it in (ids from projects.js, - means none listed)
const SKILLS=[
['Perception','#b3b3b3',[
 ['Object detection',[['RF-DETR','roboloop'],['YOLO-Seg','roboloop'],['Model training','roboloop'],['Model evaluation','roboloop']]],
 ['Datasets',[['Annotation tools','roboloop'],['Failure analysis','roboloop'],['Rebalancing','roboloop']]],
 ['Cameras',[['GigE Vision','roboloop'],['Shutter types','roboloop lunabotics'],['Lighting','roboloop'],['Exposure and blur','aiar lunabotics'],['RealSense','lunabotics']]],
 ['LiDAR',[['Livox Mid-360','lunabotics'],['Vibration correction','soteria'],['Low latency','soteria']]],
 ['Vision tools',[['OpenCV','roboloop'],['AprilTag detection','aiar roboloop'],['Position from tags','roboloop aiar'],['OCR','roboloop']]]]],
['Autonomy','#b3b3b3',[
 ['State estimation',[['Kalman filter','aiar vlrcoe'],['Mahony filter','imu'],['Complementary filter','-'],['Sensor fusion','aiar rover imu lunabotics'],['Calibration','rover imu aiar']]],
 ['SLAM',[['Graph SLAM','slam'],['2D mapping','lunabotics']]],
 ['Path planning',[['A* and Dijkstra','planning'],['RRT*','planning'],['CHOMP','planning'],['Coverage search','aiar']]],
 ['Mission logic',[['State machines','quad line aiar'],['Behavior trees','lunabotics'],['Obstacle avoidance','rover lunabotics']]]]],
['Controls','#b3b3b3',[
 ['PID',[['Cascaded control','aiar quad'],['Gain scheduling','vlrcoe'],['PD control','line arm quad'],['Tuning','line quad rover']]],
 ['Motion',[['Inverse kinematics','arm'],['Trajectories','arm quad'],['Motor mixing','quad aiar'],['Cycle time','roboloop']]],
 ['Real time',[['500 Hz loops','vlrcoe']]],
 ['Simulation',[['PACE','aiar'],['Flight models','quad flight']]]]],
['Software','#b3b3b3',[
 ['Languages',[['C++','aiar vlrcoe roboloop'],['Python','roboloop arm rover flight imu'],['MATLAB','slam quad planning flight'],['MicroPython','line rover']]],
 ['ROS 2',[['Operator console','roboloop'],['Transforms','-'],['Nav2','-'],['Jazzy','lunabotics']]],
 ['Linux',[['SSH','roboloop aiar'],['Git','-']]],
 ['Data',[['NumPy and SciPy','arm'],['Log analysis','rover'],['Plotting','rover arm']]]]],
['Electrical','#b3b3b3',[
 ['Boards',[['Raspberry Pi','aiar'],['Navio2','aiar'],['Jetson','lunabotics'],['ESP32','roboloop'],['Arduino','imu'],['Teensy','lunabotics']]],
 ['Protocols',[['I²C','imu'],['SPI','-'],['UART','imu'],['CAN bus','e46 lunabotics']]],
 ['Fault finding',[['Electrical','roboloop e46'],['Pneumatic','roboloop']]],
 ['Circuits',[['Circuit drawing','-'],['Soldering','-'],['Motors and ESCs','aiar vlrcoe']]]]],
['Mechanical','#b3b3b3',[
 ['Design',[['SolidWorks','vlrcoe'],['FEA','-'],['3D printing','aiar']]],
 ['Workshop',[['Machining','-'],['Woodworking','-'],['Load testing','soteria'],['Load cells and DAQ','-']]],
 ['Repair',[['Engines','e46'],['Brakes','e46'],['Robot upkeep','roboloop']]]]],
['Aerospace','#b3b3b3',[
 ['Flight dynamics',[['Stability modes','flight'],['Inertial coupling','flight']]],
 ['Aerodynamics',[['CFD analysis','-'],['Performance','-']]],
 ['Orbits',[['Propagation','-']]]]]
];
