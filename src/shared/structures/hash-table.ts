type HashEntry<V> = [string, V];
export class HashTable<V> {
  private buckets: HashEntry<V>[][];
  private capacity: number;
  private count = 0;
  private loadFactorThreshold = 0.75;
  constructor(initialCapacity = 64) {
    this.capacity = initialCapacity;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
  }
  private hash(key: string): number {
    let total = 0;
    for (let i = 0; i < key.length; i++) {
      total = (total * 31 + key.charCodeAt(i)) % this.capacity;
    } return Math.abs(total);
  }
  private rehash(): void {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.count = 0;
    for (const bucket of oldBuckets) {
      for (const [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }
  set(key: string, value: V): void {
    if (this.count / this.capacity > this.loadFactorThreshold) {
      this.rehash();
    }
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.count++;
  }
  get(key: string): V | undefined {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (const [k, v] of bucket) {
      if (k === key) return v;
    }
    return undefined;
  }
  has(key: string): boolean {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (const [k] of bucket) {
      if (k === key) return true;
    }
    return false;
  }
  delete(key: string): boolean {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }
    return false;
  }
  get size(): number {
    return this.count;
  }
}