import { INTERNAL_THEMES_NO_GROUP } from '../../../../constants/InternalTokenGroup';
import type { StartupMessage } from '@/types/AsyncMessages';
import type { Dispatch } from '@/app/store';
import { Tabs } from '@/constants/Tabs';
import { hasTokenValues } from '@/utils/hasTokenValues';

export function pullTokensFactory(dispatch: Dispatch, params: StartupMessage) {
  return async () => {
    const { localTokenData } = params;
    if (localTokenData) {
      const activeTheme = typeof params.activeTheme === 'string'
        ? { [INTERNAL_THEMES_NO_GROUP]: params.activeTheme }
        : params.activeTheme;
      if (localTokenData.tokenFormat) dispatch.tokenState.setTokenFormat(localTokenData.tokenFormat);
      dispatch.tokenState.setTokenData({ ...localTokenData, activeTheme });
      dispatch.tokenState.setEditProhibited(false);
    }
    dispatch.uiState.setActiveTab(localTokenData && hasTokenValues(localTokenData.values) ? Tabs.TOKENS : Tabs.START);
  };
}
