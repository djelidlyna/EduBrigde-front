import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/administration/app.module';


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch((err) => console.error(err));
