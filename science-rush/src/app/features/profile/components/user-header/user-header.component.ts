import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileService, userProfileInfo } from '@features/profile/services/profile.service';


@Component({
  selector: 'app-user-header',
  templateUrl: './user-header.component.html',
  styleUrl: './user-header.component.css',
  standalone: false
})
export class UserHeaderComponent implements OnInit{

  profileInfo$!: Observable<userProfileInfo | null>

  constructor(private service: ProfileService) {}

  ngOnInit(): void {
      this.profileInfo$ = this.service.getUserInfo()
      this.profileInfo$.subscribe(data => console.log(data))
  }

}
