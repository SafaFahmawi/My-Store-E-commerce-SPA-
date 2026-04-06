import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartComponent } from './cart.component';
import { CartService } from '../../services/cart.service';
import { RouterModule, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;
  let cartService: any;
  let router: Router;
  let cartItemsSubject: BehaviorSubject<any[]>;

  const mockItems = [
    { id: 1, name: 'Product 1', price: 100, quantity: 2, imageUrl: 'test1.jpg' },
    { id: 2, name: 'Product 2', price: 50, quantity: 1, imageUrl: 'test2.jpg' }
  ];

  beforeEach(async () => {
    cartItemsSubject = new BehaviorSubject<any[]>(mockItems);

    const cartServiceMock = {
      cartItems$: cartItemsSubject.asObservable(),
      getTotalPrice: vi.fn().mockReturnValue(250),
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearItemFromCart: vi.fn(),
      clearCart: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [CartComponent, RouterModule.forRoot([])],
      providers: [{ provide: CartService, useValue: cartServiceMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    cartService = TestBed.inject(CartService);
    router = TestBed.inject(Router);

    vi.stubGlobal('confirm', vi.fn(() => true));
    vi.stubGlobal('alert', vi.fn());
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display the correct number of items in the UI', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const items = compiled.querySelectorAll('.cart-item');
    expect(items.length).toBe(2);
  });

  it('should call addToCart when increaseQty is triggered', () => {
    fixture.detectChanges();
    component.increaseQty(mockItems[0]);
    expect(cartService.addToCart).toHaveBeenCalledWith(mockItems[0]);
  });

  it('should call removeFromCart when decreaseQty is triggered', () => {
    fixture.detectChanges();
    component.decreaseQty(1);
    expect(cartService.removeFromCart).toHaveBeenCalledWith(1);
  });

  it('should call clearCart when clearWholeCart is confirmed', () => {
    fixture.detectChanges();
    component.clearWholeCart();
    expect(cartService.clearCart).toHaveBeenCalled();
  });

  it('should navigate to confirmation page on checkout', () => {
    fixture.detectChanges();
    const navigateSpy = vi.spyOn(router, 'navigate');
    component.fullName = 'Ahmad';
    component.totalAmount = 250;
    component.onCheckout();
    expect(navigateSpy).toHaveBeenCalled();
  });

  it('should calculate total amount correctly from service', () => {
    fixture.detectChanges();
    expect(component.totalAmount).toBe(250);
  });

  it('should show empty cart message when no items exist', async () => {
    cartItemsSubject.next([]);
    cartService.getTotalPrice.mockReturnValue(0);

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const emptyElement = compiled.querySelector('.empty-cart');

    expect(emptyElement).toBeTruthy();
    expect(compiled.textContent).toContain('Your cart feels a bit light');
  });
});