import { ActivatedRouteSnapshot, Router, RouterModule, Routes } from '@angular/router';
import { inject, NgModule } from '@angular/core';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { StoryblokService } from '@storyblok/angular';
import { environment } from '../environments/environment';

export const routes: Routes = [
  { path: "not-found", component: NotFoundComponent },
  {
    path: '**', loadComponent: () => import("./pages/page/page.component").then(p => p.PageComponent),
    resolve: {
      story: async (route: ActivatedRouteSnapshot) => {
        const router = inject(Router);
        try {
          const slug = route.url.map((s) => s.path).join('/') || 'home';
          
          if (environment.sbVersion === "published" && (slug.includes('header') || slug.includes('footer'))) throw new Error("not found");

          const client = inject(StoryblokService).getClient();
          const { data, error } = await client.stories.get(slug, {
            query: {
              version: environment.sbVersion as any,
              resolve_relations: 'page.header,page.footer'
            },
          });
          if (error) throw error;
          let story = data?.story;
          if (story && story?.content?.component === "page") {
            story.content['header'] = (story.content['header'] as any)[0].content
            story.content['footer'] = (story.content['footer'] as any)[0].content
          }


          return story
        } catch (error) {
          router.navigateByUrl("not-found")
          throw error
        }
      }
    },

  },
];

