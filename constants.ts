
import { Question, ResultData, TrendType } from './types';

export const QUESTIONS: Question[] = [
  {
    round: 1,
    title: "AI의 역할은?",
    description: "2026년, AI는 어떤 존재일까?",
    options: [
      { id: 'A', text: "일을 대신 해주는 조용한 비서" },
      { id: 'B', text: "스스로 판단하고 실행하는 파트너" },
      { id: 'C', text: "위험해서 최소한만 사용하는 도구" }
    ]
  },
  {
    round: 2,
    title: "일하는 방식은?",
    description: "당신이 선호하는 미래의 업무 환경은?",
    options: [
      { id: 'A', text: "사무실 + 집, 상황에 따라 유연하게" },
      { id: 'B', text: "AI가 업무 흐름을 관리해주는 자동화 환경" },
      { id: 'C', text: "여전히 사람 중심, 직접 소통이 중요" }
    ]
  },
  {
    round: 3,
    title: "보안 위협이 생겼다!",
    description: "시스템 오류가 감지되었을 때 대응 방식은?",
    options: [
      { id: 'A', text: "사람이 직접 판단해서 대응한다" },
      { id: 'B', text: "AI 보안 시스템에 맡긴다" },
      { id: 'C', text: "일단 막고 나중에 생각한다" }
    ]
  },
  {
    round: 4,
    title: "당신의 주 인터페이스는?",
    description: "정보를 소비하는 가장 편한 방법은?",
    options: [
      { id: 'A', text: "스마트폰이 여전히 최고" },
      { id: 'B', text: "스마트 안경·웨어러블" },
      { id: 'C', text: "음성 + 제스처 기반 환경" }
    ]
  },
  {
    round: 5,
    title: "로봇 카페에서의 경험",
    description: "로봇이 내 커피를 만든다면?",
    options: [
      { id: 'A', text: "불편하다, 사람 손이 좋아" },
      { id: 'B', text: "효율적이라면 OK" },
      { id: 'C', text: "로봇과 사람이 협업하는 게 이상적" }
    ]
  },
  {
    round: 6,
    title: "패션 & 소비 스타일은?",
    description: "미래의 옷장, 어떤 가치가 중심인가?",
    options: [
      { id: 'A', text: "미니멀, 오래 쓰는 게 최고" },
      { id: 'B', text: "기능 + 기술 중심 (테크웨어)" },
      { id: 'C', text: "개성 폭발! 나만의 스타일 (맥시멀리즘)" }
    ]
  },
  {
    round: 7,
    title: "신기술 수용 방식",
    description: "새로운 가젯이나 서비스가 출시되었다면?",
    options: [
      { id: 'A', text: "검증될 때까지 기다린다" },
      { id: 'B', text: "바로 써본다 (얼리어답터)" },
      { id: 'C', text: "필요한 것만 골라 쓴다" }
    ]
  },
  {
    round: 8,
    title: "2026년의 핵심 가치는?",
    description: "당신이 생각하는 가장 중요한 삶의 지표는?",
    options: [
      { id: 'A', text: "안정성과 균형" },
      { id: 'B', text: "효율과 자동화" },
      { id: 'C', text: "나다움과 고유한 경험" }
    ]
  }
];

export const RESULTS: Record<TrendType, ResultData> = {
  [TrendType.STABILITY]: {
    type: TrendType.STABILITY,
    title: "STABILITY TYPE",
    icon: "🏛️",
    description: "변화 속에서도 균형과 지속성을 중시합니다. 신뢰 기반 기술과 전통적인 가치의 조화를 이끌어내는 안정적인 리더입니다.",
    traits: [
      "하이브리드 근무 최적화",
      "신뢰 기반 기술 선호",
      "장기적인 브랜드 전략 수립",
      "안정적인 시스템 관리자"
    ],
    roles: "전략 기획자 · 브랜드 매니저 · 정책 관리자"
  },
  [TrendType.AI_FUTURE]: {
    type: TrendType.AI_FUTURE,
    title: "AI FUTURE TYPE",
    icon: "🤖",
    description: "AI 에이전트와 자동화 기술을 팔다리처럼 사용합니다. 새로운 기술을 누구보다 빠르게 흡수하고 미래를 설계하는 기술 선구자입니다.",
    traits: [
      "초자동화 워크플로우 선호",
      "웨어러블 테크 얼리어답터",
      "데이터 중심 의사결정",
      "미래 서비스 설계 최적화"
    ],
    roles: "기술 PM · 스타트업 창업자 · 미래 전략 연구원"
  },
  [TrendType.EXPERIENCE_CREATOR]: {
    type: TrendType.EXPERIENCE_CREATOR,
    title: "EXPERIENCE CREATOR TYPE",
    icon: "🎨",
    description: "기술보다는 그 기술이 주는 '경험'과 '문화'에 집중합니다. 정형화된 시스템보다는 개성과 감각적인 콘텐츠를 통해 미래를 채워나가는 예술가입니다.",
    traits: [
      "맥시멀리즘 트렌드 주도",
      "콘텐츠 중심 소비 지향",
      "인간 중심 인터페이스 연구",
      "감각적인 마케팅 감각"
    ],
    roles: "크리에이터 · UX 디자이너 · 마케팅 디렉터"
  }
};
