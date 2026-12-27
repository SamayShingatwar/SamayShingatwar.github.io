// snippet shown on the imu project card
const CODE={
 "burst": {
  "f": "mpu6500.ino",
  "l": "Arduino C++",
  "c": "Wire.beginTransmission(ICM_ADDR);\nWire.write(0x3B); // ACCEL_XOUT_H {starting register}\nWire.endTransmission(false); //restart condition so that the connection is alive\nWire.requestFrom(ICM_ADDR, 7*2, true); //requesting 7*2 = 14 registers\n\n//\"Wire.read()<<8 | Wire.read;\" left bitwise operation, two registers are stored in the same variable\naccl_x = Wire.read()<<8 | Wire.read();   // reading registers: 0x3B (ACCEL_XOUT_H) and 0x3C (ACCEL_XOUT_L)\naccl_y = Wire.read()<<8 | Wire.read();   // reading registers: 0x3D (ACCEL_YOUT_H) and 0x3E (ACCEL_YOUT_L)\naccl_z = Wire.read()<<8 | Wire.read();   // reading registers: 0x3F (ACCEL_ZOUT_H) and 0x40 (ACCEL_ZOUT_L)"
 }
};
