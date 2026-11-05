export interface CommandGeneratorOptions {
  projectName?: string;
  selectedCommandType: string;
  selectedPackageManager: string;
  selectedFront: string;
  selectedNativeFront?: string;
  selectedBack: string;
  selectedApi: string;
  selectedDb: string;
  selectedOrm: string;
  selectedAuth: string;
  selectedTools: string;
  selectedPayments: string;
  selectedEmail: string;
  selectedTesting?: string;
  withDocker: boolean;
  withCi: boolean;
}

export function generateCliCommand(options: CommandGeneratorOptions): string {
  const {
    projectName,
    selectedCommandType,
    selectedPackageManager,
    selectedFront,
    selectedNativeFront = 'none',
    selectedBack,
    selectedApi,
    selectedDb,
    selectedOrm,
    selectedAuth,
    selectedTools,
    selectedPayments,
    selectedEmail,
    selectedTesting,
    withDocker,
    withCi
  } = options;

  let cmd = '';
  const name = projectName || 'my-koko-app';

  if (selectedCommandType === 'wrapper') {
    if (selectedPackageManager === 'npm') {
      cmd = `npx koko-app init ${name}`;
    } else if (selectedPackageManager === 'bun') {
      cmd = `bunx koko-app init ${name}`;
    } else if (selectedPackageManager === 'yarn') {
      cmd = `yarn dlx koko-app init ${name}`;
    } else { // pnpm or default
      cmd = `pnpm dlx koko-app init ${name}`;
    }
  } else if (selectedCommandType === 'binary') {
    cmd = `koko init ${name}`;
  } else { // 'go'
    cmd = `go run github.com/BlasVernazza06/koko-cli@latest init ${name}`;
  }

  // Resolve frontend flag value (koko-cli: nextjs, react, nuxt, svelte, astro, native, none)
  let frontVal = selectedFront;
  if (frontVal === 'next') frontVal = 'nextjs';
  else if (frontVal === 'tanstack-router' || frontVal === 'tanstack-start' || frontVal === 'react-router') frontVal = 'react';
  if (selectedFront === 'none' && selectedNativeFront !== 'none') {
    frontVal = 'native';
  }

  if (frontVal !== 'none' && frontVal !== '') {
    cmd += ` --frontend ${frontVal}`;
  }

  // Resolve backend flag value (koko-cli: express, hono, fastapi, go_chi, spring_boot, nestjs, self, none)
  if (selectedBack !== 'none' && selectedBack !== '') {
    let backVal = selectedBack;
    if (backVal === 'spring') backVal = 'spring_boot';
    else if (backVal === 'go') backVal = 'go_chi';
    cmd += ` --backend ${backVal}`;
  }

  if (selectedApi !== 'none' && selectedApi !== '') {
    cmd += ` --api ${selectedApi}`;
  }

  if (selectedPackageManager !== 'none' && selectedPackageManager !== '') {
    cmd += ` --package-manager ${selectedPackageManager}`;
  }

  if (selectedDb !== 'none' && selectedDb !== '') {
    cmd += ` --database ${selectedDb}`;
  }

  if (selectedOrm !== 'none' && selectedOrm !== '') {
    cmd += ` --orm ${selectedOrm}`;
  }

  if (selectedAuth !== 'none' && selectedAuth !== '') {
    let authVal = selectedAuth;
    if (authVal === 'authjs') authVal = 'next-auth';
    cmd += ` --auth ${authVal}`;
  }

  if (selectedTesting && selectedTesting !== 'none') {
    cmd += ` --testing ${selectedTesting}`;
  }

  // Collect all addons into single --addons flag supported by koko-cli
  const addonsList: string[] = [];
  if (selectedTools && selectedTools !== 'none') {
    const toolIds = selectedTools.split(',').map(s => s.trim()).filter(Boolean);
    for (const t of toolIds) {
      if (['shadcn', 'lucide', 'svgl', 'motion', 'zod'].includes(t) && !addonsList.includes(t)) {
        addonsList.push(t);
      }
    }
  }
  if (selectedPayments !== 'none' && ['stripe', 'polar'].includes(selectedPayments) && !addonsList.includes(selectedPayments)) {
    addonsList.push(selectedPayments);
  }
  if (selectedEmail !== 'none' && ['resend', 'brevo'].includes(selectedEmail) && !addonsList.includes(selectedEmail)) {
    addonsList.push(selectedEmail);
  }
  if (withDocker && !addonsList.includes('docker')) {
    addonsList.push('docker');
  }
  if (withCi && !addonsList.includes('github_actions')) {
    addonsList.push('github_actions');
  }

  if (addonsList.length > 0) {
    cmd += ` --addons ${addonsList.join(',')}`;
  }

  return cmd;
}
