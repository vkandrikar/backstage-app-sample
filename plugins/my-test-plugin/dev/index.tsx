import { createDevApp } from '@backstage/dev-utils';
import { myTestPluginPlugin, MyTestPluginPage } from '../src/plugin';

createDevApp()
  .registerPlugin(myTestPluginPlugin)
  .addPage({
    element: <MyTestPluginPage />,
    title: 'Root Page',
    path: '/my-test-plugin',
  })
  .render();
