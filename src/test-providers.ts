import { Provider } from '@angular/core';
import { MINSK_CHAPTER } from './app/data/scenarios/minsk-1941/chapter';
import { CURRENT_CHAPTER } from './app/ui/chapters/current-chapter';

/**
 * Providers every unit test starts with (the `providersFile` of the test target in angular.json).
 * The application is given its chapter by src/main.ts; tests get the first chapter unless they
 * override it.
 */
const providers: Provider[] = [{ provide: CURRENT_CHAPTER, useValue: MINSK_CHAPTER }];

export default providers;
