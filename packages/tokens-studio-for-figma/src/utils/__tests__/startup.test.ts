import { mockRootGetSharedPluginData, mockRootSetSharedPluginData } from '../../../tests/__mocks__/figmaMock';
import { StorageProviderType } from '@/constants/StorageProviderType';
import { startup } from '../plugin';
import { TokenTypes } from '@/constants/TokenTypes';

describe('startup', () => {
  it('should work for an empty document', async () => {
    const result = await startup();
    expect(result).toEqual({
      settings: {},
      activeTheme: {},
      lastOpened: 0,
      onboardingExplainer: {
        exportSets: true,
        inspect: true,
        sets: true,
        syncProviders: true,
      },
      storageType: { provider: 'local' },
      localApiProviders: [],
      licenseKey: null,
      initialLoad: false,
      localTokenData: null,
      user: null,
      authData: null,
      oauthTokens: null,
      usedEmail: null,
      selectedExportThemes: [],
      activeOrganizationId: null,
    });
  });

  it('should work with token values', async () => {
    mockRootGetSharedPluginData.mockImplementation((namespace: string, key: string) => {
      if (key === 'values') {
        return JSON.stringify({
          global: [
            {
              type: TokenTypes.COLOR,
              name: '#ff0000',
              value: '#ff0000',
            },
          ],
        });
      }

      return '';
    });

    const result = await startup();
    expect(result).toEqual({
      settings: {},
      activeTheme: {},
      lastOpened: 0,
      onboardingExplainer: {
        exportSets: true,
        inspect: true,
        sets: true,
        syncProviders: true,
      },
      storageType: { provider: 'local' },
      localApiProviders: [],
      licenseKey: null,
      initialLoad: false,
      localTokenData: {
        activeTheme: {},
        checkForChanges: false,
        collapsedTokenSets: null,
        themes: [],
        tokenFormat: null,
        updatedAt: '',
        usedTokenSet: null,
        version: '',
        values: {
          global: [
            {
              type: TokenTypes.COLOR,
              name: '#ff0000',
              value: '#ff0000',
            },
          ],
        },
      },
      user: null,
      authData: null,
      oauthTokens: null,
      usedEmail: null,
      selectedExportThemes: [],
      activeOrganizationId: null,
    });
  });
});

it('refuses remote documents without writing to them', async () => {
  mockRootSetSharedPluginData.mockClear();
  mockRootGetSharedPluginData.mockImplementation((namespace: string, key: string) => (
    key === 'storageType' ? JSON.stringify({ provider: StorageProviderType.GITHUB }) : ''
  ));
  await expect(startup()).rejects.toThrow('Remote storage detected');
  expect(mockRootSetSharedPluginData).not.toHaveBeenCalled();
});
