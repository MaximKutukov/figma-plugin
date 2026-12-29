import type { Dispatch } from '@/app/store';
import type { StartupMessage } from '@/types/AsyncMessages';

export function savePluginDataFactory(dispatch: Dispatch, params: StartupMessage) {
  return async () => {
    const {
      width, height, showEmptyGroups, ...rest
    } = params.settings;
    const settings = {
      uiWindow: {
        width,
        height,
        isMinimized: false,
      },
      ...rest,
    };
    dispatch.uiState.setLastOpened(params.lastOpened);
    dispatch.uiState.setOnboardingExplainerSets(params.onboardingExplainer.sets);
    dispatch.uiState.setOnboardingExplainerExportSets(params.onboardingExplainer.exportSets);
    dispatch.uiState.setOnboardingExplainerInspect(params.onboardingExplainer.inspect);
    dispatch.settings.setUISettings(settings);

    // Store the selected export themes in the UI state
    if (params.selectedExportThemes) {
      dispatch.uiState.setSelectedExportThemes(params.selectedExportThemes);
    }
  };
}
