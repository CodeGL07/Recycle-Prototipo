import { Component } from '@angular/core';
import { RecycleComponent } from './recycle/recycle';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RecycleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'ReCycle';
}