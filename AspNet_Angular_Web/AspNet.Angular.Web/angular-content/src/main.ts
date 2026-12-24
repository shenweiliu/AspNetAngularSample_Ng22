import { Type, reflectComponentType } from '@angular/core';
import { createApplication, bootstrapApplication } from '@angular/platform-browser';
import { WebMainComponent } from './app/web/web-main.component';
import { MdpMainComponent } from './app/mdp/mdp-main.component';
import { appConfig } from './app/app.config';

//This static way is not working.
// bootstrapApplication(WebMainComponent, appConfig)
//     .then((appRef) => {
//         // Manually bootstrap additional standalone components into the same app
//         appRef.bootstrap(MdpMainComponent);
//     })
//     .catch((err) => console.error(err));

const bootstrapComponents: Type<unknown>[] = [
    WebMainComponent,
    MdpMainComponent,
];


(async () => {
    try {
        // 1. Initialize the application using appConfig
        const appRef = await createApplication(appConfig);        

        // 2. Dynamically bootstrap whichever root selector exists in index.html
        for (const component of bootstrapComponents) {
            const mirror = reflectComponentType(component);

            if (mirror?.selector && document.querySelector(mirror.selector)) {
                appRef.bootstrap(component);
            }
        }
    } catch (err) {
        console.error(err);
    }
})();
