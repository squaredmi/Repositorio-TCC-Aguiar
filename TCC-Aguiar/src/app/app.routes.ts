import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Login } from './login/login';
import { Cadastro } from './cadastro/cadastro';
import { Sidebar } from './components/sidebar/sidebar';
import { Home } from './pages/home/home';
import { Notificacoes } from './pages/notificacoes/notificacoes';
import { Busca } from './pages/busca/busca';
import { ResultadosBusca } from './pages/resultados-busca/resultados-busca';
import { ResultadosNaoEncontrados } from './pages/resultados-nao-encontrados/resultados-nao-encontrados';
import { Posts } from './pages/posts/posts';
import { CriarPost } from './pages/criar-post/criar-post';
import { VerPost } from './pages/ver-post/ver-post';
import { Comentarios } from './pages/comentarios/comentarios';
import { EscreverComentarios } from './pages/escrever-comentarios/escrever-comentarios';
import { Perfil } from './pages/perfil/perfil';
import { Amigos } from './pages/amigos/amigos';
import { Seguidores } from './pages/seguidores/seguidores';
import { Admin } from './pages/admin/admin';
import { AdminOpcoes } from './pages/admin-opcoes/admin-opcoes';
import { UsuariosAdmin } from './pages/usuarios-admin/usuarios-admin';
import { ExcluirUsuarios } from './pages/excluir-usuarios/excluir-usuarios';
import { DenunciasAdmin } from './pages/denuncias-admin/denuncias-admin';
import { LerDenuncia } from './pages/ler-denuncia/ler-denuncia';
import { Opcoes } from './pages/opcoes/opcoes';
import { ConfirmarSenha } from './pages/confirmar-senha/confirmar-senha';
import { AlterarNomeUsuario } from './pages/alterar-nome-usuario/alterar-nome-usuario';
import { AlterarSenha } from './pages/alterar-senha/alterar-senha';
import { Curtidas } from './pages/curtidas/curtidas';
import { Denuncia } from './pages/denuncia/denuncia';
import { Denunciar } from './pages/denunciar/denunciar';
import { ExcluirConta } from './pages/excluir-conta/excluir-conta';
import { MensagemExclusao } from './pages/mensagem-exclusao/mensagem-exclusao';
import { ContaExcluida } from './pages/conta-excluida/conta-excluida';
import { Contato } from './pages/contato/contato';
import { Especificidades } from './pages/especificidades/especificidades';
import { TextoEspecificidadeTea } from './pages/texto-especificidade-tea/texto-especificidade-tea';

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
  { path: 'usuarios-admin',
    component: UsuariosAdmin
  },
  { path: 'excluir-usuarios',
    component: ExcluirUsuarios
  },
  { path: 'denuncias-admin',
    component: DenunciasAdmin
  },
  { path: 'ler-denuncia',
    component: LerDenuncia
  },
  { path: 'home',
    component: Home
  },
  {
    path: 'notificacoes',
    component: Notificacoes
  },
  { path: 'busca',
    component: Busca
  },
  {
    path: 'resultados-busca',
    component: ResultadosBusca
  },
  { path: 'resultados-nao-encontrados',
    component: ResultadosNaoEncontrados
  },
  { path: 'posts',
    component: Posts
  },
  { path: 'criar-post',
    component: CriarPost
  },
  { path: 'ver-post',
    component: VerPost
  },
  { path: 'comentarios',
    component: Comentarios
  },
  { path: 'escrever-comentarios',
    component: EscreverComentarios
  },
  { 
    path: 'perfil',
    component: Perfil
  },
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
  { path: 'curtidas',
    component: Curtidas
  },
  { path: 'denuncia',
    component: Denuncia    
  },
  { path: 'denunciar',
    component: Denunciar
  },
  { path: 'excluir-conta',
    component: ExcluirConta
  },
  { path: 'mensagem-exclusao',
    component: MensagemExclusao
  },
  { path: 'conta-excluida',
    component: ContaExcluida
  },
  {
    path: 'contato',
    component: Contato
  },
  {
  path: 'especificidades',
  component: Especificidades
},
{
  path: 'texto-especificidade-tea',
  component: TextoEspecificidadeTea
}
];