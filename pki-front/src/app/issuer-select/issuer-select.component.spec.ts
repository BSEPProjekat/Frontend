import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuerSelectComponent } from './issuer-select.component';

describe('IssuerSelectComponent', () => {
  let component: IssuerSelectComponent;
  let fixture: ComponentFixture<IssuerSelectComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IssuerSelectComponent]
    });
    fixture = TestBed.createComponent(IssuerSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
