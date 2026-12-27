# excerpt

def sample(self, *values):
    self.f.write("%d,%s,\n" % (self.now(), ",".join(["%.3f" % v for v in values])))
    self.samples += 1
    if self.samples % 20 == 0:
        self.f.flush()  # save to flash once a second
