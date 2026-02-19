import { Component } from '@angular/core';
import { VerglasungComponent } from '../verglasung-component/verglasung-component';

@Component({
  selector: 'app-home-page',
  imports: [VerglasungComponent],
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
