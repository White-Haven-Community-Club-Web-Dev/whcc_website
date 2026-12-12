import { Component, input } from '@angular/core';
import { SbBlokData, StoryblokComponent } from '@storyblok/angular';


interface IFooterContent {
  title: string;
  contact: string;
  address: string;
  email: string;
  fbLink: string;
  instaLink: string;
  orgLinks: SbBlokData[];
  programLinks: SbBlokData[];
}



@Component({
  selector: 'app-footer',
  template: `
 <footer class="bg-slate-900 mx-auto text-slate-100 py-20 mt-4">
  <div
    class="flex gap-10 flex-col md:flex-row px-4 md:px-6 lg:px-8 xl:px-0 max-w-6xl mx-auto border-b-2 border-b-slate-800 pb-10 mb-5">
    <img src="assets/team_logo_no_bg.png" class="hidden md:block w-56 me-48" />
    <div class="">
      <h3 class="font-title text-2xl font-bold mb-5"> {{this.blok().title}} </h3>

      <div class="flex flex-col md:flex-row gap-5 md:gap-20">
        <div>
          <h4 class="uppercase text-sm font-title text-slate-400 font-bold tracking-widest mb-3">Connect With Us</h4>
          <div class="flex gap-1 my-3 items-center">
            <img src="assets/Email Icon.svg" class="shrink-0 h-[14px] w-[14px] " />
            <a [href]="'mailto:'+this.blok().email" class=" tracking-wider text-sm font-semibold text-gray-400">{{this.blok().email}}</a>
          </div>
          <div class="flex gap-1 my-3 items-center">
            <img src="assets/Profile Icon.svg" class="shrink-0 h-[14px] w-[14px]" />
            <a [href]="'mailto:'+this.blok().contact" class=" tracking-wider text-sm font-semibold text-gray-400">{{this.blok().contact}}</a>
          </div>
          <div class="flex gap-1 my-3 items-center">
            <img src="assets/Location Icon.svg" class="shrink-0 h-[14px] w-[14px]" />
            <p class="tracking-wider text-sm font-semibold text-gray-400">{{this.blok().address}}</p>
          </div>
        </div>
        <div class="flex flex-col">
          <h4 class="uppercase text-sm font-title text-slate-400 font-bold tracking-widest mb-3">About Us</h4>
         @for (item of blok().orgLinks; track $index) {
              <sb-component [sbBlok]="item" />
         }
        </div>
        <div class="flex flex-col">
          <h4 class="uppercase text-sm font-title text-slate-400 font-bold tracking-widest mb-3">Programs and Events</h4>
            @for (item of blok().programLinks; track $index) {
              <sb-component [sbBlok]="item" />
         }
        </div>
      </div>

    </div>

  </div>
  <div class="flex justify-between items-center px-4 md:px-6 lg:px-8 xl:px-0 max-w-6xl mx-auto">
    <p class="font-title text-xs md:text-sm text-slate-500">{{copyright}}</p>
    <div class="flex gap-3 md:justify-start">
      <a [href]="blok().fbLink" target="_blank" rel="noopener noreferrer">
        <div class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-900">
          <img loading="lazy" decoding="async" width="20" height="20" class="h-5 w-5" src="assets/Facebook Icon.svg"
            alt="fb">
        </div>
      </a>

      <a [href]="blok().instaLink" target="_blank" rel="noopener noreferrer">
        <div class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-900">
          <img loading="lazy" decoding="async" width="20" height="20" class="h-5 w-5" src="assets/Instagram Icon.svg"
            alt="fb">
        </div>
      </a>

      <a [href]="'mailto:'+blok().email">
        <div class="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-900">
          <img loading="lazy" decoding="async" width="20" height="20" class="h-5 w-5" src="assets/Email Icon.svg"
            alt="fb">
        </div>
      </a>
    </div>
  </div>
</footer>
  `,
  imports: [StoryblokComponent]
})
export class FooterComponent {
  readonly blok = input.required<IFooterContent>();
  copyright: string = '';
  ngOnInit() {
    this.copyright = ` © ${new Date().getFullYear()} ${this.blok().title} `;
  }
}
