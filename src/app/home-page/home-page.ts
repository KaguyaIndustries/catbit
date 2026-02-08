import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  personaName: string[] = ["Kaguya", "Lucy",]
  personaNameIndexNumber: number = 0

  togglePersonaName(indexNumber: number) : void {
    this.personaNameIndexNumber = indexNumber
  }

}
