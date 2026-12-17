import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoPositionStrategy, OverlaySettings } from '@infragistics/igniteui-angular/core';
import { IgxPickerActionsDirective } from '@infragistics/igniteui-angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IGX_TIME_PICKER_DIRECTIVES, IgxTimePickerComponent } from '@infragistics/igniteui-angular/time-picker';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IGX_TIME_PICKER_DIRECTIVES, IgxButtonDirective, IgxPickerActionsDirective],
})
export class Home implements AfterViewInit {
  protected readonly myOverlaySettings: OverlaySettings = {
    modal: false,
    closeOnOutsideClick: true,
    positionStrategy: new AutoPositionStrategy(),
  };

  protected val = new Date(0, 0, 0, 19, 35, 30, 0);

  private readonly target = viewChild.required<ElementRef<HTMLElement>>('target');

  ngAfterViewInit(): void {
    // target は PositionSettings ではなく、OverlaySettings に指定する
    this.myOverlaySettings.target = this.target().nativeElement;
  }

  protected selectToday(picker: IgxTimePickerComponent): void {
    picker.value = new Date(Date.now());
    picker.close();
  }
}
