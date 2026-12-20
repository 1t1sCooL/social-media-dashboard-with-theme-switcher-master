import '@angular/platform-server/init';

import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';

import { App } from './app/app';
import { serverConfig } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, serverConfig, context);

const render = (url: string, document: string): Promise<string> =>
  renderApplication(bootstrap, { document, url });

export default render;
