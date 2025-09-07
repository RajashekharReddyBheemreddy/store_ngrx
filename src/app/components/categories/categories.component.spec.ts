import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesComponent } from './categories.component';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { DebugElement } from '@angular/core';

describe('CategoriesComponent', () => {
  let component: CategoriesComponent;
  let fixture: ComponentFixture<CategoriesComponent>;
  let debugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CategoriesComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoriesComponent);
    component = fixture.componentInstance;

    // Mock categories observable
    component.categories$ = of([
      { id: 1, name: 'Electronics' },
      { id: 2, name: 'Clothing' },
    ]);

    fixture.detectChanges();
    debugElement = fixture.debugElement;
  });

  it('should make "All" button active when activeId is null', () => {
    component.activeId = null;
    fixture.detectChanges();

    const allBtn = debugElement.query(By.css('button:first-child'));
    expect(allBtn.classes['active-btn']).toBeTrue();
  });

  it('should make category button active when activeId matches id', () => {
    component.activeId = 2;
    fixture.detectChanges();

    const categoryBtns = debugElement.queryAll(By.css('ng-container button'));
    const activeBtn = categoryBtns.find(btn => btn.nativeElement.textContent.trim() === 'Clothing');

    expect(activeBtn?.classes['active-btn']).toBeTrue();
  });

  it('should update activeId when onClickGetId is called', () => {
    component.onClickGetId({ id: 1, name: 'Electronics' });
    expect(component.activeId).toBe(1);
  });

  it('should set activeId to null when getAllData is called', () => {
    component.activeId = 2;
    component.getAllData();
    expect(component.activeId).toBeNull();
  });
});
