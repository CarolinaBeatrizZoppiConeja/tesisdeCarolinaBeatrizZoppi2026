/*import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LogueoserviceService } from '../../logueoservice/logueoservice.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Entrar} from './interfaceentrar';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-entrar',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './entrar.component.html',
  styleUrl: './entrar.component.css'
})
export class EntrarComponent {
  private fb = inject(FormBuilder);
  private service = inject(LogueoserviceService);
  private router = inject(Router);
  private ruta = inject(ActivatedRoute);

  entrar = input<Entrar>();
  entrar3 = signal(false);

  formulario3 = this.fb.nonNullable.group({
    usuario: ['', [Validators.required]],
    contrasenia: ['', [Validators.required]],
  });

  // Obtención de parámetros y conversión a Signals
  id = this.ruta.snapshot.paramMap.get('id');
  logueo = toSignal(this.service.getByIdlogueo(this.id!));

  u = this.ruta.snapshot.paramMap.get('usuario');
  logueo2 = toSignal(this.service.getByIdlogueo2(this.u!));

  c = this.ruta.snapshot.paramMap.get('contrasenia');
  logueo3 = toSignal(this.service.getByIdlogueo3(this.c!));

  entrarenlapagina() {
    if (this.formulario3.invalid) {
      alert('Llene bien el formulario');
      return;
    }

    const logueadoa = this.formulario3.getRawValue();
    
    // Leemos los signals en el momento del clic
    const usuarioValido = this.logueo2()?.usuario;
    const contraseniaValida = this.logueo3()?.contrasenia;

    if (logueadoa.usuario === usuarioValido && logueadoa.contrasenia === contraseniaValida) {
      this.entrar3.set(true); // Corrección del signal
      // Ejemplo: this.router.navigate(['/inicio']);
    } else {
      alert('Usuario o contraseña incorrectos');
    }
  }
}
*/
import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LogueoserviceService } from '../../logueoservice/logueoservice.service';
import { Router } from '@angular/router';
import { AuthService } from '../../../nav/service/auth.service';
import { Entrar } from './interfaceentrar';
import { Logueo } from '../../logueointerface/logueointerface';

@Component({
  selector: 'app-entrar',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './entrar.component.html',
  styleUrl: './entrar.component.css'
})
export class EntrarComponent {
  private fb = inject(FormBuilder);
  private service = inject(LogueoserviceService);
  private auth = inject(AuthService);
  private router = inject(Router);

  entrar = input<Entrar>();
  entrar3 = signal(false);

  formulario3 = this.fb.nonNullable.group({
    usuario: ['', [Validators.required]],
    contrasenia: ['', [Validators.required]],
  });

  entrarenlapagina() {
    if (this.formulario3.invalid) {
      alert('Llene bien el formulario');
      return;
    }

    const logueadoa = this.formulario3.getRawValue();

    // Llamamos a getlogueo() que es el nombre exacto en tu LogueoserviceService
    this.service.getlogueo().subscribe({
      next: (usuarios: Logueo[]) => {
        const usuarioValido = usuarios.find(
          (u) => u.usuario === logueadoa.usuario && u.contrasenia === logueadoa.contrasenia
        );

        if (usuarioValido) {
          this.entrar3.set(true);
          this.auth.login(usuarioValido);
          this.router.navigateByUrl('tablero');
        } else {
          alert('Usuario o contraseña incorrectos');
        }
      },
      error: () => {
        alert('Error al conectar con el servidor (verificá que json-server esté corriendo)');
      }
    });
  }
}
