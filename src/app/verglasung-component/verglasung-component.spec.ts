import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerglasungComponent } from './verglasung-component';

describe('VerglasungComponent', () => {
  let component: VerglasungComponent;
  let fixture: ComponentFixture<VerglasungComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerglasungComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerglasungComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
