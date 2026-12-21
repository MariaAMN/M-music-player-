type QueueNode<T> = {
  value: T; next: QueueNode<T> | null;
};
export class Queue<T> {
  #head: QueueNode<T> | null = null;
  #tail: QueueNode<T> | null = null;
  #size = 0;
  enqueue(value: T): void {
    const newNode: QueueNode<T> = { value, next: null };
    if (this.#tail === null) {
      this.#head = newNode;
      this.#tail = newNode;
    } else {
      this.#tail.next = newNode;
      this.#tail = newNode;
    }
    this.#size++;
  }
  dequeue(): T | undefined {
    if (this.#head === null) return undefined;
    const value = this.#head.value;
    this.#head = this.#head.next;
    if (this.#head === null) {
      this.#tail = null;
    }
    this.#size--;
    return value;
  }
  peek(): T | undefined {
    return this.#head?.value;
  }
  get size(): number {
    return this.#size;
  }
  isEmpty(): boolean {
    return this.#size === 0;
  } clear(): void {
    this.#head = null;
    this.#tail = null;
    this.#size = 0;
  }
}