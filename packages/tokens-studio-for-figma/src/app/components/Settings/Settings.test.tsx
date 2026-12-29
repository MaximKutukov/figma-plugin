import React from 'react';
import Settings from './Settings';
import {
  render, resetStore,
} from '../../../../tests/config/setupTest';
import { store } from '../../store';

describe('Settings Component', () => {
  beforeEach(() => {
    resetStore();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    render(<Settings />);
  });

  it('does not offer subscriptions or provider setup', () => {
    store.dispatch.uiState.setOnboardingExplainerSyncProviders(true);
    const view = render(<Settings />);
    expect(view.queryByText('Subscription')).toBeNull();
    expect(view.queryByTestId('reset-onboarding')).toBeNull();
  });
});
