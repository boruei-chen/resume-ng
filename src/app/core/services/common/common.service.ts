import { Injectable } from '@angular/core';
import moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  calculateDuration (startDate: string, endDate: string | null) {
    const start = (startDate ? moment(startDate, 'YYYY/MM') : moment()).startOf('month');
    const end = (endDate ? moment(endDate, 'YYYY/MM') : moment()).startOf('month');
    const diff = end.diff(start, 'months') + 1;
    const years = Math.floor(diff / 12);
    const months = diff % 12;
    return `${years} 年 ${months} 個月`;
  }
}
