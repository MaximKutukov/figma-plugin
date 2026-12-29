import { createMockStore } from '../../../../../../tests/config/setupTest';
import { savePluginDataFactory } from '../savePluginDataFactory';
import type { StartupMessage } from '@/types/AsyncMessages';

it('restores window and export preferences without a user', async () => {
  const store = createMockStore({});
  const params = {
    user: null,
    lastOpened: 123,
    settings: { width: 500, height: 600 },
    onboardingExplainer: { sets: true, inspect: true, exportSets: true },
    selectedExportThemes: ['light'],
  } as unknown as StartupMessage;
  await savePluginDataFactory(store.dispatch, params)();
  expect(store.getState().uiState.lastOpened).toBe(123);
  expect(store.getState().uiState.selectedExportThemes).toEqual(['light']);
});
