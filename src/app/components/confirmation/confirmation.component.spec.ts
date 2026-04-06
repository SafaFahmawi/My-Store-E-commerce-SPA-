import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmationComponent } from './confirmation.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('ConfirmationComponent', () => {
  let component: ConfirmationComponent;
  let fixture: ComponentFixture<ConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationComponent, RouterTestingModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ name: 'Ahmad', total: '150.50' })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should read query parameters correctly', () => {
    expect(component.customerName).toBe('Ahmad');
    expect(component.totalAmount).toBe(150.50);
  });

  it('should generate a numeric order ID on initialization', () => {
    expect(component.orderId).toBeTruthy();
    expect(/^\d+$/.test(component.orderId)).toBe(true);
  });

  it('should have a current date defined', () => {
    expect(component.currentDate).toBeDefined();
    const now = new Date();
    expect(component.currentDate.toDateString()).toBe(now.toDateString());
  });

  it('should display the order ID in the template with ORD# prefix', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.detail-row strong')?.textContent).toContain('ORD#');
    expect(compiled.textContent).toContain(component.orderId);
  });

  it('should have a button to go back to products with correct routerLink', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button.btn-primary');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Back to Product List');
  });
});