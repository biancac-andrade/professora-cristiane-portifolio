import { TestBed } from '@angular/core/testing';
import { Event, NavigationEnd, Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';

import { MainLayoutComponent } from './main-layout.component';

describe('MainLayoutComponent', () => {
  let events$: Subject<Event>;
  let router: Router;

  beforeEach(async () => {
    events$ = new Subject();
    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    router = TestBed.inject(Router);
    spyOn(router, 'parseUrl').and.returnValue({ fragment: 'formacao' } as never);
    spyOnProperty(router, 'events', 'get').and.returnValue(events$.asObservable());
    spyOnProperty(router, 'url', 'get').and.returnValue('/sobre');
  });

  it('scrolls to fragment', () => {
    const fixture = TestBed.createComponent(MainLayoutComponent);
    fixture.detectChanges();
    const main = fixture.nativeElement.querySelector('main') as HTMLElement;
    const target = document.createElement('div');
    target.id = 'formacao';
    main.appendChild(target);

    const rafQueue: FrameRequestCallback[] = [];
    spyOn(window, 'requestAnimationFrame').and.callFake((cb) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    spyOn(main, 'getBoundingClientRect').and.returnValue({ top: 0 } as DOMRect);
    spyOn(target, 'getBoundingClientRect').and.returnValue({ top: 80 } as DOMRect);
    spyOn(main, 'scrollTo');

    events$.next(new NavigationEnd(1, '/sobre', '/sobre'));
    rafQueue.forEach((cb) => cb(0));
    rafQueue.forEach((cb) => cb(0));

    expect(main.scrollTo).toHaveBeenCalled();
  });

  it('ignores missing fragment', () => {
    (router.parseUrl as jasmine.Spy).and.returnValue({ fragment: null });
    const fixture = TestBed.createComponent(MainLayoutComponent);
    fixture.detectChanges();
    events$.next(new NavigationEnd(1, '/', '/'));
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('no-ops when fragment target is missing', () => {
    const fixture = TestBed.createComponent(MainLayoutComponent);
    fixture.detectChanges();
    const rafQueue: FrameRequestCallback[] = [];
    spyOn(window, 'requestAnimationFrame').and.callFake((cb) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    events$.next(new NavigationEnd(1, '/sobre', '/sobre'));
    rafQueue.forEach((cb) => cb(0));
    rafQueue.forEach((cb) => cb(0));
    expect(fixture.componentInstance).toBeTruthy();
  });
});