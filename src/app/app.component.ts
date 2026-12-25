import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AboutComponent } from './pages/about/about.component';
import { BgLinesComponent } from './shared/components/bg-lines/bg-lines.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NavbarComponent, BgLinesComponent, HomeComponent, AboutComponent],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'My Profile';
}
