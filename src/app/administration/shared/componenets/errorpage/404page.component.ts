import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-404page',
  imports: [],
  template: `<p>404page works!</p>`,
  styleUrl: './404page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class errorPageComponent { }

