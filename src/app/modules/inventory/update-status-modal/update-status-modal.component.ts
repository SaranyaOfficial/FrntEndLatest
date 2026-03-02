import { Component, Input, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-update-status-modal',
  templateUrl: './update-status-modal.component.html',
  styleUrls: ['./update-status-modal.component.scss']
})
export class UpdateStatusModalComponent {
  @Input() allStatus: any[] = [];
  @Input() serviceRole: boolean;
  @Input() retiredSelected: boolean
  @Input() fromPallet: boolean;
  quiltStatusId: FormControl = new FormControl("", [Validators.required]);
  retiredStatusId: FormControl = new FormControl(0);

  constructor(public modal: NgbActiveModal) { }

  callUpdateStatus() {
    let resObject = { quiltStatusId: this.quiltStatusId.value, retiredStatusId: this.retiredStatusId.value }
    console.log(this.serviceRole);

    if (this.quiltStatusId.invalid) {
      this.quiltStatusId.markAsTouched();
    } else {
      this.modal.close(resObject);
    }
  }
  itemSelect(id: any) {
    if (id === 7) {
      this.retiredSelected = true;
      this.retiredStatusId.setValidators([Validators.required])
      this.retiredStatusId.updateValueAndValidity()
    }

  }
}
