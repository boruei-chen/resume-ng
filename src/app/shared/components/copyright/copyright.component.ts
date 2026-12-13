import { Component, ChangeDetectionStrategy } from '@angular/core';
import moment from 'moment';

@Component({
  selector: 'app-copyright',
  templateUrl: './copyright.component.html',
  styleUrls: ['./copyright.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CopyrightComponent {
  year: number = moment().year();
  owner: string = 'BO-RUEI CHEN';
}
