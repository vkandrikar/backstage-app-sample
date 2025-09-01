import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const myTestPluginPlugin = createPlugin({
  id: 'my-test-plugin',
  routes: {
    root: rootRouteRef,
  },
});

export const MyTestPluginPage = myTestPluginPlugin.provide(
  createRoutableExtension({
    name: 'MyTestPluginPage',
    component: () =>
      import('./components/ExampleComponent').then(m => m.ExampleComponent),
    mountPoint: rootRouteRef,
  }),
);
