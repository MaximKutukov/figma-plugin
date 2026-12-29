import { InitialLoadProperty } from '@/figmaStorage';
import { StorageProviderType } from '@/constants/StorageProviderType';
import { getActiveTheme } from '@/utils/getActiveTheme';
import { getSelectedExportThemes } from '@/utils/getSelectedExportThemes';
import { getVariableExportSettings } from '@/utils/getVariableExportSettings';
import getLastOpened from '@/utils/getLastOpened';
import getOnboardingExplainer from '@/utils/getOnboardingExplainer';
import { getUsedTokenSet } from '@/utils/getUsedTokenSet';
import { getUISettings } from '@/utils/uiSettings';
import { getSavedStorageType, getTokenData } from '../../plugin/node';

export async function startup() {
  const storageType = await getSavedStorageType();
  if (storageType.provider !== StorageProviderType.LOCAL) {
    throw new Error('Remote storage detected. Import a JSON export into a separate local file.');
  }
  // on startup we need to fetch all the locally available data so we can bootstrap our UI
  const [
    settings,
    usedTokenSet,
    activeTheme,
    lastOpened,
    onboardingExplainer,
    initialLoad,
    localTokenData,
    variableExportSettings,
    selectedExportThemes,
  ] = await Promise.all([
    getUISettings(false),
    getUsedTokenSet(),
    getActiveTheme(),
    getLastOpened(),
    getOnboardingExplainer(),
    InitialLoadProperty.read(),
    getTokenData(),
    getVariableExportSettings(),
    getSelectedExportThemes(),
  ]);
  // If we have saved variable export settings, apply them to the settings
  let finalSettings = settings;
  if (variableExportSettings && Object.keys(variableExportSettings).length > 0) {
    finalSettings = {
      ...settings,
      ...variableExportSettings,
    };
  }

  return {
    settings: finalSettings,
    activeTheme,
    lastOpened,
    onboardingExplainer,
    storageType,
    localApiProviders: [],
    licenseKey: null,
    initialLoad: initialLoad ?? false,
    localTokenData: localTokenData ? {
      ...localTokenData,
      usedTokenSet,
    } : null,
    user: null,
    authData: null,
    oauthTokens: null,
    usedEmail: null,
    selectedExportThemes,
    activeOrganizationId: null,
  };
}
