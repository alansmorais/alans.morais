/// <reference types="vite/client" />
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, CheckCircle2, Sparkles, Building, Phone, Mail, 
  ShieldCheck, MessageCircle, ExternalLink, Calendar, ShoppingBag, 
  Bot, Wrench, Layers, HelpCircle, ChevronDown, Send, Check, AlertCircle,
  Globe, Laptop, Clock, ArrowUpRight, Zap, TrendingUp, MonitorSmartphone,
  Cpu, CheckCircle, BarChart3, Database, Shield
} from 'lucide-react';
import { Theme } from '../types';

// Page-specific local visual assets
import heroImg from '../assets/br/hero-tech-ecosystem.jpg';
import webDevImg from '../assets/br/website-responsive.jpg';
import bookingImg from '../assets/br/booking-calendar.webp';
import automationImg from '../assets/br/ai-automation-workflow.webp';
import customSystemsImg from '../assets/br/custom-systems-dashboard.webp';

interface BrazilLandingPageProps {
  theme: Theme;
  onNavigateHome?: () => void;
}

export const BrazilLandingPage: React.FC<BrazilLandingPageProps> = ({ 
  theme,
  onNavigateHome 
}) => {
  const isDark = theme === 'dark';

  // Configured WhatsApp number from env or documented configuration
  const envWhatsapp = (import.meta as any).env?.VITE_WHATSAPP_NUMBER || '';
  const hasValidWhatsapp = Boolean(envWhatsapp && /^[0-9]{10,15}$/.test(envWhatsapp.replace(/\D/g, '')));
  const cleanWhatsappNumber = envWhatsapp.replace(/\D/g, '');

  // Form State
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    pacote: 'Site Profissional',
    mensagem: '',
    ofertaLançamento: true,
    consentimento: false
  });

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const formStartedAt = useRef<number>(Date.now());

  // Set SEO metadata on mount
  useEffect(() => {
    const originalTitle = document.title;
    const title = 'Criação de Sites e Automação com IA para Empresas | AlanSM Solutions Brasil';
    const desc = 'Criamos sites profissionais, sistemas de agendamento e pedidos, automações com IA e soluções digitais personalizadas para empresas brasileiras.';

    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://alansmsolutions.com/br/');

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute('content', originalDesc);
    };
  }, []);

  const getWhatsAppUrl = (packageName: string = 'Soluções Digitais') => {
    if (!hasValidWhatsapp) return null;
    const message = `Olá! Conheci a AlanSM Solutions Brasil e gostaria de receber um orçamento para o pacote ${packageName}. Gostaria também de saber como funciona a oferta para os 10 primeiros clientes.`;
    return `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSelectPackageForContact = (packageName: string) => {
    setFormData(prev => ({ ...prev, pacote: packageName }));
    const formSection = document.getElementById('orcamento');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formSubmitting) return;
    setFormError('');

    if (!formData.nome || !formData.email || !formData.telefone) {
      setFormError('Por favor, preencha os campos obrigatórios (Nome, E-mail e WhatsApp/Telefone).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormError('Por favor, informe um endereço de e-mail válido.');
      return;
    }

    if (!formData.consentimento) {
      setFormError('É necessário aceitar os termos de consentimento para que possamos entrar em contato.');
      return;
    }

    // Anti-bot check: submissions faster than 2 seconds are blocked
    if ((Date.now() - formStartedAt.current) < 2000) {
      setFormError('Aguarde alguns instantes antes de enviar o formulário.');
      return;
    }

    setFormSubmitting(true);

    const scriptUrl = (import.meta as any).env?.VITE_CONTACT_API_URL || 
      'https://script.google.com/macros/s/AKfycbz79vJPlkcX-mR9HlyGSYqCfJkX0soP-7xeev9VfxliPwwWqgMftKTFvYrFuxBILcvWYQ/exec';

    const payload = {
      action: 'createLead',
      key: 'alan_admin_2026',
      target_email: 'alanpkmorais@gmail.com',
      nome: formData.nome,
      empresa: formData.empresa,
      email: formData.email,
      telefone: formData.telefone,
      origem: 'AlanSM Brasil (/br/)',
      notas: `Pacote de Interesse: ${formData.pacote} | Oferta 10 Clientes (40%): ${formData.ofertaLançamento ? 'Sim' : 'Não'} | Mensagem: ${formData.mensagem}`,
      packageName: formData.pacote,
      message: formData.mensagem,
      lang: 'br'
    };

    try {
      // Submit to Google Apps Script endpoint
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      // Sucesso acionado apenas quando a transmissão na rede não lançar erro
      setFormSuccess(true);

      // Cópia local para contingência operacional (sem ser tratada como comprovação de entrega no servidor)
      try {
        const newLead = {
          id: Math.random().toString(36).substring(2, 9),
          timestamp: new Date().toISOString(),
          name: formData.nome,
          company: formData.empresa,
          email: formData.email,
          phone: formData.telefone,
          packageName: formData.pacote,
          message: formData.mensagem,
          status: 'transmitted'
        };
        const existingLeads = JSON.parse(localStorage.getItem('website_leads') || '[]');
        localStorage.setItem('website_leads', JSON.stringify([newLead, ...existingLeads]));
      } catch {
        // Falha no localStorage não impede a conclusão
      }
    } catch (err) {
      console.error('Falha de rede no envio do formulário:', err);
      // Nunca exibe sucesso em caso de erro; apresenta mensagem clara de falha
      setFormError('Não foi possível confirmar o envio. Verifique sua conexão e tente novamente.');
      setFormSuccess(false);
    } finally {
      setFormSubmitting(false);
    }
  };

  const services = [
    {
      title: 'Criação de Sites Profissionais',
      tag: 'Presença Digital',
      desc: 'Tenha uma presença digital profissional, rápida e preparada para apresentar seus serviços e receber novos contatos.',
      icon: <Laptop className="w-5 h-5 text-blue-400" />,
      image: webDevImg,
      imageAlt: 'Mockup de site profissional responsivo exibido em tela de computador e smartphone',
      items: [
        'Landing pages de alta conversão',
        'Sites institucionais e corporativos',
        'Catálogos online de produtos e serviços',
        'Layouts 100% responsivos para celulares e tablets',
        'SEO técnico básico configurado para o Google',
        'Formulários de contato e captura de leads integrados'
      ]
    },
    {
      title: 'Sistemas de Agendamento e Pedidos',
      tag: 'Agendamento & Delivery',
      desc: 'Simplifique agendamentos, pedidos e processos de atendimento com sistemas adaptados à rotina da sua empresa.',
      icon: <Calendar className="w-5 h-5 text-indigo-400" />,
      image: bookingImg,
      imageAlt: 'Interface moderna de sistema de agendamento online e controle de pedidos e horários',
      items: [
        'Agendamento online de horários sem intermediários',
        'Sistemas próprios de pedidos para restaurantes (0% comissão)',
        'Cardápios digitais interativos e atualizáveis',
        'Fluxos de gestão e confirmação de pedidos',
        'Painéis administrativos para controle de reservas',
        'Funcionalidades personalizadas para a operação do seu negócio'
      ]
    },
    {
      title: 'Automação com Inteligência Artificial',
      tag: 'IA & Produtividade',
      desc: 'Use automações inteligentes para reduzir tarefas repetitivas e organizar melhor o atendimento ao cliente.',
      icon: <Bot className="w-5 h-5 text-purple-400" />,
      image: automationImg,
      imageAlt: 'Fluxo visual de automação inteligente conectando dados, mensagens e atendimento ao cliente',
      items: [
        'Captura, triagem e organização automática de leads',
        'Fluxos inteligentes para responder dúvidas frequentes (FAQ)',
        'Notificações e confirmações automáticas por e-mail/WhatsApp',
        'Fluxos de acompanhamento (follow-up) de clientes',
        'Integração com CRMs e plataformas externas compatíveis',
        'Observação: serviços de APIs de IA ou ferramentas externas têm consumo configurado de acordo com a necessidade'
      ]
    },
    {
      title: 'Sistemas e Plataformas Personalizados',
      tag: 'Engenharia Sob Medida',
      desc: 'Desenvolvemos soluções digitais personalizadas para necessidades específicas do seu negócio.',
      icon: <Layers className="w-5 h-5 text-cyan-400" />,
      image: customSystemsImg,
      imageAlt: 'Painel administrativo e dashboard com métricas de desempenho e gestão operacional sob medida',
      items: [
        'Aplicações web sob medida para sua operação',
        'Painéis administrativos e dashboards em tempo real',
        'Ferramentas internas para produtividade da equipe',
        'Integrações com APIs de pagamento, emissão e CRM',
        'Arquitetura segura, escalável e de carregamento rápido'
      ]
    },
    {
      title: 'Manutenção e Suporte Técnico',
      tag: 'Continuidade & Estabilidade',
      desc: 'Conte com suporte contínuo para manter seu projeto digital atualizado e funcionando conforme o escopo contratado.',
      icon: <Wrench className="w-5 h-5 text-emerald-400" />,
      items: [
        'Manutenção preventiva e corretiva',
        'Atualizações técnicas de segurança e bibliotecas',
        'Resolução de dúvidas e troubleshooting operacional',
        'Monitoramento de estabilidade da plataforma',
        'Pequenas melhorias contínuas dentro do escopo acordado',
        'Atendimento direto e próximo com o desenvolvedor'
      ]
    }
  ];

  const packages = [
    {
      name: 'Landing Page',
      badge: 'Foco em Conversão',
      forWhom: 'Ideal para profissionais liberais e pequenas empresas que precisam de presença online focada e um fluxo claro de contato ou captação.',
      stdImpl: 'R$ 997',
      fndImpl: 'R$ 598',
      saveImpl: 'R$ 399',
      stdMonthly: 'R$ 149',
      fndMonthly: 'R$ 89',
      saveMonthly: 'R$ 60',
      features: [
        'Página única de alto impacto e carregamento rápido',
        'Design moderno alinhado à sua identidade visual',
        'Formulário de captura de leads e botão direto WhatsApp',
        'Otimização para dispositivos móveis (100% responsivo)',
        'SEO básico para mecanismos de busca',
        'Suporte técnico e manutenção contínua inclusos'
      ]
    },
    {
      name: 'Site Profissional',
      badge: 'Mais Procurado',
      forWhom: 'Para empresas que necessitam de um site institucional completo, páginas de serviços dedicadas, opções de contato e otimização básica de SEO.',
      stdImpl: 'R$ 1.997',
      fndImpl: 'R$ 1.198',
      saveImpl: 'R$ 799',
      stdMonthly: 'R$ 249',
      fndMonthly: 'R$ 149',
      saveMonthly: 'R$ 100',
      highlight: true,
      features: [
        'Estrutura multi-páginas (Início, Sobre, Serviços, Contato)',
        'Apresentação detalhada do catálogo de serviços',
        'Formulários estruturados com envio por e-mail',
        'Design premium exclusivo com tipografia refinada',
        'Configurações completas de SEO on-page',
        'Manutenção técnica mensal com atualizações e suporte'
      ]
    },
    {
      name: 'Sistema de Agendamento ou Pedidos',
      badge: 'Operação Própria',
      forWhom: 'Para negócios que necessitam de reservas online de horários, pedidos próprios ou um fluxo operacional estruturado (escopo detalhado sob medida).',
      stdImpl: 'R$ 2.997',
      fndImpl: 'R$ 1.798',
      saveImpl: 'R$ 1.199',
      stdMonthly: 'R$ 397',
      fndMonthly: 'R$ 238',
      saveMonthly: 'R$ 159',
      features: [
        'Calendário de agendamento online ou catálogo de pedidos',
        'Operação independente sem pagamento de comissões por venda',
        'Painel administrativo para controle e gestão diária',
        'Notificações instantâneas de novos pedidos/agendamentos',
        'Integração opcional de pagamentos (custos de gateway à parte)',
        'Suporte contínuo para operação diária e manutenção'
      ]
    },
    {
      name: 'Automação com IA',
      badge: 'Eficiência Máxima',
      forWhom: 'Para empresas que precisam automatizar a triagem de leads, fluxos de atendimento inicial, notificações ou integrações entre sistemas suportados.',
      stdImpl: 'R$ 3.997',
      fndImpl: 'R$ 2.398',
      saveImpl: 'R$ 1.599',
      stdMonthly: 'R$ 597',
      fndMonthly: 'R$ 358',
      saveMonthly: 'R$ 239',
      features: [
        'Triagem automatizada de contatos e dúvidas frequentes',
        'Integração com bases de conhecimento da sua empresa',
        'Fluxos automáticos de notificação e follow-up',
        'Encaminhamento qualificado de clientes para sua equipe',
        'Painel para visualização e acompanhamento dos leads',
        'Acompanhamento mensal com ajustes nos fluxos de automação'
      ]
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Etapa 1 — Conte-nos sobre seu negócio',
      desc: 'O primeiro passo é entender seus objetivos, suas necessidades e os desafios operacionais da sua empresa.'
    },
    {
      num: '02',
      title: 'Etapa 2 — Receba sua proposta',
      desc: 'Apresentamos uma proposta clara com escopo detalhado, funcionalidades, investimento transparente e prazo estimado.'
    },
    {
      num: '03',
      title: 'Etapa 3 — Desenvolvimento e validação',
      desc: 'Desenvolvemos a solução acordada em código limpo e validamos cada funcionalidade antes da entrega final.'
    },
    {
      num: '04',
      title: 'Etapa 4 — Lançamento e suporte',
      desc: 'Após a aprovação e publicação, oferecemos acompanhamento contínuo e suporte conforme o plano contratado.'
    }
  ];

  const faqs = [
    {
      q: 'Quanto custa criar um site profissional?',
      a: 'O investimento depende do tipo de projeto e das funcionalidades necessárias. Nesta oferta de lançamento, os 10 primeiros clientes elegíveis recebem 40% de desconto na implementação e no plano mensal contratado.'
    },
    {
      q: 'O que está incluído no plano mensal?',
      a: 'O plano mensal inclui os serviços de manutenção e suporte descritos na proposta contratada. Funcionalidades adicionais, novos projetos e serviços de terceiros podem ser cobrados separadamente.'
    },
    {
      q: 'Posso solicitar um sistema personalizado?',
      a: 'Sim. Desenvolvemos soluções sob medida de acordo com os objetivos, as funcionalidades e o orçamento de cada empresa. Projetos personalizados passam por uma avaliação antes da apresentação da proposta.'
    },
    {
      q: 'A automação com IA funciona automaticamente?',
      a: 'Depende da solução contratada. Cada automação precisa ser configurada, integrada e testada de acordo com os serviços utilizados e as regras definidas para o negócio.'
    },
    {
      q: 'Como funciona a oferta para os 10 primeiros clientes?',
      a: 'Os 10 primeiros clientes elegíveis que assinarem um contrato de prestação de serviços recebem 40% de desconto na implementação e no plano mensal durante os primeiros 12 meses, conforme as condições do contrato.'
    },
    {
      q: 'Existem custos adicionais?',
      a: 'Podem existir custos com domínio, hospedagem, APIs, plataformas externas, ferramentas premium, mensagens e processamento de pagamentos. Esses valores serão informados quando forem aplicáveis.'
    },
    {
      q: 'Como começo meu projeto?',
      a: 'Entre em contato para explicar suas necessidades. Após entendermos o projeto, apresentaremos uma proposta com o escopo, os valores e as condições de contratação.'
    }
  ];

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#090D16] text-[#FFFFFF]' : 'bg-[#F8FAFC] text-slate-900'} font-sans antialiased selection:bg-blue-600 selection:text-white`}>
      
      {/* Top Header specifically for Brazilian Page */}
      <header className={`sticky top-0 z-40 transition-colors border-b ${
        isDark ? 'bg-[#090D16]/95 backdrop-blur-md border-[#1C2739]' : 'bg-white/95 backdrop-blur-md border-slate-200 shadow-xs'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a 
              href="/br/" 
              className="flex items-center gap-2.5 group"
            >
              <img 
                src="https://raw.githubusercontent.com/alansmorais/alansmsolutions/refs/heads/main/Logo_Transparent.png" 
                alt="AlanSM Solutions Logo" 
                className="w-8 h-8 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-sm sm:text-base tracking-tight leading-tight">
                  AlanSM Solutions
                </span>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                  Brasil
                </span>
              </div>
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#8FA8C7]">
            <a href="#solucoes" className="hover:text-white transition-colors">Soluções</a>
            <a href="#precos" className="hover:text-white transition-colors">Planos & Preços</a>
            <a href="#oferta" className="text-blue-400 hover:text-blue-300 transition-colors">Oferta de Lançamento</a>
            <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
            <a href="#faq" className="hover:text-white transition-colors">Dúvidas</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#orcamento"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-600/20"
            >
              Solicitar Orçamento
            </a>
            {onNavigateHome && (
              <button
                type="button"
                onClick={onNavigateHome}
                className={`p-2 rounded-xl text-xs font-semibold border transition-colors ${
                  isDark ? 'border-[#1C2739] text-[#8FA8C7] hover:text-white hover:bg-[#0C1327]' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title="Voltar ao site internacional"
              >
                <Globe className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION — Enhanced 2-column Desktop / Stacked Mobile with Visual Composition */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">
        {/* Subtle radial background glow accent */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 pointer-events-none">
          <div className="w-[680px] h-[400px] bg-gradient-to-tr from-blue-600/15 via-indigo-500/10 to-transparent blur-[120px] rounded-full" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Offer Badge, Descriptions & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Founding Client Offer Pill Badge */}
            <div className="inline-flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-6 bg-blue-500/10 border border-blue-500/30 text-blue-300 shadow-sm">
              <span className="flex items-center gap-1.5 text-blue-400">
                <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse shrink-0" />
                OFERTA DE LANÇAMENTO — PRIMEIROS 10 CLIENTES
              </span>
              <span className="hidden sm:inline text-slate-500">•</span>
              <span className="text-emerald-400 font-extrabold">
                40% de desconto na implementação e no plano mensal
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12] mb-6">
              Sua empresa merece trabalhar de forma <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                mais inteligente.
              </span>
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0 ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
              Criamos sites profissionais, sistemas de agendamento e pedidos, automações com inteligência artificial e soluções digitais sob medida para ajudar sua empresa a crescer.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8">
              <a
                href="#orcamento"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 group cursor-pointer"
              >
                Solicitar orçamento
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#solucoes"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border transition-colors ${
                  isDark 
                    ? 'bg-[#0C1327] hover:bg-[#101A31] border-[#1C2739] text-[#FFFFFF]' 
                    : 'bg-white hover:bg-slate-50 border-slate-300 text-slate-900 shadow-2xs'
                }`}
              >
                Conhecer soluções
              </a>
              {hasValidWhatsapp && (
                <a
                  href={getWhatsAppUrl() || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Direto
                </a>
              )}
            </div>

            {/* Micro-Trust Pillars */}
            <div className="pt-6 border-t border-[#1C2739]/60 grid grid-cols-3 gap-3 text-left">
              <div>
                <div className="text-white text-xs font-bold flex items-center gap-1.5 mb-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Sob Medida</span>
                </div>
                <p className="text-[11px] text-[#8FA8C7] leading-tight">Projetos alinhados à sua identidade e operação.</p>
              </div>
              <div>
                <div className="text-white text-xs font-bold flex items-center gap-1.5 mb-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Taxa 0%</span>
                </div>
                <p className="text-[11px] text-[#8FA8C7] leading-tight">Sistemas próprios sem comissões por pedido.</p>
              </div>
              <div>
                <div className="text-white text-xs font-bold flex items-center gap-1.5 mb-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Suporte Direto</span>
                </div>
                <p className="text-[11px] text-[#8FA8C7] leading-tight">Atendimento contínuo com o desenvolvedor.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Composition with Hero Image & Glassmorphism Badges */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative background glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-20 -z-10" />

              {/* Main Card Container */}
              <div className={`rounded-2xl border overflow-hidden shadow-2xl transition-all ${
                isDark ? 'bg-[#0C1327] border-[#1C2739]' : 'bg-white border-slate-200'
              }`}>
                {/* Mockup Header Bar */}
                <div className={`px-4 py-2.5 border-b flex items-center justify-between text-xs ${
                  isDark ? 'bg-[#090D16]/90 border-[#1C2739] text-[#8FA8C7]' : 'bg-slate-100 border-slate-200 text-slate-500'
                }`}>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-blue-400" />
                    <span>AlanSM Solutions • Plataforma Digital Conectada</span>
                  </div>
                  <div className="w-6" />
                </div>

                {/* Hero Tech Image */}
                <div className="relative group overflow-hidden bg-[#090D16]">
                  <img
                    src={heroImg}
                    alt="Composição visual de produtos digitais, sistemas conectados, websites e automação com inteligência artificial"
                    className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700 ease-out"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Subtle Gradient vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1327] via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Floating Highlight Badges */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#090D16]/85 border border-[#1C2739] text-emerald-400 backdrop-blur-md shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Operação Independente 0% Taxa
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-[#090D16]/90 border border-blue-500/30 text-slate-200 backdrop-blur-md shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Sites • Agendamentos • IA</span>
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-bold bg-blue-600/90 text-white backdrop-blur-md shadow-lg">
                      40% OFF Lançamento
                    </span>
                  </div>
                </div>

              </div>

              {/* Caption */}
              <p className="text-[11px] text-center text-[#8FA8C7] mt-3">
                Conectamos seu site institucional, rotinas de agendamento e automações inteligentes em um só fluxo.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION — Enhanced Image-Supported Cards */}
      <section id="solucoes" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#1C2739]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-3">
            O que construímos
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Soluções completas para a presença e operação da sua empresa
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
            Da primeira impressão na internet à automação de processos diários com tecnologia moderna e suporte dedicado.
          </p>
        </div>

        {/* 2-Column Responsive Service Grid with Visual Mockups */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {services.slice(0, 4).map((service, idx) => (
            <div 
              key={idx}
              className={`rounded-2xl border overflow-hidden transition-all flex flex-col justify-between group ${
                isDark 
                  ? 'bg-[#0C1327] border-[#1C2739] hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-600/5' 
                  : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md'
              }`}
            >
              <div>
                {/* Visual Image Header */}
                {service.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090D16]">
                    <img 
                      src={service.image} 
                      alt={service.imageAlt || service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1327] via-transparent to-transparent opacity-80 pointer-events-none" />
                    
                    {/* Badge on Image */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-[#090D16]/90 border border-[#1C2739] text-blue-400 backdrop-blur-md shadow-md">
                        {service.icon}
                        {service.tag}
                      </span>
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold mb-2.5 tracking-tight text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed mb-5 ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                    {service.desc}
                  </p>
                  
                  <div className="space-y-2 pt-4 border-t border-[#1C2739]/60">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Recursos e Vantagens:
                    </div>
                    {service.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2.5 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectPackageForContact(service.title)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isDark 
                      ? 'bg-[#101A31] hover:bg-blue-600 hover:text-white text-slate-200 border border-[#1C2739]' 
                      : 'bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-900 border border-slate-200'
                  }`}
                >
                  <span>Solicitar este serviço</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 5th Card: Technical Maintenance & Continuous Support (Featured Wide Format) */}
        {services[4] && (
          <div className={`p-6 sm:p-8 rounded-2xl border transition-all ${
            isDark 
              ? 'bg-gradient-to-r from-[#0C1327] via-[#101A31] to-[#0C1327] border-[#1C2739]' 
              : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3">
                  <Wrench className="w-3.5 h-3.5 text-emerald-400" />
                  {services[4].tag}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2.5 text-white">
                  {services[4].title}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                  {services[4].desc}
                </p>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  {services[4].items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 text-center lg:text-right pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#1C2739]/60 lg:pl-8">
                <div className="inline-block p-4 rounded-xl bg-[#090D16] border border-[#1C2739] mb-4 text-left w-full sm:w-auto">
                  <div className="text-[11px] font-bold text-white mb-1 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-blue-400" />
                    Tranquilidade Operacional
                  </div>
                  <div className="text-[11px] text-[#8FA8C7]">
                    Incluso em todos os planos mensais contratados.
                  </div>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => handleSelectPackageForContact('Manutenção e Suporte Técnico')}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    Falar sobre suporte para meu projeto
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* FOUNDING CLIENTS OFFER SECTION — 40% OFF */}
      <section id="oferta" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className={`p-8 sm:p-12 rounded-3xl border relative overflow-hidden ${
          isDark 
            ? 'bg-gradient-to-br from-[#0C1327] via-[#0E162E] to-[#090D16] border-blue-500/30' 
            : 'bg-gradient-to-br from-blue-50/70 via-white to-slate-50 border-blue-200 shadow-md'
        }`}>
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Condições Especiais de Entrada
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
                Seja um dos 10 primeiros clientes da AlanSM Solutions Brasil
              </h2>
              <p className={`text-base sm:text-lg leading-relaxed mb-4 ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                Estamos lançando nossa oferta especial para o mercado brasileiro. Os 10 primeiros clientes que assinarem um contrato de prestação de serviços terão 40% de desconto na implementação e no plano mensal contratado.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed mb-8 ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                Uma oportunidade de começar seu projeto digital com um investimento inicial reduzido e contar com suporte contínuo.
              </p>

              {/* Benefits List */}
              <div className="grid sm:grid-cols-2 gap-3.5 mb-8 text-xs sm:text-sm font-medium">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>40% de desconto no valor padrão de implementação</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>40% de desconto na mensalidade durante os primeiros 12 meses</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Acesso total aos entregáveis e escopo acordado</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Contato direto com desenvolvedor sênior para suporte</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Preços transparentes e contrato formal de prestação de serviços</span>
                </div>
              </div>

              {/* Transparent Eligibility Terms Box */}
              <div className={`p-4 rounded-xl text-xs leading-relaxed border ${
                isDark ? 'bg-[#090D16]/80 border-[#1C2739] text-[#8FA8C7]' : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}>
                <strong className="text-white block mb-1">Regras de Elegibilidade e Transparência:</strong>
                A oferta é válida para os primeiros 10 clientes elegíveis que formalizarem e assinarem o contrato de prestação de serviços. A solicitação de orçamento não garante a reserva da vaga; a vaga é confirmada apenas após a assinatura do contrato. O desconto mensal de 40% é mantido durante os primeiros 12 meses de assinatura ativa. Custos eventuais de terceiros (domínio, APIs externas pagas, gateways de pagamento) são descritos na proposta e não estão embutidos na mensalidade técnica.
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="#orcamento"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-md shadow-blue-600/30 text-center cursor-pointer"
                >
                  Garantir proposta com 40% OFF
                </a>
                {hasValidWhatsapp && (
                  <a
                    href={getWhatsAppUrl('Oferta de Lançamento 10 Clientes') || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all text-center"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Tirar dúvidas no WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Visual Breakdown Card of the 40% Offer */}
            <div className="lg:col-span-5">
              <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl ${
                isDark ? 'bg-[#090D16] border-[#1C2739]' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center justify-between border-b border-[#1C2739] pb-4 mb-5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Exemplo Prático</span>
                    <h4 className="text-lg font-black text-white">Pacote Site Profissional</h4>
                  </div>
                  <span className="px-3 py-1 rounded-lg text-xs font-black bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    -40% OFF
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#0C1327] border border-[#1C2739] flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold">Implementação Inicial</div>
                      <div className="text-slate-500 line-through text-xs">De R$ 1.997</div>
                      <div className="text-white text-lg font-black">Por R$ 1.198</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">
                        Economiza R$ 799
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0C1327] border border-[#1C2739] flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold">Mensalidade (12 meses)</div>
                      <div className="text-slate-500 line-through text-xs">De R$ 249/mês</div>
                      <div className="text-white text-lg font-black">Por R$ 149/mês</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">
                        Economiza R$ 100/mês
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 text-[11px] text-[#8FA8C7] leading-relaxed border-t border-[#1C2739]/60">
                    <span className="text-white font-bold block mb-1">Economia total no primeiro ano:</span>
                    R$ 799 (implementação) + R$ 1.200 (12 meses de suporte) = <strong className="text-emerald-400 font-extrabold">R$ 1.999 economizados</strong> em um projeto de alto nível.
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1C2739]">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-3">
                    <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Válido para as 10 primeiras empresas contratantes</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectPackageForContact('Site Profissional (Oferta 40%)')}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    Requisitar proposta neste formato
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRICING SECTION & CARDS */}
      <section id="precos" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#1C2739]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-3">
            Tabela de Investimento
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Planos claros em Reais (BRL) com 40% de desconto
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
            Valores reais comparando o preço padrão e o valor promocional para os 10 primeiros clientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, idx) => (
            <div 
              key={idx}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                pkg.highlight
                  ? isDark 
                    ? 'bg-gradient-to-b from-[#101A31] to-[#0C1327] border-blue-500 shadow-xl shadow-blue-600/15 ring-1 ring-blue-500' 
                    : 'bg-white border-blue-600 shadow-md ring-1 ring-blue-600'
                  : isDark 
                    ? 'bg-[#0C1327] border-[#1C2739] hover:border-slate-700' 
                    : 'bg-white border-slate-200 shadow-sm hover:shadow'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                    pkg.highlight
                      ? 'bg-blue-500 text-white'
                      : isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {pkg.badge}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                    -40% OFF
                  </span>
                </div>

                <h3 className="text-lg font-extrabold tracking-tight mb-2">{pkg.name}</h3>
                <p className={`text-xs leading-relaxed mb-6 min-h-[48px] ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                  {pkg.forWhom}
                </p>

                {/* Implementation Pricing Block */}
                <div className={`p-3.5 rounded-xl border mb-3 ${
                  isDark ? 'bg-[#090D16] border-[#1C2739]' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-0.5">
                    Implementação
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl sm:text-2xl font-black text-white">
                      {pkg.fndImpl}
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      {pkg.stdImpl}
                    </span>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                    Economia de {pkg.saveImpl}
                  </div>
                </div>

                {/* Monthly Service Pricing Block */}
                <div className={`p-3.5 rounded-xl border mb-6 ${
                  isDark ? 'bg-[#090D16] border-[#1C2739]' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-0.5">
                    Plano Mensal (Manutenção & Suporte)
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg sm:text-xl font-black text-white">
                      {pkg.fndMonthly}<span className="text-xs font-normal text-slate-400">/mês</span>
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      {pkg.stdMonthly}/mês
                    </span>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                    Economia de {pkg.saveMonthly}/mês (12 meses)
                  </div>
                </div>

                {/* Features Included */}
                <div className="space-y-2 mb-6">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    O que está incluso:
                  </div>
                  {pkg.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs">
                      <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1C2739]">
                <button
                  type="button"
                  onClick={() => handleSelectPackageForContact(pkg.name)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer ${
                    pkg.highlight
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                      : isDark
                        ? 'bg-[#101A31] hover:bg-blue-600 hover:text-white text-slate-200 border border-[#1C2739]'
                        : 'bg-slate-900 hover:bg-blue-600 text-white'
                  }`}
                >
                  Solicitar orçamento <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-xs text-[#8FA8C7] max-w-2xl mx-auto leading-relaxed">
          * Valores de lançamento com 40% de desconto válidos exclusivamente para os primeiros 10 clientes mediante assinatura de contrato. O desconto mensal de 40% é mantido nos primeiros 12 meses de contrato ativo. Serviços e consumos de APIs externas são discriminados conforme a necessidade.
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="como-funciona" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#1C2739]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-3">
            Processo Claro
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Como funciona do primeiro contato à entrega
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
            Um processo direto, transparente e sem burocracias desnecessárias.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className={`p-6 rounded-2xl border transition-colors relative ${
                isDark ? 'bg-[#0C1327] border-[#1C2739]' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400 font-extrabold text-sm flex items-center justify-center mb-4">
                {step.num}
              </div>
              <h3 className="text-base font-bold mb-2 text-white">{step.title}</h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE REQUEST FORM */}
      <section id="orcamento" className="py-16 px-4 sm:px-6 max-w-4xl mx-auto border-t border-[#1C2739]">
        <div className={`p-8 sm:p-12 rounded-3xl border shadow-xl ${
          isDark ? 'bg-[#0C1327] border-[#1C2739]' : 'bg-white border-slate-200'
        }`}>
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-3">
              Proposta sob medida
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Solicite seu orçamento personalizado
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
              Preencha os dados abaixo para receber uma proposta com escopo detalhado, investimento e prazo.
            </p>
          </div>

          {formSuccess ? (
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Solicitação enviada com sucesso!</h3>
              <p className={`text-sm leading-relaxed max-w-md mx-auto ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
                Recebemos suas informações. A equipe da AlanSM Solutions entrará em contato em breve para conversar sobre seu projeto e apresentar a proposta.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setFormSuccess(false);
                    setFormData({
                      nome: '',
                      empresa: '',
                      email: '',
                      telefone: '',
                      pacote: 'Site Profissional',
                      mensagem: '',
                      ofertaLançamento: true,
                      consentimento: false
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-500 transition-colors cursor-pointer"
                >
                  Enviar nova solicitação
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitForm} className="space-y-5">
              {formError && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={e => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Ex.: Carlos Silva"
                    className={`w-full px-4 py-3 rounded-xl border text-xs outline-none transition-colors ${
                      isDark 
                        ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Nome da Empresa
                  </label>
                  <input
                    type="text"
                    value={formData.empresa}
                    onChange={e => setFormData({ ...formData, empresa: e.target.value })}
                    placeholder="Ex.: Clínica Saúde & Vida"
                    className={`w-full px-4 py-3 rounded-xl border text-xs outline-none transition-colors ${
                      isDark 
                        ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    E-mail Corporativo ou Pessoal *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="carlos@empresa.com.br"
                    className={`w-full px-4 py-3 rounded-xl border text-xs outline-none transition-colors ${
                      isDark 
                        ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    WhatsApp ou Telefone com DDD *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.telefone}
                    onChange={e => setFormData({ ...formData, telefone: e.target.value })}
                    placeholder="(11) 98765-4321"
                    className={`w-full px-4 py-3 rounded-xl border text-xs outline-none transition-colors ${
                      isDark 
                        ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Pacote ou Solução de Interesse *
                </label>
                <select
                  value={formData.pacote}
                  onChange={e => setFormData({ ...formData, pacote: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border text-xs outline-none transition-colors ${
                    isDark 
                      ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                  }`}
                >
                  <option value="Landing Page">Landing Page (De R$ 997 por R$ 598)</option>
                  <option value="Site Profissional">Site Profissional (De R$ 1.997 por R$ 1.198)</option>
                  <option value="Sistema de Agendamento ou Pedidos">Sistema de Agendamento ou Pedidos (De R$ 2.997 por R$ 1.798)</option>
                  <option value="Automação com IA">Automação com IA (De R$ 3.997 por R$ 2.398)</option>
                  <option value="Projeto Sob Medida">Outro / Projeto Personalizado</option>
                </select>
              </div>

              <div>
                <label className="block mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Conte brevemente sobre seu projeto ou necessidades
                </label>
                <textarea
                  rows={3}
                  value={formData.mensagem}
                  onChange={e => setFormData({ ...formData, mensagem: e.target.value })}
                  placeholder="Ex.: Temos uma clínica e precisamos de agendamento online e um site mais rápido para receber novos pacientes..."
                  className={`w-full px-4 py-3 rounded-xl border text-xs outline-none resize-y transition-colors ${
                    isDark 
                      ? 'bg-[#090D16] border-[#1C2739] text-white focus:border-blue-500' 
                      : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-blue-600'
                  }`}
                />
              </div>

              {/* Founding Client Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formData.ofertaLançamento}
                  onChange={e => setFormData({ ...formData, ofertaLançamento: e.target.checked })}
                  className="w-4 h-4 accent-blue-600 rounded mt-0.5 shrink-0"
                />
                <span className="text-xs text-slate-300 leading-snug">
                  Desejo concorrer à <strong>Oferta de Lançamento (40% de desconto)</strong> para os 10 primeiros clientes elegíveis.
                </span>
              </label>

              {/* LGPD Consent */}
              <label className="flex items-start gap-3 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={formData.consentimento}
                  onChange={e => setFormData({ ...formData, consentimento: e.target.checked })}
                  className="w-4 h-4 accent-blue-600 rounded mt-0.5 shrink-0"
                />
                <span className="text-xs text-slate-400 leading-snug">
                  Concordo com o tratamento dos dados fornecidos exclusivamente para o envio do orçamento e contato pela AlanSM Solutions, em conformidade com a LGPD (Lei Geral de Proteção de Dados). *
                </span>
              </label>

              <button
                type="submit"
                disabled={formSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 disabled:opacity-50 mt-4 cursor-pointer"
              >
                {formSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Enviando solicitação...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar solicitação de orçamento</span>
                  </>
                )}
              </button>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 text-center">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  Sem compromisso
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <LockIcon className="w-3.5 h-3.5 text-emerald-400" />
                  Privacidade LGPD Garantida
                </span>
                <span>•</span>
                <span>Resposta em até 24h úteis</span>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 px-4 sm:px-6 max-w-4xl mx-auto border-t border-[#1C2739]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-3">
            Tire suas dúvidas
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
            Perguntas Frequentes
          </h2>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
            Respostas diretas sobre desenvolvimento, planos mensais e a oferta para os primeiros clientes.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx}
                className={`rounded-2xl border transition-colors ${
                  isDark ? 'bg-[#0C1327] border-[#1C2739]' : 'bg-white border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-blue-400' : ''}`} />
                </button>
                {isOpen && (
                  <div className={`px-5 pb-5 pt-1 text-xs sm:text-sm leading-relaxed border-t ${
                    isDark ? 'border-[#1C2739]/60 text-[#8FA8C7]' : 'border-slate-100 text-slate-600'
                  }`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto border-t border-[#1C2739]">
        <div className={`p-8 sm:p-14 rounded-3xl border text-center relative overflow-hidden ${
          isDark 
            ? 'bg-gradient-to-b from-[#0C1327] to-[#090D16] border-[#1C2739]' 
            : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Vamos transformar sua ideia em uma solução digital?
          </h2>
          <p className={`text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed ${isDark ? 'text-[#8FA8C7]' : 'text-slate-600'}`}>
            Conte-nos o que sua empresa precisa e descubra como podemos ajudar com sites, sistemas personalizados e automações inteligentes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-6">
            <a
              href="#orcamento"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Solicitar orçamento
            </a>
            {hasValidWhatsapp && (
              <a
                href={getWhatsAppUrl('Conversa Geral') || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                Falar pelo WhatsApp
              </a>
            )}
          </div>

          <p className="text-[11px] text-[#8FA8C7] max-w-md mx-auto">
            Oferta de lançamento sujeita às condições contratuais e limitada aos 10 primeiros clientes elegíveis.
          </p>
        </div>
      </section>

      {/* Dedicated Brazilian Footer */}
      <footer className={`py-12 px-4 sm:px-6 border-t text-xs ${
        isDark ? 'bg-[#090D16] border-[#1C2739] text-[#8FA8C7]' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img 
              src="https://raw.githubusercontent.com/alansmorais/alansmsolutions/refs/heads/main/Logo_Transparent.png" 
              alt="AlanSM Solutions" 
              className="w-7 h-7 object-contain"
            />
            <div>
              <span className="font-bold text-sm text-white">AlanSM Solutions Brasil</span>
              <p className="text-[11px] text-slate-400">Desenvolvimento de Sistemas, Sites e Automação com IA</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
            <a href="#solucoes" className="hover:text-white transition-colors">Soluções</a>
            <a href="#precos" className="hover:text-white transition-colors">Preços</a>
            <a href="#oferta" className="hover:text-white transition-colors">Oferta 40%</a>
            <a href="#orcamento" className="hover:text-white transition-colors">Contato</a>
            {onNavigateHome && (
              <button 
                type="button" 
                onClick={onNavigateHome}
                className="hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
              >
                Site Internacional (PL / EN)
              </button>
            )}
          </div>

          <div className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} AlanSM Solutions. Todos os direitos reservados.
          </div>
        </div>
      </footer>

    </div>
  );
};

// Internal mini-icon for form
const LockIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);
