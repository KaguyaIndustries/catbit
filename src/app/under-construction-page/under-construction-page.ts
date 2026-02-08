import { Component } from '@angular/core';

@Component({
  selector: 'app-under-construction-page',
  imports: [],
  templateUrl: './under-construction-page.html',
  styleUrl: './under-construction-page.css',
})
export class UnderConstructionPage {
  windowClose: boolean = false

  closeWindow():void {
    this.windowClose = true
  }
}
