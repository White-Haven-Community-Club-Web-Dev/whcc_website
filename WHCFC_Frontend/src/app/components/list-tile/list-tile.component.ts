import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'list-tile',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  template: `
    <div
  class="flex items-start w-full h-full gap-3 bg-white rounded-2xl px-4 py-3 md:px-5 md:py-4 shadow-[0_16px_30px_rgba(15,23,42,0.10)]">
 @if(blok()?.leadingIcon?.filename){
    <div class="relative  min-w-12 min-h-12 h-12 w-12  rounded-2xl flex items-center justify-center overflow-hidden">
    <!-- The "Background Color" Blur Effect -->
    <img [src]="blok()?.leadingIcon?.filename" alt=""
      class="absolute h-12 w-12 scale-150 blur-md opacity-70 select-none pointer-events-none" aria-hidden="true"
      loading="lazy" decoding="async" />

    <!-- The Actual Crisp Foreground Image -->
    <img [src]="blok()?.leadingIcon?.filename" [alt]="blok()?.leadingIcon?.alt" class="relative h-1/2 w-1/2 z-10"
      loading="lazy" decoding="async" width="20" height="20" />
  </div>
 }
  <div class="h-full flex flex-col justify-center">
    <p [class]="'text-[11px] font-semibold text-gray-500 uppercase'">
      {{ blok()?.title }}
    </p>
   @if(blok()?.subtitle){
     <p class="mt-0.5 text-xs md:text-sm text-gray-800">
      {{ blok()?.subtitle }}
    </p>
   }
  </div>
</div>
  `,
})
export class ListTileComponent {
  blok = input<IListTileContent>();
}



interface IListTileContent {
  title: string;
  subtitle: string;
  leadingIcon: {
    filename: string;
    alt: string;
  }
}