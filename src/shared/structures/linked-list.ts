//Lista doblemente enlazada. 
class Node<T> {
  value: T;
  next: Node<T> | null = null;
  prev: Node<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class DoublyLinkedList<T> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private _size: number = 0;

  get size(): number {
    return this._size;
  }


  append(value: T): void {
    const newNode = new Node(value);

    if (!this.head || !this.tail) {
      this.head = newNode;
      this.tail = newNode;
    }
    else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }

    this._size++;
  }

  prepend(value: T): void {
    const newNode = new Node(value);

    if (!this.head || !this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this._size++;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 ||
      index >= this._size || !this.head || !this.tail) {
      return undefined;
    } let removedNode: Node<T>;

    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next;

      if (this.head) {
        this.head.prev = null;
      } else {
        this.tail = null;
      }
    } else if (index === this._size - 1) {
      removedNode = this.tail;
      this.tail = this.tail.prev;

      if (this.tail) {
        this.tail.next = null;
      } else {
        this.head = null;
      }
    } else {
      let current = this.head;
      for (let i = 0; i < index; i++) {
        current = current.next!;
      }
      removedNode = current;

      current.prev!.next = current.next;
      current.next!.prev = current.prev;
    }

    this._size--;
    return removedNode.value;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;


    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }
}