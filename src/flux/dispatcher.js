class Dispatcher {
  constructor() {
    this.callbacks = new Set();
    TouchList.isDispatching = false;
  }
  register(callback) {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  dispatch(action) {
    if (this.isDispatching) {
      throw new Error(
        "Нельзя вызывать dispatch во время выполнения другого dispatch",
      );
    }

    this.isDispatching = true;
    try {
      this.callbacks.forEach((callback) => callback(action));
    } finally {
      this.isDispatching = false;
    }
  }
}

export default new Dispatcher();
