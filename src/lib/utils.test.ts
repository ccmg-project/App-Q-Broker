import { createSelectors } from './utils';

describe('utils', () => {
  describe('createSelectors', () => {
    it('should create selectors from a Zustand store', () => {
      // Mock Zustand store
      const mockStore = {
        getState: () => ({
          count: 0,
          name: 'test',
        }),
        use: {} as any,
      };

      const result = createSelectors(mockStore as any);

      expect(result).toBeDefined();
      expect(result.use).toBeDefined();
      expect(typeof result.use.count).toBe('function');
      expect(typeof result.use.name).toBe('function');
    });

    it('should return an object with use property containing selector functions', () => {
      const mockStore = {
        getState: () => ({
          value: 42,
        }),
        use: {} as any,
      };

      const result = createSelectors(mockStore as any);

      expect(Object.keys(result.use)).toContain('value');
    });
  });
});
