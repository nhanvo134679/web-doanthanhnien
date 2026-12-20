import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns status ok and service name', () => {
    const controller = new HealthController();
    const result = controller.check();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('web-doanthanhnien-backend');
    expect(typeof result.timestamp).toBe('string');
  });
});
