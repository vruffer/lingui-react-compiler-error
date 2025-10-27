import { useLingui } from '@lingui/react/macro';

export function App() {
  const { t } = useLingui();

  return <p>{t`hello`}</p>;
}
