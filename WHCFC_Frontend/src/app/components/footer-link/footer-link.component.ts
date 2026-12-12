import { Component, input } from '@angular/core';

interface IFooterLink {
  title: string;
  link: { linktype: "url" | "story", cached_url: string, anchor?: string }
}


@Component({
  imports: [],
  selector: 'footer-link',
  template: `
    <a [href]="blok().link.cached_url" class=" font-semibold text-gray-400 text-sm">{{blok().title}}</a>
  `,
})
export class FooterLinkComponent {
  readonly blok = input.required<IFooterLink>();
}
