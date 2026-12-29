import React from 'react';
import { render, resetStore } from '../../../tests/config/setupTest';
import { store } from '../store';
import Footer from './Footer';
import pjs from '../../../package.json';
import { StorageProviderType } from '@/constants/StorageProviderType';

describe('Footer', () => {
  beforeEach(() => {
    resetStore();
  });

  it('displays current version number', () => {
    const { getByText } = render(<Footer />, { store });
    expect(getByText(`V ${pjs.version}`)).toBeInTheDocument();
  });

  it('does not offer remote synchronization', () => {
    store.dispatch.uiState.setLocalApiState({ provider: StorageProviderType.GITHUB, branch: 'test-branch' });
    const view = render(<Footer />, { store });
    expect(view.queryByText('test-branch')).toBeNull();
    expect(view.queryByTestId('footer-push-button')).toBeNull();
    expect(view.queryByTestId('footer-pull-button')).toBeNull();
  });
});
