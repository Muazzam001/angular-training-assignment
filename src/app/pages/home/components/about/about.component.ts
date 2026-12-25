import { PercentPipe } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { dataDetail, dataInfo, dataSkills } from './data';

@Component({
    selector: 'app-about',
    imports: [PercentPipe],
    templateUrl: './about.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about.component.scss'
})
export class AboutComponent {
  infoData: any[] = dataInfo;
  skillsData: any[] = dataSkills;
  detailData: any[] = dataDetail;
}
