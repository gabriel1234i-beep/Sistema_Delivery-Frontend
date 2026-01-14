import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedirEnvio } from './pedir-envio';

describe('PedirEnvio', () => {
  let component: PedirEnvio;
  let fixture: ComponentFixture<PedirEnvio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PedirEnvio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PedirEnvio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
