import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-dygraph-chart',
  templateUrl: './dygraph-chart.html',
  styleUrls: ['./dygraph-chart.scss']
})
export class DygraphChart implements AfterViewInit, OnDestroy {
  @ViewChild('chart1', { static: true }) chart1Container!: ElementRef;
  @ViewChild('chart2', { static: true }) chart2Container!: ElementRef;

  private chart1: any;
  private chart2: any;
  private intervalId: any;

  async ngAfterViewInit(): Promise<void> {
    if (typeof window !== 'undefined') {
      const { default: Dygraph } = await import('dygraphs');

      // Initialize Chart 1
      this.chart1 = new Dygraph(this.chart1Container.nativeElement, this.generateChart1Data(), {
        title: 'Chart 1 (5 Plots)',
        xlabel: 'X',
        ylabel: 'Values',
        legend: 'always',
        animatedZooms: true
      });

      // Initialize Chart 2
      this.chart2 = new Dygraph(this.chart2Container.nativeElement, this.generateChart2Data(), {
        title: 'Chart 2 (3 Plots)',
        xlabel: 'X',
        ylabel: 'Values',
        legend: 'always',
        animatedZooms: true
      });

      // Refresh both charts every second
      this.intervalId = setInterval(() => {
        this.chart1.updateOptions({ file: this.generateChart1Data() });
        this.chart2.updateOptions({ file: this.generateChart2Data() });
      }, 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // ----------------- Chart 1 Data -----------------
  private generateChart1Data(): any[] {
    const data: any[] = [];
    const nPointsBig = 17000;
    const nPointsSmall = 250;

    // Generate 2 big series with 17000 points
    let bigSeries1: number[] = [];
    let bigSeries2: number[] = [];
    for (let i = 0; i < nPointsBig; i++) {
      bigSeries1.push(Math.random() * 10);
      bigSeries2.push(Math.random() * 10);
    }

    // Generate 3 smaller series with 250 points
    let smallSeries1: number[] = [];
    let smallSeries2: number[] = [];
    let smallSeries3: number[] = [];
    for (let i = 0; i < nPointsSmall; i++) {
      smallSeries1.push(Math.random() * 10);
      smallSeries2.push(Math.random() * 10);
      smallSeries3.push(Math.random() * 10);
    }

    // Merge into one dataset with "x" as index
    const maxLen = Math.max(nPointsBig, nPointsSmall);
    for (let i = 0; i < maxLen; i++) {
      data.push([
        i, 
        bigSeries1[i] ?? null,
        bigSeries2[i] ?? null,
        smallSeries1[i] ?? null,
        smallSeries2[i] ?? null,
        smallSeries3[i] ?? null
      ]);
    }

    return data;
  }

  // ----------------- Chart 2 Data -----------------
  private generateChart2Data(): any[] {
    const data: any[] = [];
    const nPoints = 250;

    let s1: number[] = [];
    let s2: number[] = [];
    let s3: number[] = [];

    for (let i = 0; i < nPoints; i++) {
      s1.push(Math.random() * 5);
      s2.push(Math.random() * 5);
      s3.push(Math.random() * 5);
    }

    for (let i = 0; i < nPoints; i++) {
      data.push([i, s1[i], s2[i], s3[i]]);
    }

    return data;
  }
}
