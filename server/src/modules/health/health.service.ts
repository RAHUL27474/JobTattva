export class HealthService {
  async checkHealth(): Promise<{ ok: boolean; message: string; time: string }> {
    return { ok: true, message: "healthy", time: new Date().toISOString() };
  }
}