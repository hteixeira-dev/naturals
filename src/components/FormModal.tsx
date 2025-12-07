'use client'

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useSearchParams } from 'next/navigation';
import { Sora, DM_Sans } from "next/font/google";
import Image from "next/image";

const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "600", "700"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["600"] });

type FormData = {
  name: string;
  email: string;
  phone: string;
  ddi: { value: string; label: string; flag: string };
  age: string;
  current_moment: { value: string; label: string };
  main_obstacle: { value: string; label: string };
};

type FormModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const countryOptions = [
  { value: '55', label: 'Brasil', flag: '🇧🇷' },
  { value: '1', label: 'EUA/Canadá', flag: '🇺🇸' },
  { value: '351', label: 'Portugal', flag: '🇵🇹' },
  { value: '34', label: 'Espanha', flag: '🇪🇸' },
  { value: '33', label: 'França', flag: '🇫🇷' },
  { value: '49', label: 'Alemanha', flag: '🇩🇪' },
  { value: '39', label: 'Itália', flag: '🇮🇹' },
  { value: '44', label: 'Reino Unido', flag: '🇬🇧' },
];

const dddOptions = [
  { value: '11', label: '11 - São Paulo (SP)' },
  { value: '12', label: '12 - São José dos Campos (SP)' },
  { value: '13', label: '13 - Santos (SP)' },
  { value: '14', label: '14 - Bauru (SP)' },
  { value: '15', label: '15 - Sorocaba (SP)' },
  { value: '16', label: '16 - Ribeirão Preto (SP)' },
  { value: '17', label: '17 - São José do Rio Preto (SP)' },
  { value: '18', label: '18 - Presidente Prudente (SP)' },
  { value: '19', label: '19 - Campinas (SP)' },
  { value: '21', label: '21 - Rio de Janeiro (RJ)' },
  { value: '22', label: '22 - Campos dos Goytacazes (RJ)' },
  { value: '24', label: '24 - Petrópolis (RJ)' },
  { value: '27', label: '27 - Vitória (ES)' },
  { value: '28', label: '28 - Cachoeiro de Itapemirim (ES)' },
  { value: '31', label: '31 - Belo Horizonte (MG)' },
  { value: '32', label: '32 - Juiz de Fora (MG)' },
  { value: '33', label: '33 - Governador Valadares (MG)' },
  { value: '34', label: '34 - Uberlândia (MG)' },
  { value: '35', label: '35 - Poços de Caldas (MG)' },
  { value: '37', label: '37 - Divinópolis (MG)' },
  { value: '38', label: '38 - Montes Claros (MG)' },
  { value: '41', label: '41 - Curitiba (PR)' },
  { value: '42', label: '42 - Ponta Grossa (PR)' },
  { value: '43', label: '43 - Londrina (PR)' },
  { value: '44', label: '44 - Maringá (PR)' },
  { value: '45', label: '45 - Foz do Iguaçu (PR)' },
  { value: '46', label: '46 - Francisco Beltrão (PR)' },
  { value: '47', label: '47 - Joinville (SC)' },
  { value: '48', label: '48 - Florianópolis (SC)' },
  { value: '49', label: '49 - Chapecó (SC)' },
  { value: '51', label: '51 - Porto Alegre (RS)' },
  { value: '53', label: '53 - Pelotas (RS)' },
  { value: '54', label: '54 - Caxias do Sul (RS)' },
  { value: '55', label: '55 - Santa Maria (RS)' },
  { value: '61', label: '61 - Brasília (DF)' },
  { value: '62', label: '62 - Goiânia (GO)' },
  { value: '63', label: '63 - Palmas (TO)' },
  { value: '64', label: '64 - Rio Verde (GO)' },
  { value: '65', label: '65 - Cuiabá (MT)' },
  { value: '66', label: '66 - Rondonópolis (MT)' },
  { value: '67', label: '67 - Campo Grande (MS)' },
  { value: '68', label: '68 - Rio Branco (AC)' },
  { value: '69', label: '69 - Porto Velho (RO)' },
  { value: '71', label: '71 - Salvador (BA)' },
  { value: '73', label: '73 - Ilhéus (BA)' },
  { value: '74', label: '74 - Juazeiro (BA)' },
  { value: '75', label: '75 - Feira de Santana (BA)' },
  { value: '77', label: '77 - Barreiras (BA)' },
  { value: '79', label: '79 - Aracaju (SE)' },
  { value: '81', label: '81 - Recife (PE)' },
  { value: '87', label: '87 - Petrolina (PE)' },
  { value: '82', label: '82 - Maceió (AL)' },
  { value: '83', label: '83 - João Pessoa (PB)' },
  { value: '84', label: '84 - Natal (RN)' },
  { value: '85', label: '85 - Fortaleza (CE)' },
  { value: '88', label: '88 - Juazeiro do Norte (CE)' },
  { value: '86', label: '86 - Teresina (PI)' },
  { value: '89', label: '89 - Picos (PI)' },
  { value: '98', label: '98 - São Luís (MA)' },
  { value: '99', label: '99 - Imperatriz (MA)' },
  { value: '96', label: '96 - Macapá (AP)' },
  { value: '95', label: '95 - Boa Vista (RR)' },
  { value: '97', label: '97 - Manaus (AM)' },
  { value: '92', label: '92 - Manaus (AM)' },
];

