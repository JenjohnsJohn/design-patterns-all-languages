def seconds(read_ms):
    return lambda: read_ms() / 1000


values = iter([1250, 0, 500])
read = seconds(lambda: next(values))
assert read() == 1.25
assert read() == 0
assert read() == 0.5
