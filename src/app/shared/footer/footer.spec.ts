/**
 * Footer Component Unit Tests
 * 
 * Path: src/app/shared/footer/footer.spec.ts
 * 
 * This file contains unit tests for the Footer component.
 * It verifies the component creation and rendering of footer content.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set current year', () => {
    expect(component['currentYear']).toBe(new Date().getFullYear());
  });

  it('should render footer content', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.footer')).toBeTruthy();
  });
});
