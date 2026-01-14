import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedirComida } from './pedir-comida';

describe('PedirComida', () => {
  let component: PedirComida;
  let fixture: ComponentFixture<PedirComida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PedirComida]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedirComida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
