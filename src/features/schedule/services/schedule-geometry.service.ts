import { Injectable } from "@angular/core";
import { END_HOUR, HOUR_H, START_HOUR } from "../const/schedule-const";
import { snapToStep, STEP_MIN, toHHmm, toMin } from "../utils/schedule-date.utils";
import { min } from "rxjs";
import { DEFAULT_SCROLL_TIME } from "@angular/cdk/scrolling";

@Injectable({providedIn:'root'})

export class ScheduleGeometryService {

    private readonly originMin = START_HOUR * 60;
    private readonly maxMin = END_HOUR * 60;

    topOf(time:string)  :number{
        return ((toMin(time)  - this.originMin) /60 ) * HOUR_H
    }

   heightOf(start: string, end: string): number {
    const minutes = toMin(end) - toMin(start);
    return Math.max(0, (minutes / 60) * HOUR_H);
  }

    timeFromY(y:number):string{
        const minutes = snapToStep((y / HOUR_H) * 60)
        return toHHmm(this.clamp(this.originMin + minutes))
    }

    defaultEnd (start:string):string{
        return toHHmm(Math.min(toMin(start) + DEFAULT_SCROLL_TIME, this.maxMin))
    }

    private clamp(min:number):number{
        return Math.min(Math.max(min,this.originMin), this.maxMin - STEP_MIN)

    }
}