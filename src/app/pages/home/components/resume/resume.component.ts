
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { dataEducation, dataExperience } from './data';

@Component({
    selector: 'app-resume',
    imports: [],
    templateUrl: './resume.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './resume.component.scss'
})
export class ResumeComponent {
  experienceData: any[] = dataExperience;
  educationData: any[] = dataEducation;
}
