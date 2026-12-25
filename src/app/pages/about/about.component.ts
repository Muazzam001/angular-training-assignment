import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestComponent } from '../../shared/components/test/test.component';

@Component({
    selector: 'app-about',
    imports: [TestComponent],
    templateUrl: './about.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about.component.scss'
})
export class AboutComponent {

}
