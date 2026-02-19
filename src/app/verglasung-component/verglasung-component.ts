import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

interface Glass {
  name: string,
  width: number,
  height: number,
  xPos: number,
  yPos: number,
  zPos: number,
  content: string,
  isMinimized: boolean,
  isFullscreen: boolean
}

@Component({
  selector: 'app-verglasung-component',
  imports: [FormsModule],
  templateUrl: './verglasung-component.html',
  styleUrl: './verglasung-component.css',
})
export class VerglasungComponent {
  fenster: Glass[] = [];

  addToFenster(glassName: string, glassWidth: number, glassHeight: number, glassXPos: number, glassYPos: number, glassZPos: number, glassContent: string, glassIsMinimized: boolean, glassIsFullscreen: boolean): void {
      const newGlass: Glass = {
        name: glassName,
        width: glassWidth,
        height: glassHeight,
        xPos: glassXPos,
        yPos: glassYPos,
        zPos: glassZPos,
        content: glassContent,
        isMinimized: glassIsMinimized,
        isFullscreen: glassIsFullscreen
      }
      this.fenster.push(newGlass)
  }
}
