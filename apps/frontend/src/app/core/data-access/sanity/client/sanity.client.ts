import { createClient, type SanityClient } from '@sanity/client';

import { environment } from '../../../../../environments/environment';

let projectIdOverride: string | null | undefined;

export function setSanityProjectIdOverride(value: string | null | undefined): void {
  projectIdOverride = value;
}

function resolveProjectId(): string {
  return (projectIdOverride ?? environment.sanity.projectId).trim();
}

export function isSanityConfigured(): boolean {
  const id = resolveProjectId();
  return Boolean(id && id !== 'seu-project-id');
}

let clientFactoryOverride: (() => SanityClient) | undefined;

export function setSanityClientFactoryOverride(factory: (() => SanityClient) | undefined): void {
  clientFactoryOverride = factory;
}

export function createSanityClient(): SanityClient {
  if (clientFactoryOverride) {
    return clientFactoryOverride();
  }
  return createClient({
    projectId: resolveProjectId(),
    dataset: environment.sanity.dataset,
    apiVersion: environment.sanity.apiVersion,
    useCdn: environment.sanity.useCdn,
  });
}