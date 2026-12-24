import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { jaxcRoutes } from './mdp/mdp-routes';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
//import { importProvidersFrom } from '@angular/core';

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }), 
        provideRouter([...jaxcRoutes, ...routes]),
        provideHttpClient(withInterceptorsFromDi())
        //importProvidersFrom([]) //No need when setting root scope in service classes.
    ]
};
