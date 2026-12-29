import {
  useMemo,
} from 'react';
import { useDispatch } from 'react-redux';
import { StartupMessage } from '@/types/AsyncMessages';
import { useProcess } from '@/hooks';
import { ApplicationInitSteps } from './ApplicationInitSteps';
import { Dispatch } from '@/app/store';
import {
  savePluginDataFactory, saveStorageInformationFactory, pullTokensFactory,
} from './startupProcessSteps';
import useStorage from '@/app/store/useStorage';

export function useStartupProcess(params: StartupMessage) {
  const dispatch = useDispatch<Dispatch>();
  const useStorageResult = useStorage();

  const startupProcess = useProcess<ApplicationInitSteps>(useMemo(() => ([
    {
      key: ApplicationInitSteps.SAVE_PLUGIN_DATA,
      fn: savePluginDataFactory(dispatch, params),
    },
    {
      key: ApplicationInitSteps.SAVE_STORAGE_INFORMATION,
      fn: saveStorageInformationFactory(dispatch, params, useStorageResult),
    },
    {
      key: ApplicationInitSteps.PULL_TOKENS,
      fn: pullTokensFactory(dispatch, params),
    },
  // disabling as we don't want some of those deps to trigger the process
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ]), [params]));

  return startupProcess;
}
