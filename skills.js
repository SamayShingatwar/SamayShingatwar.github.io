// my skills. area > skill > what it breaks into, then the projects i used it in (ids from projects.js, - means none listed)
const SKILLS=[
['Perception','#b3b3b3',[
 ['Object detection',[['RF-DETR','roboloop'],['YOLO-Seg','roboloop'],['Model training','roboloop'],['Model evaluation','roboloop']]],
 ['Datasets',[['Annotation tooling','roboloop'],['Failure mode analysis','roboloop'],['Hard example mining','roboloop']]],
 ['Imaging',[['GigE Vision','roboloop'],['Shutter selection','roboloop lunabotics'],['Illumination','roboloop'],['Exposure and motion blur','aiar lunabotics'],['RealSense','lunabotics']]],
 ['LiDAR',[['Livox Mid-360','lunabotics'],['Vibration compensation','soteria'],['Latency reduction','soteria']]],
 ['Computer vision',[['OpenCV','roboloop'],['AprilTag detection','aiar roboloop'],['Fiducial pose estimation','roboloop aiar'],['OCR','roboloop']]]]],
['Autonomy','#b3b3b3',[
 ['State estimation',[['Kalman filter','aiar vlrcoe'],['Mahony filter','imu'],['Complementary filter','-'],['Sensor fusion','aiar rover imu lunabotics'],['Sensor calibration','rover imu aiar']]],
 ['SLAM',[['Graph SLAM','slam'],['Grid mapping','lunabotics']]],
 ['Motion planning',[['A* and Dijkstra','planning'],['RRT*','planning'],['CHOMP','planning'],['Coverage path planning','aiar']]],
 ['Mission logic',[['State machines','quad line aiar'],['Behavior trees','lunabotics'],['Obstacle avoidance','rover lunabotics']]]]],
['Controls','#b3b3b3',[
 ['PID',[['Cascaded control','aiar quad'],['Gain scheduling','vlrcoe'],['PD control','line arm quad'],['Gain tuning','line quad rover']]],
 ['Motion control',[['Inverse kinematics','arm'],['Trajectory generation','arm quad'],['Control allocation','quad aiar'],['Cycle time optimization','roboloop']]],
 ['Real-time',[['500 Hz control loops','vlrcoe']]],
 ['Simulation',[['PACE simulator','aiar'],['Flight dynamics models','quad flight']]]]],
['Software','#b3b3b3',[
 ['Languages',[['C++','aiar vlrcoe roboloop'],['Python','roboloop arm rover flight imu'],['MATLAB','slam quad planning flight'],['MicroPython','line rover']]],
 ['ROS 2',[['Operator interfaces','roboloop'],['Coordinate transforms','-'],['Nav2','-'],['Jazzy','lunabotics']]],
 ['Linux',[['SSH','roboloop aiar'],['Git','-']]],
 ['Data analysis',[['NumPy and SciPy','arm'],['Log analysis','rover'],['Matplotlib','rover arm']]]]],
['Electrical','#b3b3b3',[
 ['Embedded',[['Raspberry Pi','aiar'],['Navio2','aiar'],['Jetson','lunabotics'],['ESP32','roboloop'],['Arduino','imu'],['Teensy','lunabotics']]],
 ['Protocols',[['I²C','imu'],['SPI','-'],['UART','imu'],['CAN bus','e46 lunabotics']]],
 ['Fault isolation',[['Electrical systems','roboloop e46'],['Pneumatic systems','roboloop']]],
 ['Circuits',[['Schematics','-'],['Soldering','-'],['Motors and ESCs','aiar vlrcoe']]]]],
['Mechanical','#b3b3b3',[
 ['Design',[['SolidWorks','vlrcoe'],['FEA','-'],['3D printing','aiar']]],
 ['Fabrication',[['Machining','-'],['Woodworking','-'],['Load testing','soteria'],['Load cells and DAQ','-']]],
 ['Maintenance',[['Engines','e46'],['Brakes','e46'],['Robotic systems','roboloop']]]]],
['Aerospace','#b3b3b3',[
 ['Flight dynamics',[['Modal analysis','flight'],['Inertial coupling','flight']]],
 ['Aerodynamics',[['CFD analysis','-'],['Aircraft performance','-']]],
 ['Astrodynamics',[['Orbit propagation','-']]]]]
];
