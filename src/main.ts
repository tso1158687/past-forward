import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { loadChapter } from './app/data/chapters/chapters';
import { chapterIdFromSearch, CURRENT_CHAPTER } from './app/ui/chapters/current-chapter';

// The chapter is fetched first: everything on screen depends on it, and it is the only chapter
// this page will show.
loadChapter(chapterIdFromSearch(location.search))
  .then((chapter) =>
    bootstrapApplication(App, {
      ...appConfig,
      providers: [...appConfig.providers, { provide: CURRENT_CHAPTER, useValue: chapter }],
    }),
  )
  .catch((err) => console.error(err));
