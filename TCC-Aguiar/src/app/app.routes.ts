import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './login/login';
import { Cadastro } from './cadastro/cadastro';
import { Sidebar } from './components/sidebar/sidebar';
import { Home } from './pages/home/home';
import { Busca } from './pages/busca/busca';
import { Posts } from './pages/posts/posts';
import { Perfil } from './pages/perfil/perfil';
import { Amigos } from './pages/amigos/amigos';
import { Seguidores } from './pages/seguidores/seguidores';
import { Admin } from './pages/admin/admin';
import { AdminOpcoes } from './pages/admin-opcoes/admin-opcoes';
import { Opcoes } from './pages/opcoes/opcoes';
import { ConfirmarSenha } from './pages/confirmar-senha/confirmar-senha';
import { AlterarNomeUsuario } from './pages/alterar-nome-usuario/alterar-nome-usuario';
import { AlterarSenha } from './pages/alterar-senha/alterar-senha';
import { Contato } from './pages/contato/contato';
import { Especificidades } from './pages/especificidades/especificidades';

export const routes: Routes = [
  {
    path: '',
    component: Inicio
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'cadastro',
    component: Cadastro
  },
  {
    path: 'sidebar',
    component: Sidebar
  },
  {
    path: 'admin',
    component: Admin
  },
  { path: 'admin-opcoes',
    component: AdminOpcoes
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'busca',
    component: Busca
  },
  { 
    path: 'posts',
    component: Posts },
  { 
    path: 'perfil',
    component: Perfil },
  { path: 'amigos',
    component: Amigos
  },
  { path: 'seguidores',
    component: Seguidores
  },
  {
    path: 'opcoes',
    component: Opcoes
  },
  { path: 'confirmar-senha',
    component: ConfirmarSenha
  },
  { path: 'alterar-nome-usuario',
    component: AlterarNomeUsuario
  },
  { path: 'alterar-senha',
    component: AlterarSenha
  },
  {
    path: 'contato',
    component: Contato
  },
  {
  path: 'especificidades',
  component: Especificidades
}
];