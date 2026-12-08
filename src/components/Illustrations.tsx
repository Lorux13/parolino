import React from 'react';

interface IllustrationProps {
  id: string;
  className?: string;
}

export const Illustration: React.FC<IllustrationProps> = ({
  id,
  className = 'w-24 h-24',
}) => {
  return (
    <div className={`${className} select-none flex items-center justify-center shrink-0`}>
      {renderSvg(id)}
    </div>
  );
};

function renderSvg(id: string): React.ReactNode {
  switch (id) {
    // ================= SUBJECTS (PEOPLE & ANIMALS) =================
    case 'papa':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <path d="M24 108 C26 84, 94 84, 96 108 Z" fill="#0284C7" />
          <path d="M48 87 L60 102 L72 87 Z" fill="#BAE6FD" />
          <circle cx="60" cy="56" r="24" fill="#FDBA74" />
          <circle cx="36" cy="57" r="5" fill="#FB923C" />
          <circle cx="84" cy="57" r="5" fill="#FB923C" />
          <path d="M36 52 C34 30, 86 28, 84 52 C80 40, 68 38, 56 40 C45 41, 39 46, 36 52 Z" fill="#334155" />
          <path d="M41 62 C41 78, 79 78, 79 62 C74 67, 46 67, 41 62 Z" fill="#475569" opacity="0.35" />
          <path d="M51 66 Q60 74 69 66" stroke="#7C2D12" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="51" cy="54" r="3.2" fill="#1E293B" />
          <circle cx="69" cy="54" r="3.2" fill="#1E293B" />
          <rect x="43" y="48" width="16" height="12" rx="4" stroke="#1E293B" strokeWidth="2.5" fill="none" />
          <rect x="61" y="48" width="16" height="12" rx="4" stroke="#1E293B" strokeWidth="2.5" fill="none" />
          <line x1="59" y1="53" x2="61" y2="53" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );

    case 'mamma':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFE4E6" />
          <path d="M32 52 C28 82, 34 96, 42 98 L78 98 C86 96, 92 82, 88 52 Z" fill="#FACC15" />
          <path d="M26 108 C30 85, 90 85, 94 108 Z" fill="#E11D48" />
          <circle cx="60" cy="56" r="22" fill="#FED7AA" />
          <path d="M37 52 C38 30, 82 30, 83 52 C74 42, 62 39, 37 52 Z" fill="#EAB308" />
          <circle cx="46" cy="61" r="4" fill="#FDA4AF" opacity="0.7" />
          <circle cx="74" cy="61" r="4" fill="#FDA4AF" opacity="0.7" />
          <path d="M52 65 Q60 72 68 65" stroke="#9F1239" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="51" cy="55" r="3" fill="#1E293B" />
          <circle cx="69" cy="55" r="3" fill="#1E293B" />
        </svg>
      );

    case 'bambino':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <path d="M30 108 C34 86, 86 86, 90 108 Z" fill="#10B981" />
          <path d="M36 98 L84 98" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="60" cy="58" r="22" fill="#FED7AA" />
          <circle cx="38" cy="59" r="4.5" fill="#FDBA74" />
          <circle cx="82" cy="59" r="4.5" fill="#FDBA74" />
          <path d="M38 52 C40 32, 80 32, 82 52 C73 44, 48 44, 38 52 Z" fill="#B45309" />
          <path d="M56 35 Q60 25 67 34" stroke="#B45309" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="51" cy="56" r="3.3" fill="#1E293B" />
          <circle cx="69" cy="56" r="3.3" fill="#1E293B" />
          <circle cx="45" cy="63" r="3.8" fill="#FCA5A5" opacity="0.7" />
          <circle cx="75" cy="63" r="3.8" fill="#FCA5A5" opacity="0.7" />
          <path d="M50 65 Q60 76 70 65 Z" fill="#EF4444" />
        </svg>
      );

    case 'bambina':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FCE7F3" />
          {/* Pigtails */}
          <circle cx="30" cy="52" r="11" fill="#78350F" />
          <circle cx="90" cy="52" r="11" fill="#78350F" />
          <path d="M30 108 C34 86, 86 86, 90 108 Z" fill="#8B5CF6" />
          <circle cx="60" cy="58" r="22" fill="#FED7AA" />
          <path d="M38 53 C40 33, 80 33, 82 53 C70 43, 50 43, 38 53 Z" fill="#78350F" />
          <circle cx="39" cy="48" r="4" fill="#EC4899" />
          <circle cx="81" cy="48" r="4" fill="#EC4899" />
          <circle cx="51" cy="57" r="3.2" fill="#1E293B" />
          <circle cx="69" cy="57" r="3.2" fill="#1E293B" />
          <path d="M51 66 Q60 74 69 66" stroke="#9F1239" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'nonno':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0E7FF" />
          <path d="M25 108 C28 84, 92 84, 95 108 Z" fill="#4F46E5" />
          <circle cx="60" cy="57" r="23" fill="#FDBA74" />
          {/* Silver side hair */}
          <path d="M35 54 C33 40, 42 36, 44 48 Z" fill="#CBD5E1" />
          <path d="M85 54 C87 40, 78 36, 76 48 Z" fill="#CBD5E1" />
          <circle cx="51" cy="54" r="3" fill="#1E293B" />
          <circle cx="69" cy="54" r="3" fill="#1E293B" />
          {/* White friendly mustache */}
          <path d="M46 65 Q53 60 60 64 Q67 60 74 65 Q67 70 60 67 Q53 70 46 65 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M53 70 Q60 75 67 70" stroke="#7C2D12" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'nonna':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#F3E8FF" />
          {/* Silver bun */}
          <circle cx="60" cy="26" r="12" fill="#CBD5E1" />
          <path d="M26 108 C30 85, 90 85, 94 108 Z" fill="#9333EA" />
          <circle cx="60" cy="58" r="22" fill="#FED7AA" />
          <path d="M38 54 C38 33, 82 33, 82 54 C72 44, 48 44, 38 54 Z" fill="#E2E8F0" />
          <circle cx="51" cy="56" r="6.5" stroke="#64748B" strokeWidth="2.2" fill="none" />
          <circle cx="69" cy="56" r="6.5" stroke="#64748B" strokeWidth="2.2" fill="none" />
          <line x1="57.5" y1="56" x2="62.5" y2="56" stroke="#64748B" strokeWidth="2.2" />
          <circle cx="51" cy="56" r="2.5" fill="#1E293B" />
          <circle cx="69" cy="56" r="2.5" fill="#1E293B" />
          <path d="M52 67 Q60 73 68 67" stroke="#9F1239" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'cane':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <ellipse cx="32" cy="56" rx="11" ry="22" transform="rotate(15 32 56)" fill="#92400E" />
          <ellipse cx="88" cy="56" rx="11" ry="22" transform="rotate(-15 88 56)" fill="#92400E" />
          <circle cx="60" cy="58" r="27" fill="#D97706" />
          <ellipse cx="60" cy="67" rx="16" ry="13" fill="#FEF3C7" />
          <ellipse cx="60" cy="62" rx="6.5" ry="4.8" fill="#1E293B" />
          <path d="M55 74 Q60 86 65 74 Z" fill="#FB7185" />
          <path d="M52 71 Q60 77 68 71" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="50" r="3.8" fill="#1E293B" />
          <circle cx="72" cy="50" r="3.8" fill="#1E293B" />
          <circle cx="49" cy="49" r="1.2" fill="#FFFFFF" />
          <circle cx="73" cy="49" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case 'gatto':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFEDD5" />
          <polygon points="32,52 36,24 54,40" fill="#FB923C" />
          <polygon points="88,52 84,24 66,40" fill="#FB923C" />
          <polygon points="36,48 39,30 50,41" fill="#FDA4AF" />
          <polygon points="84,48 81,30 70,41" fill="#FDA4AF" />
          <ellipse cx="60" cy="62" rx="28" ry="24" fill="#FB923C" />
          <line x1="60" y1="38" x2="60" y2="46" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="48" cy="58" r="4" fill="#1E293B" />
          <circle cx="72" cy="58" r="4" fill="#1E293B" />
          <polygon points="56,66 64,66 60,71" fill="#F43F5E" />
          <path d="M53 73 Q60 78 67 73" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <line x1="22" y1="64" x2="38" y2="66" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="22" y1="71" x2="38" y2="70" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="98" y1="64" x2="82" y2="66" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="98" y1="71" x2="82" y2="70" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'coniglio':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FCE7F3" />
          <ellipse cx="47" cy="34" rx="8" ry="22" transform="rotate(-8 47 34)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="73" cy="34" rx="8" ry="22" transform="rotate(8 73 34)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="47" cy="35" rx="4" ry="14" transform="rotate(-8 47 35)" fill="#F9A8D4" />
          <ellipse cx="73" cy="35" rx="4" ry="14" transform="rotate(8 73 35)" fill="#F9A8D4" />
          <circle cx="60" cy="68" r="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="50" cy="64" r="3.5" fill="#1E293B" />
          <circle cx="70" cy="64" r="3.5" fill="#1E293B" />
          <ellipse cx="60" cy="72" rx="4.5" ry="3.2" fill="#F472B6" />
          <rect x="57" y="77" width="6" height="6" rx="1.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        </svg>
      );

    case 'cavallo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DCFCE7" />
          <path d="M44 26 C30 38, 28 66, 36 88 L48 84 Z" fill="#451A03" />
          <path d="M44 96 L46 42 C46 28, 70 28, 76 42 L88 68 C90 76, 82 84, 72 82 L60 76 L58 96 Z" fill="#92400E" />
          <polygon points="48,33 44,18 56,28" fill="#78350F" />
          <polygon points="60,31 64,18 70,32" fill="#78350F" />
          <ellipse cx="81" cy="73" rx="9" ry="8" fill="#FDE68A" />
          <circle cx="83" cy="71" r="2.2" fill="#451A03" />
          <circle cx="63" cy="48" r="3.6" fill="#1E293B" />
        </svg>
      );

    case 'pesce':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#CFFAFE" />
          <polygon points="84,60 104,42 100,60 104,78" fill="#0284C7" />
          <path d="M52 40 Q62 24 72 41 Z" fill="#38BDF8" />
          <path d="M54 80 Q64 94 72 79 Z" fill="#38BDF8" />
          <ellipse cx="56" cy="60" rx="30" ry="21" fill="#F97316" />
          <path d="M54 40 Q48 60 54 80" stroke="#FED7AA" strokeWidth="6" fill="none" />
          <path d="M68 43 Q63 60 68 77" stroke="#FED7AA" strokeWidth="5" fill="none" />
          <circle cx="38" cy="55" r="4.5" fill="#FFFFFF" />
          <circle cx="37" cy="55" r="2.5" fill="#1E293B" />
        </svg>
      );

    case 'uccello':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          {/* Tail & Body */}
          <polygon points="24,70 42,62 38,78" fill="#0284C7" />
          <ellipse cx="60" cy="64" rx="24" ry="20" fill="#38BDF8" />
          <ellipse cx="60" cy="70" rx="16" ry="12" fill="#FEF08A" />
          {/* Wing */}
          <ellipse cx="56" cy="60" rx="13" ry="8" transform="rotate(-15 56 60)" fill="#0284C7" />
          {/* Beak & Eye */}
          <polygon points="82,56 98,61 82,66" fill="#F59E0B" />
          <circle cx="72" cy="55" r="3.5" fill="#1E293B" />
          <line x1="55" y1="84" x2="52" y2="96" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <line x1="65" y1="84" x2="68" y2="96" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'tartaruga':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DCFCE7" />
          {/* Legs & Head */}
          <circle cx="88" cy="58" r="12" fill="#4ADE80" />
          <circle cx="92" cy="55" r="2.8" fill="#1E293B" />
          <ellipse cx="42" cy="82" rx="7" ry="10" fill="#4ADE80" />
          <ellipse cx="70" cy="82" rx="7" ry="10" fill="#4ADE80" />
          {/* Shell */}
          <path d="M26 72 C26 42, 82 42, 82 72 Z" fill="#15803D" stroke="#166534" strokeWidth="3" />
          <circle cx="54" cy="58" r="8" fill="#22C55E" />
          <circle cx="39" cy="63" r="6" fill="#22C55E" />
          <circle cx="69" cy="63" r="6" fill="#22C55E" />
        </svg>
      );

    case 'orso':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <circle cx="36" cy="36" r="11" fill="#78350F" />
          <circle cx="84" cy="36" r="11" fill="#78350F" />
          <circle cx="36" cy="36" r="6" fill="#D97706" />
          <circle cx="84" cy="36" r="6" fill="#D97706" />
          <circle cx="60" cy="60" r="27" fill="#78350F" />
          <ellipse cx="60" cy="68" rx="13" ry="11" fill="#FDE68A" />
          <ellipse cx="60" cy="64" rx="5.5" ry="4" fill="#1E293B" />
          <circle cx="49" cy="53" r="3.5" fill="#1E293B" />
          <circle cx="71" cy="53" r="3.5" fill="#1E293B" />
          <path d="M54 72 Q60 77 66 72" stroke="#451A03" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    // ================= ACTION VERBS (18 DISTINCT VISUAL ACTIONS) =================
    case 'verb_mangia':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <circle cx="60" cy="62" r="26" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="4" />
          <circle cx="60" cy="62" r="16" fill="#FEF9C3" />
          <path d="M23 42 L23 58 M27 42 L27 58 M25 58 L25 84" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="95" cy="49" rx="5" ry="8" fill="#64748B" />
          <line x1="95" y1="57" x2="95" y2="84" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M50 60 Q60 72 70 60" stroke="#D97706" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M62 66 Q67 74 71 65" fill="#FB7185" />
        </svg>
      );

    case 'verb_beve':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <polygon points="38,44 82,44 76,94 44,94" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <polygon points="41,60 79,60 74,91 46,91" fill="#38BDF8" />
          <polyline points="64,82 70,28 86,24" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M90 34 L98 32 M90 20 L97 16" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'verb_guarda':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <circle cx="42" cy="62" r="20" fill="#FFFFFF" stroke="#D97706" strokeWidth="4" />
          <circle cx="78" cy="62" r="20" fill="#FFFFFF" stroke="#D97706" strokeWidth="4" />
          <rect x="56" y="56" width="8" height="8" rx="2" fill="#D97706" />
          <circle cx="47" cy="62" r="8" fill="#1E293B" />
          <circle cx="83" cy="62" r="8" fill="#1E293B" />
          <circle cx="50" cy="59" r="2.5" fill="#FFFFFF" />
          <circle cx="86" cy="59" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'verb_prende':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <circle cx="74" cy="40" r="12" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M32 82 C32 66, 46 56, 62 58 L78 58 C84 58, 84 68, 76 68 L62 68 L74 74 C80 77, 76 86, 68 84 L46 84 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <path d="M68 40 L54 52" stroke="#EA580C" strokeWidth="3" strokeDasharray="3 3" />
        </svg>
      );

    case 'verb_lancia':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Flying trajectory arc + ball */}
          <path d="M26 84 Q52 28 86 38" fill="none" stroke="#F97316" strokeWidth="4.5" strokeDasharray="6 5" strokeLinecap="round" />
          <circle cx="90" cy="40" r="13" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          {/* Hand launching */}
          <path d="M22 88 Q34 72 46 78" stroke="#C2410C" strokeWidth="7" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'verb_ama':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFE4E6" />
          <path d="M60 92 C60 92, 24 68, 24 46 C24 33, 36 25, 48 30 C54 32, 58 38, 60 42 C62 38, 66 32, 72 30 C84 25, 96 33, 96 46 C96 68, 60 92, 60 92 Z" fill="#F43F5E" />
          <path d="M36 44 Q38 36 46 37" stroke="#FDA4AF" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'verb_abbraccia':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Heart in center with two warm hugging arms */}
          <path d="M60 72 C60 72, 40 58, 40 45 C40 38, 47 34, 54 37 C57 38, 59 41, 60 44 C61 41, 63 38, 66 37 C73 34, 80 38, 80 45 C80 58, 60 72, 60 72 Z" fill="#FB7185" />
          <path d="M24 64 C24 88, 56 92, 74 78" stroke="#F97316" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M96 64 C96 88, 64 92, 46 78" stroke="#FB923C" strokeWidth="10" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'verb_saluta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Waving open palm */}
          <path d="M46 84 L40 52 M54 78 L52 38 M62 78 L64 36 M70 80 L76 42 M68 84 L84 62" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          <circle cx="58" cy="76" r="15" fill="#FDBA74" />
          {/* Waving motion arcs */}
          <path d="M26 44 Q22 56 28 66" stroke="#F59E0B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M92 40 Q98 52 92 64" stroke="#F59E0B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'verb_lava':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          {/* Water droplets + foamy soap bubbles */}
          <path d="M60 22 C60 22, 44 42, 44 52 C44 61, 51 68, 60 68 C69 68, 76 61, 76 52 C76 42, 60 22, 60 22 Z" fill="#38BDF8" />
          <circle cx="38" cy="74" r="13" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
          <circle cx="62" cy="82" r="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
          <circle cx="84" cy="72" r="11" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="3" />
        </svg>
      );

    case 'verb_apre':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Open gift/box flaps + outward arrows */}
          <rect x="38" y="54" width="44" height="36" rx="4" fill="#F59E0B" />
          <polygon points="38,54 22,38 48,38 58,54" fill="#FBBF24" />
          <polygon points="82,54 98,38 72,38 62,54" fill="#FBBF24" />
          <path d="M60 52 L60 24 M50 32 L60 22 L70 32" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'verb_chiude':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Closed lock / inward arrows */}
          <path d="M44 54 L44 40 C44 28, 76 28, 76 40 L76 54" stroke="#64748B" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="36" y="52" width="48" height="38" rx="8" fill="#D97706" />
          <circle cx="60" cy="70" r="5" fill="#FEF3C7" />
        </svg>
      );

    case 'verb_disegna':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Colorful wavy stroke + crayon/pencil */}
          <path d="M24 84 Q42 66 58 80 T92 76" stroke="#EC4899" strokeWidth="6" fill="none" strokeLinecap="round" />
          <g transform="rotate(35 64 48)">
            <rect x="56" y="22" width="16" height="44" rx="2" fill="#3B82F6" />
            <polygon points="56,66 72,66 64,82" fill="#FDE68A" />
            <polygon points="61,76 67,76 64,82" fill="#EC4899" />
          </g>
        </svg>
      );

    case 'verb_ascolta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Big Headphones + Musical Note */}
          <path d="M30 66 C30 34, 90 34, 90 66" stroke="#1E293B" strokeWidth="6" fill="none" />
          <rect x="22" y="58" width="14" height="26" rx="7" fill="#0284C7" />
          <rect x="84" y="58" width="14" height="26" rx="7" fill="#0284C7" />
          <circle cx="54" cy="74" r="6" fill="#F59E0B" />
          <polyline points="60,74 60,52 72,56" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'verb_guida':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Steering wheel */}
          <circle cx="60" cy="60" r="30" stroke="#334155" strokeWidth="8" fill="none" />
          <circle cx="60" cy="60" r="8" fill="#EF4444" />
          <line x1="32" y1="60" x2="88" y2="60" stroke="#334155" strokeWidth="6" />
          <line x1="60" y1="60" x2="60" y2="90" stroke="#334155" strokeWidth="6" />
        </svg>
      );

    case 'verb_costruisce':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Stacking colorful LEGO-like blocks */}
          <rect x="28" y="68" width="30" height="22" rx="4" fill="#EF4444" />
          <rect x="62" y="68" width="30" height="22" rx="4" fill="#3B82F6" />
          <rect x="45" y="42" width="30" height="22" rx="4" fill="#10B981" />
          <rect x="51" y="36" width="7" height="6" rx="1" fill="#10B981" />
          <rect x="62" y="36" width="7" height="6" rx="1" fill="#10B981" />
        </svg>
      );

    case 'verb_cerca':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Magnifying glass */}
          <circle cx="52" cy="52" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="6" />
          <line x1="68" y1="68" x2="90" y2="90" stroke="#78350F" strokeWidth="9" strokeLinecap="round" />
          <circle cx="45" cy="45" r="5" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );

    case 'verb_tocca':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          {/* Ripple touch rings + pointing finger */}
          <circle cx="60" cy="42" r="18" stroke="#38BDF8" strokeWidth="3" fill="none" />
          <circle cx="60" cy="42" r="9" fill="#0284C7" />
          <rect x="54" y="46" width="12" height="36" rx="6" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <rect x="46" y="68" width="30" height="24" rx="10" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
        </svg>
      );

    case 'verb_gioca':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <rect x="28" y="60" width="28" height="28" rx="6" fill="#3B82F6" />
          <rect x="60" y="64" width="26" height="26" rx="6" fill="#10B981" transform="rotate(8 73 77)" />
          <circle cx="58" cy="38" r="14" fill="#EF4444" />
        </svg>
      );

    // ================= OBJECTS, FOODS, TOYS, HOME & NATURE =================
    case 'mela':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF2F2" />
          <path d="M60 36 Q62 22 68 20" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M63 28 Q80 20 82 34 Q70 38 63 28 Z" fill="#16A34A" />
          <path d="M60 38 C42 32, 26 48, 30 70 C33 88, 48 96, 60 91 C72 96, 87 88, 90 70 C94 48, 78 32, 60 38 Z" fill="#EF4444" />
          <path d="M40 50 Q36 60 40 70" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'banana':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF9C3" />
          <path d="M32 78 C46 94, 86 82, 90 36 C82 34, 80 42, 74 56 C66 72, 46 76, 32 78 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <rect x="86" y="29" width="6" height="8" rx="2" fill="#78350F" />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <path d="M26 36 Q60 18 94 36 L60 98 Z" fill="#D97706" />
          <path d="M31 43 Q60 28 89 43 L60 94 Z" fill="#FACC15" />
          <circle cx="54" cy="52" r="6.5" fill="#DC2626" />
          <circle cx="70" cy="58" r="6" fill="#DC2626" />
          <circle cx="59" cy="73" r="5.5" fill="#DC2626" />
          <ellipse cx="62" cy="45" rx="5" ry="3" transform="rotate(-20 62 45)" fill="#16A34A" />
        </svg>
      );

    case 'gelato':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FDF2F8" />
          <polygon points="42,62 78,62 60,102" fill="#F59E0B" />
          <circle cx="48" cy="53" r="15" fill="#F472B6" />
          <circle cx="72" cy="53" r="15" fill="#FEF08A" />
          <circle cx="60" cy="36" r="15" fill="#6EE7B7" />
          <circle cx="60" cy="20" r="5" fill="#E11D48" />
        </svg>
      );

    case 'pasta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFEDD5" />
          <ellipse cx="60" cy="64" rx="30" ry="16" fill="#FACC15" />
          <ellipse cx="60" cy="58" rx="14" ry="8" fill="#DC2626" />
          <ellipse cx="58" cy="54" rx="5" ry="3" fill="#16A34A" />
          <path d="M24 66 L96 66 C92 88, 78 94, 60 94 C42 94, 28 88, 24 66 Z" fill="#0284C7" />
        </svg>
      );

    case 'pane':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <path d="M24 74 C24 44, 96 44, 96 74 C96 84, 24 84, 24 74 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <path d="M44 52 L50 64 M58 50 L64 62 M72 52 L78 64" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'torta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FCE7F3" />
          <rect x="28" y="54" width="64" height="36" rx="6" fill="#F472B6" />
          <path d="M28 62 Q38 70 48 62 T68 62 T92 62" stroke="#FFFFFF" strokeWidth="5" fill="none" />
          <rect x="57" y="34" width="6" height="20" fill="#38BDF8" />
          <circle cx="60" cy="28" r="5" fill="#FACC15" />
        </svg>
      );

    case 'formaggio':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF9C3" />
          <polygon points="26,56 86,34 94,56" fill="#FEF08A" stroke="#EAB308" strokeWidth="2.5" />
          <rect x="26" y="56" width="68" height="32" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="44" cy="70" r="5" fill="#CA8A04" />
          <circle cx="68" cy="76" r="6" fill="#CA8A04" />
          <circle cx="80" cy="64" r="3.5" fill="#CA8A04" />
        </svg>
      );

    case 'acqua':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <polygon points="36,30 84,30 78,94 42,94" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="39,48 81,48 76,91 44,91" fill="#38BDF8" opacity="0.75" />
          <circle cx="54" cy="74" r="3" fill="#FFFFFF" />
          <circle cx="66" cy="64" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'latte':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DBEAFE" />
          <polygon points="40,42 60,24 80,42" fill="#3B82F6" />
          <rect x="38" y="42" width="44" height="54" rx="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
          <rect x="38" y="60" width="44" height="18" fill="#60A5FA" />
          <circle cx="60" cy="69" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'succo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFEDD5" />
          <polygon points="38,34 82,34 76,94 44,94" fill="#FFFFFF" stroke="#F97316" strokeWidth="3.5" />
          <polygon points="41,48 79,48 74,91 46,91" fill="#FB923C" />
          {/* Orange slice on rim */}
          <circle cx="82" cy="34" r="11" fill="#FACC15" stroke="#EA580C" strokeWidth="3" />
        </svg>
      );

    case 'pallone':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DCFCE7" />
          <circle cx="60" cy="60" r="34" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          <polygon points="60,48 71,56 67,69 53,69 49,56" fill="#1E293B" />
          <line x1="60" y1="48" x2="60" y2="26" stroke="#1E293B" strokeWidth="3" />
          <line x1="71" y1="56" x2="92" y2="49" stroke="#1E293B" strokeWidth="3" />
          <line x1="67" y1="69" x2="80" y2="87" stroke="#1E293B" strokeWidth="3" />
          <line x1="53" y1="69" x2="40" y2="87" stroke="#1E293B" strokeWidth="3" />
          <line x1="49" y1="56" x2="28" y2="49" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );

    case 'bici':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF9C3" />
          <circle cx="35" cy="76" r="16" fill="none" stroke="#1E293B" strokeWidth="4" />
          <circle cx="85" cy="76" r="16" fill="none" stroke="#1E293B" strokeWidth="4" />
          <polyline points="35,76 54,52 78,52 60,76 35,76" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinejoin="round" />
          <line x1="78" y1="52" x2="85" y2="76" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          <line x1="75" y1="42" x2="83" y2="42" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'macchina':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEE2E2" />
          <path d="M22 68 L32 68 L42 46 L78 46 L88 68 L98 68 C102 68, 102 82, 96 82 L24 82 C18 82, 18 68, 22 68 Z" fill="#EF4444" />
          <polygon points="45,50 75,50 82,66 38,66" fill="#BAE6FD" />
          <circle cx="38" cy="82" r="11" fill="#1E293B" />
          <circle cx="82" cy="82" r="11" fill="#1E293B" />
          <circle cx="38" cy="82" r="5" fill="#CBD5E1" />
          <circle cx="82" cy="82" r="5" fill="#CBD5E1" />
        </svg>
      );

    case 'treno':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0E7FF" />
          <rect x="64" y="38" width="28" height="40" rx="4" fill="#2563EB" />
          <rect x="70" y="44" width="16" height="14" rx="2" fill="#BAE6FD" />
          <rect x="28" y="52" width="38" height="26" rx="4" fill="#EF4444" />
          <rect x="34" y="36" width="10" height="16" fill="#1E293B" />
          <circle cx="42" cy="82" r="9" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
          <circle cx="76" cy="82" r="11" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );

    case 'aquilone':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <polygon points="60,20 88,52 60,84 32,52" fill="#F43F5E" />
          <polygon points="60,20 88,52 60,52" fill="#FACC15" />
          <polygon points="60,52 32,52 60,84" fill="#3B82F6" />
          <path d="M60 84 Q52 96 64 106" stroke="#475569" strokeWidth="3" fill="none" />
        </svg>
      );

    case 'torre':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF3C7" />
          <rect x="36" y="72" width="48" height="20" rx="4" fill="#3B82F6" />
          <rect x="42" y="50" width="36" height="22" rx="4" fill="#10B981" />
          <polygon points="44,50 60,26 76,50" fill="#EF4444" />
        </svg>
      );

    case 'libro':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#EDE9FE" />
          <path d="M22 38 Q41 32 60 40 L60 88 Q41 80 22 86 Z" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" />
          <path d="M98 38 Q79 32 60 40 L60 88 Q79 80 98 86 Z" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="41" cy="58" r="8" fill="#FACC15" />
          <line x1="70" y1="52" x2="88" y2="52" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="70" y1="64" x2="88" y2="64" stroke="#A78BFA" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'casa':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <rect x="74" y="28" width="11" height="22" rx="2" fill="#B91C1C" />
          <rect x="30" y="54" width="60" height="44" rx="4" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="22,56 60,24 98,56" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" strokeLinejoin="round" />
          <rect x="52" y="72" width="16" height="26" rx="3" fill="#0284C7" />
        </svg>
      );

    case 'porta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FFEDD5" />
          <rect x="38" y="24" width="44" height="72" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          <rect x="45" y="32" width="30" height="24" rx="2" fill="#D97706" />
          <rect x="45" y="63" width="30" height="24" rx="2" fill="#D97706" />
          <circle cx="74" cy="60" r="4" fill="#FACC15" />
        </svg>
      );

    case 'finestra':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <rect x="30" y="28" width="60" height="64" rx="5" fill="#7DD3FC" stroke="#0369A1" strokeWidth="4" />
          <line x1="60" y1="28" x2="60" y2="92" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="30" y1="60" x2="90" y2="60" stroke="#FFFFFF" strokeWidth="5" />
        </svg>
      );

    case 'mani':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FCE7F3" />
          <circle cx="42" cy="70" r="14" fill="#FDBA74" />
          <path d="M32 68 L30 44 M38 64 L38 38 M45 64 L46 40 M51 68 L54 48" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="70" r="14" fill="#FDBA74" />
          <path d="M69 68 L66 48 M75 64 L74 40 M82 64 L82 38 M88 68 L90 44" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'denti':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#CFFAFE" />
          <path d="M38 42 C38 28, 54 28, 60 35 C66 28, 82 28, 82 42 C82 62, 76 90, 68 90 C63 90, 62 72, 60 72 C58 72, 57 90, 52 90 C44 90, 38 62, 38 42 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="52" cy="50" r="2.8" fill="#1E293B" />
          <circle cx="68" cy="50" r="2.8" fill="#1E293B" />
          <path d="M54 58 Q60 63 66 58" stroke="#0284C7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'zaino':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DCFCE7" />
          <path d="M50 30 Q60 18 70 30" stroke="#15803D" strokeWidth="5" fill="none" />
          <rect x="34" y="30" width="52" height="64" rx="16" fill="#16A34A" />
          <rect x="42" y="58" width="36" height="26" rx="8" fill="#4ADE80" />
          <line x1="48" y1="68" x2="72" y2="68" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'musica':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#F3E8FF" />
          <circle cx="42" cy="78" r="10" fill="#9333EA" />
          <circle cx="78" cy="72" r="10" fill="#9333EA" />
          <polyline points="50,78 50,36 86,30 86,72" fill="none" stroke="#9333EA" strokeWidth="6" strokeLinejoin="round" />
        </svg>
      );

    case 'sole':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FEF9C3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="60"
              y1="16"
              x2="60"
              y2="26"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${angle} 60 60)`}
            />
          ))}
          <circle cx="60" cy="60" r="26" fill="#FACC15" stroke="#F59E0B" strokeWidth="3" />
        </svg>
      );

    case 'mare':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <circle cx="80" cy="36" r="11" fill="#FACC15" />
          <path d="M14 70 Q28 60 42 70 T70 70 T106 70 L102 98 L18 98 Z" fill="#0284C7" />
          <path d="M18 84 Q34 76 50 84 T82 84 T102 84" stroke="#7DD3FC" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'fiore':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#FCE7F3" />
          <line x1="60" y1="56" x2="60" y2="98" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 80 Q78 72 76 86 Q66 90 60 80 Z" fill="#22C55E" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle
              key={a}
              cx="60"
              cy="34"
              r="11"
              fill="#F472B6"
              transform={`rotate(${a} 60 50)`}
            />
          ))}
          <circle cx="60" cy="50" r="11" fill="#FACC15" />
        </svg>
      );

    case 'albero':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#DCFCE7" />
          <rect x="53" y="66" width="14" height="32" rx="3" fill="#78350F" />
          <circle cx="60" cy="44" r="24" fill="#16A34A" />
          <circle cx="44" cy="54" r="16" fill="#22C55E" />
          <circle cx="76" cy="54" r="16" fill="#15803D" />
        </svg>
      );

    case 'luna':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#1E293B" />
          <path d="M68 26 C44 28, 34 56, 48 78 C58 92, 76 92, 86 84 C66 84, 54 66, 58 46 C60 36, 64 30, 68 26 Z" fill="#FACC15" />
          <circle cx="82" cy="40" r="3" fill="#FEF08A" />
          <circle cx="32" cy="44" r="2.5" fill="#FEF08A" />
          <circle cx="88" cy="62" r="2" fill="#FEF08A" />
        </svg>
      );

    case 'barca':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
          <circle cx="60" cy="60" r="54" fill="#E0F2FE" />
          <line x1="58" y1="24" x2="58" y2="70" stroke="#78350F" strokeWidth="4" />
          <polygon points="60,26 88,64 60,64" fill="#EF4444" />
          <polygon points="56,34 34,64 56,64" fill="#FFFFFF" />
          <polygon points="26,70 94,70 82,88 38,88" fill="#0284C7" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="52" fill="#E2E8F0" />
          <circle cx="60" cy="60" r="24" fill="#94A3B8" />
        </svg>
      );
  }
}
