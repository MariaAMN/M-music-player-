import { describe, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Stack } from '../../src/shared/structures/stack.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';
const memoryStore: Record<string, any> = {};
describe('H3.5 - Medición de Memoria (Benchmark)', () => {
    const ELEMENT_COUNT = 100_000;
    it('Prueba de carga: 100.000 elementos en Cola (Queue)', () => {
        console.log(`\n[Queue] Insertando ${ELEMENT_COUNT.toLocaleString()} elementos...`);
        const queue = new Queue<{ id: number; title: string; artist: string }>();
        for (let i = 0; i < ELEMENT_COUNT; i++) {
            queue.enqueue({
                id: i,
                title: `Track_${i}`,
                artist: 'Artista de Prueba',
            });
        }
        memoryStore.queue = queue;
        console.log(`[Queue] Carga finalizada. Tamaño final: ${queue.size} elementos.`);
    });
    it('Prueba de carga: 100.000 elementos en Pila (Stack)', () => {
        console.log(`\n[Stack] Insertando ${ELEMENT_COUNT.toLocaleString()} elementos...`);
        const stack = new Stack<{ id: number; action: string }>();
        for (let i = 0; i < ELEMENT_COUNT; i++) {
            stack.push({ id: i, action: `reproducir_pista_${i}` });
        }
        memoryStore.stack = stack;
        console.log(`[Stack] Carga finalizada. Tamaño final: ${stack.size} elementos.`);
    });
    it('Prueba de carga: 10.000 elementos en Tabla Hash (HashTable)', () => {
        console.log(`\n[HashTable] Insertando 10.000 registros...`);
        const table = new HashTable<{ id: string; name: string }>();
        for (let i = 0; i < 10_000; i++) {
            table.set(`track_key_${i}`, { id: `id_${i}`, name: `Cancion_${i}` });
        }
        memoryStore.hashTable = table;
        console.log(`[HashTable] Carga finalizada. Tamaño final: ${table.size} registros.`);
    });
    it('Prueba de carga: 100.000 elementos en Lista Doble (DoublyLinkedList)', () => {
        console.log(`\n[DoublyLinkedList] Insertando ${ELEMENT_COUNT.toLocaleString()} nodos...`);
        const list = new DoublyLinkedList<number>();
        for (let i = 0; i < ELEMENT_COUNT; i++) {
            list.append(i);
        }
        memoryStore.list = list; console.log(`[DoublyLinkedList] Carga finalizada. Tamaño final: ${list.size} nodos.`);
    });
});