const currentMomentOptions = [
  { value: 'treino_bastante_sem_resultado', label: 'Já treino há bastante tempo, mas não estou vendo mais resultados' },
  { value: 'treino_com_resultado_proximo_nivel', label: 'Já treino e tenho resultado, mas quero ir para outro nível' },
  { value: 'treino_pouco_acelerar', label: 'Treino há pouco tempo, mas quero acelerar meus resultados' },
  { value: 'nao_treino_comecar_certo', label: 'Não treino mas quero começar do jeito certo' },
];

const mainObstacleOptions = [
  { value: 'falta_constancia', label: 'Não consigo manter a constância (falta de disciplina)' },
  { value: 'falta_conhecimento', label: 'Não sei como organizar minha divisão de treino e minha dieta (não tenho conhecimento)' },
  { value: 'sem_resultados', label: 'Não estou vendo resultados mesmo fazendo uma dieta e treino que eu montei' },
  { value: 'falta_dinheiro', label: 'Não tenho dinheiro para pagar academia, fazer dieta corretamente e ainda suplementar' },
  { value: 'vergonha', label: 'Sinto vergonha, não sei fazer os exercícios corretamente' },
  { value: 'descontrolado_sobrepeso', label: 'Sou muito descontrolado, estou com sobrepeso' },
];

