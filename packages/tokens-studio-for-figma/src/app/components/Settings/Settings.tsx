import React from 'react';
import { Box, Heading, Stack } from '@tokens-studio/ui';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from '../LanguageSelector';
import RemConfiguration from '../RemConfiguration';
function Settings() {
  const { t } = useTranslation(['settings']);
  return (
    <Box className="content scroll-container">
      <Stack direction="column" gap={4} css={{ padding: '$3 0' }}>
        <Stack direction="column" align="start" gap={4} css={{ padding: '0 $4' }}>
          <Heading size="medium">{t('settings')}</Heading>
          <Stack
            direction="column"
            css={{
              border: '1px solid $borderSubtle',
              borderRadius: '$medium',
              padding: '$4',
              width: '100%',
            }}
          >
            <LanguageSelector />
          </Stack>
          <Stack
            direction="column"
            gap={4}
            css={{
              border: '1px solid $borderSubtle',
              borderRadius: '$medium',
              padding: '$4',
              width: '100%',
            }}
          >
            <RemConfiguration />
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Settings;
