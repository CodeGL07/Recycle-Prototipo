import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RecycleComponent } from './recycle/recycle'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RecycleComponent], // <-- Removido o RouterOutlet daqui
  templateUrl: './app.html', 
  styleUrl: './app.css'      
})
export class AppComponent { 
  title = 'recyclesite';
}