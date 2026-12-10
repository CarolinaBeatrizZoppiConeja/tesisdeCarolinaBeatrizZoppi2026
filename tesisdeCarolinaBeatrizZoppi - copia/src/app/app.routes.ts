
import { CatalogoComponent } from './catalogo/catalogo.component';
import { FormularioComponent } from './formulario/formulario.component';
import { DetallesComponent } from './detalles/detalles.component';
import { LogueodetallesComponent } from './logueo/logueodetalles/logueodetalles/logueodetalles.component';
import { FormulariologueoComponent } from './logueo/fornulariologueo/formulariologueo/formulariologueo.component';
import { LogueocatalogoComponent } from './logueo/logueocatalogo/logueocatalogo/logueocatalogo.component';
import { EntrarComponent } from './logueo/entrar/entrar/entrar.component';
import { SupermercadocatalogoComponent } from './supermercado/supermercadocatalogo/supermercadocatalogo.component';
import { SupermercadoformularioComponent } from './supermercado/supermercadoformulario/supermercadoformulario.component';
import { SupermercadodetallesComponent } from './supermercado/supermercadodetalles/supermercadodetalles.component';
import { AcesodenegadoComponent } from './adcesodenegado/acesodenegado/acesodenegado.component';
import { Routes } from '@angular/router';
import { Nav2Component } from './nav2/nav2.component';
import { TableroComponent } from './tablero/tablero.component';
import { authguardfn } from './nav/guard/auth.guard-fn';
import { authguardfnlogout } from './nav/guard/auth.guard-fn2logout';
import { Component } from '@angular/core';
import { BuscarproductoComponent } from './buscar/buscar/buscar.component';
export const routes :Routes= [
    {
        path:'',
        redirectTo:'entrar',
        pathMatch:'full'
    },
    {
        path:'entrar',
        component:EntrarComponent
    },
     
    {
        path:'tablero/catalogo',
        component:CatalogoComponent
    },
    {
        path:'tablero/formulario',
        component:FormularioComponent
    },
    {
        path:'tablero/catalogo/:id',
        component:DetallesComponent
    },
     {
        path:'tablero/logueocatalogo',
        component:LogueocatalogoComponent
    },
    {
        path:'formulariologueo',
        component:FormulariologueoComponent
    },
    {
        path:'tablero/logueocatalogo/:id',
        component:LogueodetallesComponent
    },
    {
        path:'tablero/supermercadocatalogo',
        component:SupermercadocatalogoComponent
    },
    {
        path:'tablero/supermercadoformulario',
        component:SupermercadoformularioComponent
    },
    {
        path:'tablero/supermercadocatalogo/:id',
        component:SupermercadodetallesComponent
    },
    {
        path:'tablero/buscar',
        component:BuscarproductoComponent
    },
    {
        path:'acesodenegado',
        component:AcesodenegadoComponent,
        canActivate:[authguardfnlogout]
    },
    {
        path:'tablero',
        component:TableroComponent,
        canActivate:[authguardfn]
    },
    {
        path:'',
        component:EntrarComponent
    },
     {
        path: 'tablero/buscar/usuarios/:id',
        component: LogueodetallesComponent
    },
    {
        path: 'tablero/buscar/supermercados/:id',
        component: SupermercadodetallesComponent
    },
    {
        path: 'tablero/buscar/productos/:id',
        component: DetallesComponent
    }
   /* {
        path:'tablero/:**',
        redirectTo:'tablero',
        pathMatch:'full'
    }*/


];
