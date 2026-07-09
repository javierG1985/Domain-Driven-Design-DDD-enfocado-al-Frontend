import { Component, input, output } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css',
})
export class UserCardComponent {

  user = input.required<User>();
  userClicked = output<string>();

  onSelectUser() {
    this.userClicked.emit(this.user().name);
  }
}
