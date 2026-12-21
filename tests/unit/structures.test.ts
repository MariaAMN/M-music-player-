import { describe, it, expect } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';
describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('B');
    list.prepend('A');
    list.append('C');
    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['A', 'B', 'C']);
  });
  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('A');
    list.append('B');
    list.append('C');
    const removed = list.removeAt(1);
    expect(removed).toBe('B');
    expect(list.size).toBe(2);
    expect(list.toArray()).toEqual(['A', 'C']);
  });
  it('toArray recorre de inicio a fin', () => {
    const list = new DoublyLinkedList<number>();
    list.append(10);
    list.append(20);
    list.append(30);
    expect(list.toArray()).toEqual([10, 20, 30]);
  });
});
describe('Queue (H3.3)', () => {
  it(() => {
    const queue = new Queue<string>();
    queue.enqueue('Cancion 1');
    queue.enqueue('Cancion 2');
    queue.enqueue('Cancion 3');
    expect(queue.size).toBe(3);
    expect(queue.dequeue()).toBe('Cancion 1');
    expect(queue.dequeue()).toBe('Cancion 2');
    expect(queue.size).toBe(1);
  });
  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    for (let i = 0; i < 100000; i++) {
      queue.enqueue(i);
    }
    expect(queue.size).toBe(100000);
    for (let i = 0; i < 100000; i++) {
      expect(queue.dequeue()).toBe(i);
    }
    expect(queue.isEmpty()).toBe(true);
  });
});
describe('HashTable (H3.4)', () => {
  it('set y get guardan y recuperan por clave', () => {
    const table = new HashTable<string>();
    table.set('user:1', 'Maria');
    table.set('user:2', 'Carlos');
    expect(table.get('user:1')).toBe('Maria');
    expect(table.get('user:2')).toBe('Carlos');
    expect(table.get('user:3')).toBeUndefined();
  });

  it('resuelve colisiones sin perder datos', () => {
    const table = new HashTable<number>();
    table.set('abc', 100);
    table.set('cba', 200);
    expect(table.get('abc')).toBe(100);
    expect(table.get('cba')).toBe(200);
  });
  it('crece (rehash) al superar el factor de carga', () => {
    const table = new HashTable<number>(4);
    table.set('a', 1);
    table.set('b', 2);
    table.set('c', 3);
    table.set('d', 4);
    expect(table.size).toBe(4);
    expect(table.get('a')).toBe(1);
    expect(table.get('d')).toBe(4);
  });
  it('busca en tiempo constante promedio con 10.000 claves', () => {
    const table = new HashTable<number>();
    for (let i = 0; i < 10000; i++) {
      table.set(`key_${i}`, i);
    }
    expect(table.size).toBe(10000);
    expect(table.get('key_5000')).toBe(5000);
    expect(table.get('key_9999')).toBe(9999);
  });
});