export default function FormModal({ isOpen, onClose }: FormModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    ddi: countryOptions[0],
    age: '',
    current_moment: { value: '', label: '' },
    main_obstacle: { value: '', label: '' },
  });
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const searchParams = useSearchParams();

  // lock scroll + safe-area
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [isOpen]);

  // reset
  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setFormData({
        name: '',
        email: '',
        phone: '',
        ddi: countryOptions[0],
        age: '',
        current_moment: { value: '', label: '' },
        main_obstacle: { value: '', label: '' },
      });
      setShowSuccess(false);
      setDropdownOpen(null);
    }
  }, [isOpen]);

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Erro ao enviar formulário');
      return response.json();
    },
    onSuccess: () => {
      setShowSuccess(true);
      toast.success('Formulário enviado com sucesso!');
      setTimeout(() => {
        const message = encodeURIComponent(
          `Olá! Acabei de preencher o formulário no site e gostaria de saber mais sobre o Protocolo NATURALS.`
        );
        window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
        onClose();
      }, 2000);
    },
    onError: (error) => {
      toast.error('Erro ao enviar formulário. Tente novamente.');
      console.error('Form submission error:', error);
    },
  });

  const handleSubmit = () => submitMutation.mutate(formData);
  const handleNextStep = () => setStep((s) => (s === 1 ? 2 : (handleSubmit(), s)));

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 py-6 md:p-6 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      style={{
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={`
          relative w-full rounded-3xl border border-white/10 shadow-2xl
          bg-gradient-to-br from-[#0a0f0d]/95 via-[#0c1a12]/95 to-[#0a0f0d]/95
          transform transition-all duration-300
          ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}
          modal-panel
        `}
        style={{
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)',
          maxWidth: 'min(100%, 36rem)',
          maxHeight: 'calc(100svh - 2rem)',
          overflow: 'hidden',
        }}
      >
        {/* header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3 md:px-6 md:py-4 bg-[#0a0f0d]/70 backdrop-blur-md rounded-t-3xl">
          <div className="flex items-center gap-3">
            <Image src="/hero/logo.png" alt="NaturalsClub" width={108} height={26} className="opacity-95" priority />
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            <X size={18} />
          </button>
        </div>

        {/* body (scroll) */}
        <div className="px-5 md:px-8 pb-6 md:pb-8 overflow-y-auto" style={{ maxHeight: 'calc(100svh - 3.25rem)' }}>
          {!showSuccess ? (
            <>
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className={`${sora.className} text-xl md:text-2xl font-bold text-white text-center mb-2`}>Vamos começar!</h2>
                    <p className={`${sora.className} text-white/80 text-center text-xs md:text-sm mb-6`}>
                      Preencha seus dados para receber seu planejamento personalizado
                    </p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Nome completo"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all`}
                    />

                    <input
                      type="email"
                      placeholder="E-mail"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all`}
                    />

                    {/* telefone */}
                    <div className="flex flex-col xs:flex-row gap-3">
                      <div className="relative flex-shrink-0 xs:w-[128px] w-full">
                        <button
                          type="button"
                          onClick={() => setDropdownOpen(dropdownOpen === 'country' ? null : 'country')}
                          className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all flex items-center justify-between`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="text-lg"> {formData.ddi.flag} </span>
                            <span className="text-sm">+{formData.ddi.value}</span>
                          </span>
                          <svg className={`w-4 h-4 text-white/60 transition-transform ${dropdownOpen === 'country' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        {dropdownOpen === 'country' && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-[#0a0f0d]/95 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl z-20 max-h-60 overflow-y-auto">
                            {countryOptions.map((option) => (
                              <button
                                key={option.value}
                                type="button"
                                onClick={() => { setFormData({ ...formData, ddi: option }); setDropdownOpen(null); }}
                                className={`${sora.className} w-full p-3 text-left hover:bg-white/10 transition-colors flex items-center gap-3 text-white text-sm first:rounded-t-2xl last:rounded-b-2xl`}
                              >
                                <span className="text-lg">{option.flag}</span>
                                <span className="text-sm">+{option.value} ({option.label})</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <input
                        type="tel"
                        placeholder="Número do telefone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                        className={`${sora.className} flex-1 min-w-0 p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all`}
                      />
                    </div>

                    <button
                      onClick={handleNextStep}
                      disabled={!formData.name || !formData.email || !formData.phone}
                      className={`${dmSans.className} w-full font-semibold py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
                      style={{
                        background: "linear-gradient(91.55deg, #28A263 -31.95%, #0F3C25 104.03%)",
                        border: "2px solid #005127",
                        boxShadow: "inset 0 0 25px rgba(0,0,0,0.4), 0 0 30px rgba(40,162,99,0.2)",
                        color: "#FFFFFF",
                      }}
                    >
                      COMEÇAR
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className={`${sora.className} text-xl md:text-2xl font-bold text-white text-center mb-2`}>Quase lá!</h2>
                    <p className={`${sora.className} text-white/80 text-center text-xs md:text-sm mb-6`}>
                      Algumas informações para personalizar seu plano
                    </p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="number"
                      placeholder="Qual a sua idade?"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all`}
                    />

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(dropdownOpen === 'current_moment' ? null : 'current_moment')}
                        className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-left border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all flex items-center justify-between`}
                      >
                        <span className={formData.current_moment.label ? 'text-white' : 'text-white/60'}>
                          {formData.current_moment.label || 'Qual é o seu momento atual?'}
                        </span>
                        <svg className={`w-5 h-5 text-white/60 transition-transform ${dropdownOpen === 'current_moment' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {dropdownOpen === 'current_moment' && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-[#0a0f0d]/95 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl z-20 max-h-60 overflow-y-auto">
                          {currentMomentOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => { setFormData({ ...formData, current_moment: option }); setDropdownOpen(null); }}
                              className={`${sora.className} w-full p-4 text-left hover:bg-white/10 transition-colors text-white text-sm first:rounded-t-2xl last:rounded-b-2xl`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(dropdownOpen === 'main_obstacle' ? null : 'main_obstacle')}
                        className={`${sora.className} w-full p-4 rounded-2xl bg-white/10 backdrop-blur-sm text-left border border-white/20 focus:outline-none focus:border-[#28A263] focus:ring-2 focus:ring-[#28A263]/20 transition-all flex items-center justify-between`}
                      >
                        <span className={formData.main_obstacle.label ? 'text-white' : 'text-white/60'}>
                          {formData.main_obstacle.label || 'Qual é o seu principal obstáculo?'}
                        </span>
                        <svg className={`w-5 h-5 text-white/60 transition-transform ${dropdownOpen === 'main_obstacle' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {dropdownOpen === 'main_obstacle' && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-[#0a0f0d]/95 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl z-20 max-h-60 overflow-y-auto">
                          {mainObstacleOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => { setFormData({ ...formData, main_obstacle: option }); setDropdownOpen(null); }}
                              className={`${sora.className} w-full p-4 text-left hover:bg-white/10 transition-colors text-white text-sm first:rounded-t-2xl last:rounded-b-2xl`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep(1)}
                        className={`${dmSans.className} flex-1 font-semibold py-3 md:py-4 rounded-2xl transition-all duration-300 text-white border-2 border-white/20 hover:border-white/40 hover:bg-white/5`}
                      >
                        VOLTAR
                      </button>

                      <button
                        onClick={handleNextStep}
                        disabled={!formData.age || !formData.current_moment.value || !formData.main_obstacle.value || submitMutation.isPending}
                        className={`${dmSans.className} flex-1 font-semibold py-3 md:py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
                        style={{
                          background: "linear-gradient(91.55deg, #28A263 -31.95%, #0F3C25 104.03%)",
                          border: "2px solid #005127",
                          boxShadow: "inset 0 0 25px rgba(0,0,0,0.4), 0 0 30px rgba(40,162,99,0.2)",
                          color: "#FFFFFF",
                        }}
                      >
                        {submitMutation.isPending ? 'ENVIANDO...' : 'FINALIZAR'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className={`${sora.className} text-[11px] md:text-xs text-white/50 text-center leading-relaxed mt-6 pt-6 border-t border-white/10`}>
                De acordo com as Leis 12.965/2014 e 13.709/2018, autorizo a Naturals Produtos Digitais LTDA a enviar comunicações por e-mail ou qualquer outro meio. Além disso, concordo com a sua política de privacidade.
                <br /><br />
                <strong>Naturals Club © 2025. Todos os direitos reservados.</strong><br />
                Naturals Produtos Digitais LTDA. CNPJ: 50.619.367/0001-66
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className={`${sora.className} text-lg md:text-xl font-bold text-white mb-2`}>Formulário enviado!</h3>
              <p className={`${sora.className} text-white/80 text-sm`}>Redirecionando para o WhatsApp...</p>
            </div>
          )}
        </div>
      </div>

      {/* tiny tuning */}
      <style jsx>{`
        @media (max-width: 360px) {
          .modal-panel { border-radius: 22px; }
        }
      `}</style>
    </div>
  );
}
