import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/core/config/app.config';
import { RootPage } from './app/core/pages/root-page/root-page';

bootstrapApplication(RootPage, appConfig)
  .catch((err) => console.error(err));
