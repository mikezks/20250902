import { Component } from '@angular/core';


@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Modern Angular: Architecture</h2>
      </div>

      <div class="card-body">
        <ul>
          <li>Micro Frontends</li>
          <li>Domain-driven Design</li>
          <li>Signals</li>
          <li>Enterprise State Management</li>
          <li>... and much more!</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    code {
      color: blue;
    }
  `]
})
export class HomeComponent {
}
