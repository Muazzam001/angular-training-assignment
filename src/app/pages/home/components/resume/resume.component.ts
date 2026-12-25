
import { Component } from '@angular/core';
import { dataEducation, dataExperience, resumeProfile, resumeSkillGroups } from './data';

@Component({
    selector: 'app-resume',
    imports: [],
    templateUrl: './resume.component.html',
    styleUrl: './resume.component.scss'
})
export class ResumeComponent {
  readonly profile = resumeProfile;
  readonly skillGroups = resumeSkillGroups;
  readonly experienceData = dataExperience;
  readonly educationData = dataEducation;
}
