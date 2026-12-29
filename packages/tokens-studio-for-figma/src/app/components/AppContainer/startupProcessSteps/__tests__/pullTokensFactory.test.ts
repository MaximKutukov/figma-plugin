import type { StartupMessage } from '@/types/AsyncMessages';
import type { Dispatch } from '@/app/store';
import { Tabs } from '@/constants/Tabs';
import { pullTokensFactory } from '../pullTokensFactory';

it.each(['legacy', 'dtcg'])('restores %s data and preserves themes', async (tokenFormat) => {
  const localTokenData = { tokenFormat, values: { base: [{ name: 'gap', value: 0 }] }, themes: [{ id: 'day' }] };
  const params = { localTokenData, activeTheme: { mode: 'day' } } as unknown as StartupMessage;
  const tokenState = { setTokenFormat: jest.fn(), setTokenData: jest.fn(), setEditProhibited: jest.fn() };
  const uiState = { setActiveTab: jest.fn() };
  await pullTokensFactory({ tokenState, uiState } as unknown as Dispatch, params)();
  expect(tokenState.setTokenFormat).toHaveBeenCalledWith(tokenFormat);
  expect(tokenState.setTokenData).toHaveBeenCalledWith({ ...localTokenData, activeTheme: params.activeTheme });
  expect(uiState.setActiveTab).toHaveBeenCalledWith(Tabs.TOKENS);
});

it('opens the start screen for a document without token sets', async () => {
  const uiState = { setActiveTab: jest.fn() };
  await pullTokensFactory({ uiState } as unknown as Dispatch, { localTokenData: null } as StartupMessage)();
  expect(uiState.setActiveTab).toHaveBeenCalledWith(Tabs.START);
});
