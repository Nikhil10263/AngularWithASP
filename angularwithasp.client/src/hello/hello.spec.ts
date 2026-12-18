import { TestBed } from '@angular/core/testing';
import { Hello } from './hello';

describe('Hello', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Hello] }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Hello);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the greeting and count clicks', async () => {
    const fixture = TestBed.createComponent(Hello);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent).toContain('Hello, World!');

    (el.querySelector('button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.hello-count')?.textContent).toContain('1');
  });
});
