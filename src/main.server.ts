import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';
import { provideServerRendering } from '@angular/platform-server';
import { ApplicationRef } from '@angular/core';

// SSR bootstrap function (Angular calls this with the correct context)
export default function bootstrap(context: unknown): Promise<ApplicationRef> {
  return bootstrapApplication(App, {
    providers: [
      provideServerRendering(),
      ...config.providers,  // spread your providers here
    ],
  }, context as any); // 👈 pass context as the 3rd argument
}
