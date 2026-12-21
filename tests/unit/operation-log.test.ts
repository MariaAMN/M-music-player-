import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { openOperationLog, type OperationLog } from '../../src/shared/operation-log.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
const testFilePath = path.join(process.cwd(), 'logs-test-operations.log');
describe('OperationLog con Descriptores de Archivo (H5.2)', () => {
    let logger: OperationLog;
    beforeEach(async () => {
        if (fs.existsSync(testFilePath)) {
            fs.unlinkSync(testFilePath);
        }
        logger = await openOperationLog(testFilePath);
    });

    afterEach(async () => {
        await logger.close();
        if (fs.existsSync(testFilePath)) {
            fs.unlinkSync(testFilePath);
        }
    });
    it('escribe registros en formato JSON mediante handle.write', async () => {
        await logger.write({
            action: 'ADD_TO_QUEUE',
            entity: 'Track',
            id: 101,
        });
        const content = fs.readFileSync(testFilePath, 'utf-8');
        expect(content).toContain('"action":"ADD_TO_QUEUE"');
        expect(content).toContain('"entity":"Track"');
        expect(content).toContain('"id":101');
    });
    it('agrega múltiples registros en modo append sin sobrescribir', async () => {
        await logger.write({ action: 'PLAY', entity: 'Track', id: 1 });
        await logger.write({ action: 'PAUSE', entity: 'Track', id: 1 });
        const lines = fs.readFileSync(testFilePath, 'utf-8').trim().split('\n');
        expect(lines.length).toBe(2); expect(lines[0]).toContain('"action":"PLAY"');
        expect(lines[1]).toContain('"action":"PAUSE"');
    });
});