import { useSelector } from 'react-redux';
import { storageTypeSelector } from '@/selectors';
import { StorageProviderType } from '@/constants/StorageProviderType';

// Themes are stored in the Figma document alongside the token sets.
export function useCanUseThemes() {
  return useSelector(storageTypeSelector).provider === StorageProviderType.LOCAL;
}
