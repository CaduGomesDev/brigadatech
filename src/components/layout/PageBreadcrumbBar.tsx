import { ChevronLeft } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const HOME = '/dashboard'

const PAGES: Record<string, { title: string; description: string }> = {
  '/dashboard':           { title: 'Dashboard',          description: 'Visão geral dos atendimentos e indicadores' },
  '/chamados/novo':       { title: 'Novo Atendimento',   description: 'Registre um atendimento clínico ou uma ocorrência' },
  '/chamados/historico':  { title: 'Relatório',          description: 'Histórico de atendimentos registrados' },
  '/relatorio-gerencial': { title: 'Relatório',          description: 'Relatório gerencial dos atendimentos' },
  '/ginastica-laboral':   { title: 'Ginástica Laboral',  description: 'Registro das sessões de ginástica laboral' },
  '/extintores':          { title: 'Extintores',         description: 'Controle e inspeção dos extintores' },
  '/materiais':           { title: 'Materiais',          description: 'Controle de materiais e estoque' },
  '/notificacoes':        { title: 'Notificações',       description: 'Avisos e alertas do sistema' },
  '/usuarios':            { title: 'Usuários',           description: 'Gerencie os usuários e seus cargos' },
  '/configuracoes':       { title: 'Configurações',      description: 'Perfil, senha e preferências da conta' },
  '/privacidade':         { title: 'Privacidade',        description: 'Seus dados no sistema e direitos LGPD' },
}

/** Barra de caminho abaixo do header: botão voltar, "Início / Tela" e a descrição da tela. */
export function PageBreadcrumbBar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const page = PAGES[pathname]
  if (!page) return null
  const isHome = pathname === HOME

  return (
    <div className="flex flex-shrink-0 items-center gap-3 border-b border-white/10 px-4 md:px-6 py-2.5">
      <button
        type="button"
        onClick={() => navigate(-1)}
        disabled={isHome}
        aria-label="Voltar"
        title="Voltar"
        className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white/10 text-brand-gray-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="min-w-0">
        <nav aria-label="Caminho" className="flex items-center gap-2 leading-tight">
          {isHome ? (
            <span aria-current="page" className="truncate text-sm font-semibold text-white">Início</span>
          ) : (
            <>
              <button type="button" onClick={() => navigate(HOME)} className="text-xs text-brand-gray-400 transition-colors hover:text-white">
                Início
              </button>
              <span aria-hidden="true" className="text-xs text-brand-gray-400">/</span>
              <span aria-current="page" className="truncate text-sm font-semibold text-white">{page.title}</span>
            </>
          )}
        </nav>
        <p className="truncate text-xs text-brand-gray-400">{page.description}</p>
      </div>
    </div>
  )
}
