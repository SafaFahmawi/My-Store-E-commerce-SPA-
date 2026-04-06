import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should render the navbar with store logo', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const logoElement = compiled.querySelector('.logo');
    expect(logoElement?.textContent).toContain('MY-STORE');
  });

  it('should have a link to the products page (Home)', () => {
    const debugElements = fixture.debugElement.queryAll(By.css('a'));
    const productsLink = debugElements.find(de => de.nativeElement.textContent.includes('Products'));
    
    expect(productsLink).toBeTruthy();
    expect(productsLink?.attributes['routerLink']).toBe('/');
  });

  it('should have a functional cart button link', () => {
    const cartBtn = fixture.debugElement.query(By.css('.cart-btn'));
    
    expect(cartBtn).toBeTruthy();
    expect(cartBtn.attributes['routerLink']).toBe('/cart');
    expect(cartBtn.nativeElement.textContent).toContain('Cart');
  });

  it('should contain a router-outlet for rendering child routes', () => {
    const routerOutlet = fixture.debugElement.query(By.css('router-outlet'));
    expect(routerOutlet).toBeTruthy();
  });

  it('should apply active class to the correct link based on route', () => {
    const productsLink = fixture.debugElement.query(By.css('.nav-item'));
    expect(productsLink.attributes['routerLinkActive']).toBe('active');
  });
});