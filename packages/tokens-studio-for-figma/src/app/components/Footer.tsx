import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Button, IconButton } from '@tokens-studio/ui';
import { WarningTriangleSolid } from 'iconoir-react';
import pjs from '../../../package.json';
import Box from './Box';
import Stack from './Stack';
import {
  storageTypeSelector,
  tokensSizeSelector,
  themesSizeSelector,
} from '@/selectors';
import DocsIcon from '@/icons/docs.svg';
import FeedbackIcon from '@/icons/feedback.svg';
import { StorageProviderType } from '@/constants/StorageProviderType';
import { docUrls } from '@/constants/docUrls';
import { useStorageSizeWarning } from '../hooks/useStorageSizeWarning';

export default function Footer() {
  const storageType = useSelector(storageTypeSelector);
  const tokensSize = useSelector(tokensSizeSelector);
  const themesSize = useSelector(themesSizeSelector);
  const { t } = useTranslation(['footer', 'licence']);
  const handleBadgeClick = useStorageSizeWarning();

  return (
    <Box
      css={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        padding: '$3',
        borderTop: '1px solid $borderMuted',
        overflow: 'hidden',
        gap: '$2',
      }}
    >
      <Stack direction="row" align="center" gap={2} css={{ overflow: 'hidden' }}>
        {storageType.provider === StorageProviderType.LOCAL && (tokensSize > 100 || themesSize > 100) && (
          <Button
            icon={<WarningTriangleSolid />}
            size="small"
            variant="invisible"
            onClick={handleBadgeClick}
          >
            {`${tokensSize > 100 ? tokensSize : themesSize} KB`}
          </Button>
        )}
      </Stack>
      <Stack direction="row" gap={4} align="center">
        <Box css={{ color: '$fgMuted', fontSize: '$xsmall', flexShrink: 0 }}>
          <a href="https://tokens.studio/changelog" target="_blank" rel="noreferrer" style={{ whiteSpace: 'nowrap' }}>{`V ${pjs.version}`}</a>
        </Box>
        <Stack direction="row" gap={1}>
          <IconButton
            as="a"
            href={docUrls.root}
            icon={<DocsIcon />}
            variant="invisible"
            size="small"
            tooltip={t('docs') as string}
            target="_blank"
          />
          <IconButton
            as="a"
            href="https://tokensstudio.featurebase.app/?b=65971b8c143e3c7207d29602"
            icon={<FeedbackIcon />}
            variant="invisible"
            size="small"
            tooltip={t('feedback') as string}
            target="_blank"
          />
        </Stack>
      </Stack>
    </Box>
  );
}
