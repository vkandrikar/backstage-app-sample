import { myTestPluginPlugin } from './plugin';

describe('my-test-plugin', () => {
  it('should export plugin', () => {
    expect(myTestPluginPlugin).toBeDefined();
  });
});
