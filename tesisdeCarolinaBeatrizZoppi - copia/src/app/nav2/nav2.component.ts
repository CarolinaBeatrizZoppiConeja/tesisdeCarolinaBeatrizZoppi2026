import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LogueoserviceService } from '../logueo/logueoservice/logueoservice.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../nav/service/auth.service';

@Component({
  selector: 'app-nav2',
  imports: [RouterLink],
  templateUrl: './nav2.component.html',
  styleUrl: './nav2.component.css'
})
export class Nav2Component {
   auth = inject(AuthService);
}
