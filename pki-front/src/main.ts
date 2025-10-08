import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { KeycloakService } from './app/services/keycloak.service';

platformBrowserDynamic().bootstrapModule(AppModule)
  .then(moduleRef => {
    const keycloakService = moduleRef.injector.get(KeycloakService);
    return keycloakService.init();
  })
  .then(() => {
    console.log('Keycloak initialized');
  })
  .catch(err => console.error('Keycloak initialization failed', err));
