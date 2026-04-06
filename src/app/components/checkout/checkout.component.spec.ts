import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckoutComponent } from './checkout.component';
import { CartService } from '../../services/cart.service';
import { Router, provideRouter } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;
  let cartServiceMock: any;
  let router: Router;

  beforeEach(async () => {
    cartServiceMock = {
      clearCart: vi.fn(),
      getTotalPrice: vi.fn().mockReturnValue(100)
    };

    vi.stubGlobal('alert', vi.fn());

    await TestBed.configureTestingModule({
      imports: [
        CheckoutComponent,
        FormsModule
      ],
      providers: [
        { provide: CartService, useValue: cartServiceMock },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);

    vi.spyOn(router, 'navigate').mockImplementation(async () => true);

    fixture.detectChanges();
  });

  it('should show alert if form is invalid on submit', () => {
    const mockForm = { invalid: true } as NgForm;

    component.submit(mockForm);

    expect(window.alert).toHaveBeenCalledWith('Please fill in all fields correctly (marked in red) before submitting.');
    expect(cartServiceMock.clearCart).not.toHaveBeenCalled();
  });

  it('should clear cart and navigate with queryParams on valid submit', async () => {
    component.name = 'John Doe';
    component.address = 'Main Street New York';
    component.phone = '1234567890';

    const mockForm = { invalid: false } as NgForm;

    component.submit(mockForm);

    expect(cartServiceMock.clearCart).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/confirmation'], {
      queryParams: { name: 'John Doe', total: '100.00' }
    });
  });

  it('should check if total price is fetched from service', () => {
    const mockForm = { invalid: false } as NgForm;
    component.submit(mockForm);
    expect(cartServiceMock.getTotalPrice).toHaveBeenCalled();
  });
});