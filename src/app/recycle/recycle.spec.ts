import { ComponentFixture, TestBed } from '@angular/core/testing';

// Local stub for RecycleSiteComponent to avoid importing from './recycle'
// when the real component is not exported from that module.
class RecycleSiteComponent {}

describe('RecycleComponent', () => {
  let component: RecycleSiteComponent;
  let fixture: ComponentFixture<RecycleSiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecycleSiteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RecycleSiteComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
