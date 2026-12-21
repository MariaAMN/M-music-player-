type StackNode<T> = {
  value: T;
  next: StackNode<T> | null;
};

export class Stack<T> {
  #top: StackNode<T> | null = null;
  #size = 0;
  push(value: T): void {
    this.#top = { value, next: this.#top };
    this.#size++;
  }
  pop(): T | undefined {
    if (this.#top === null) return undefined;
    const { value, next } = this.#top;
    this.#top = next;
    this.#size--;
    return value;
  }
  peek(): T | undefined {
    return this.#top?.value;
  }
  get size(): number {
    return this.#size;
  }
  isEmpty(): boolean {
    return this.#size === 0;
  }
  clear(): void {
    this.#top = null;
    this.#size = 0;
  }
}