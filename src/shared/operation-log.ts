import { open } from 'node:fs/promises';
export type OperationLog = {
  write(entry: { action: string; entity: string; id?: number }): Promise<void>;
  close(): Promise<void>;
};
export async function openOperationLog(filePath: string): Promise<OperationLog> {
  const handle = await open(filePath, 'a');
  console.log(`[OperationLog] Archivo abierto con FileDescriptor (fd): ${handle.fd}`);
  return {
    async write(entry: { action: string; entity: string; id?: number }): Promise<void> {
      const logLine = JSON.stringify({
        timestamp: new Date().toISOString(),
        ...entry,
      }) + '\n'; await handle.write(logLine);
    },
    async close(): Promise<void> {
      console.log(`[OperationLog] Cerrando FileDescriptor (fd): ${handle.fd}`);
      await handle.close();
    },
  };
}