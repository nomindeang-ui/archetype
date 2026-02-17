export interface Archetype {
    id: string;
    name: string;
    motto: string;
    coreDesire: string;
    goal: string;
    fear: string;
    shadowSide: string;
    color: string;
    description: string;
}

export const archetypes: Archetype[] = [
    {
        id: "innocent",
        name: "순수주의자 (The Innocent)",
        motto: "자유롭고 행복하게 사는 것",
        coreDesire: "천국에 도달하는 것",
        goal: "행복해지는 것",
        fear: "잘못된 행동을 하여 벌을 받는 것",
        shadowSide: "과도한 순진함, 현실 부정",
        color: "#ffffff",
        description: "낙천적이며 삶의 단순한 기쁨을 즐깁니다. 세상은 선하다고 믿으며 언제나 희망을 잃지 않습니다."
    },
    {
        id: "orphan",
        name: "평범한 이웃 (The Orphan)",
        motto: "모든 사람은 동등하다",
        coreDesire: "다른 이들과 연결되는 것",
        goal: "어딘가에 속하는 것",
        fear: "혼자 남겨지거나 무시당하는 것",
        shadowSide: "피해자 의식, 냉소주의",
        color: "#8d6e63",
        description: "현실적이고 공감 능력이 뛰어납니다. 소속감을 중요하게 생각하며 누구나 존중받아야 한다고 믿습니다."
    },
    {
        id: "hero",
        name: "영웅/전사 (The Hero)",
        motto: "의지가 있는 곳에 길이 있다",
        coreDesire: "자신의 가치를 증명하는 것",
        goal: "세상을 개선하는 숙련된 숙달",
        fear: "나약함, 취약함",
        shadowSide: "호전성, 거만함",
        color: "#d32f2f",
        description: "용기 있고 결단력이 있습니다. 장애물을 극복하고 난관을 헤쳐나가는 모습에서 보람을 느낍니다."
    },
    {
        id: "caregiver",
        name: "조력자 (The Caregiver)",
        motto: "네 이웃을 네 몸과 같이 사랑하라",
        coreDesire: "다른 사람을 보호하고 돌보는 것",
        goal: "남을 돕는 것",
        fear: "이기심, 배은망덕함",
        shadowSide: "과도한 희생, 타인 조종(죄책감 유발)",
        color: "#4caf50",
        description: "관대하고 따뜻한 마음을 가지고 있습니다. 타인의 필요를 먼저 생각하며 평화를 유지하려 노력합니다."
    },
    {
        id: "explorer",
        name: "탐험가 (The Explorer)",
        motto: "나를 가두지 마라",
        coreDesire: "진정한 자신을 찾는 자유",
        goal: "더 나은 환경과 자아의 발견",
        fear: "갇혀 있는 것, 공허함",
        shadowSide: "정착하지 못함, 미성숙한 방랑",
        color: "#ff9800",
        description: "독립적이고 모험을 즐깁니다. 새로운 경험과 지식을 갈망하며 자신만의 길을 개척합니다."
    },
    {
        id: "rebel",
        name: "반항아 (The Rebel)",
        motto: "규칙은 깨기 위해 존재한다",
        coreDesire: "복수 또는 혁명",
        goal: "작동하지 않는 것을 파괴하는 것",
        fear: "무력함, 효과적이지 못함",
        shadowSide: "자기 파괴, 범죄적 성향",
        color: "#212121",
        description: "기존의 질서에 의문을 제기합니다. 변화를 이끌어내며 자유를 위해 금기를 깨는 것을 두려워하지 않습니다."
    },
    {
        id: "lover",
        name: "애인 (The Lover)",
        motto: "당신만이 나의 전부",
        coreDesire: "친밀함과 기쁨을 경험하는 것",
        goal: "사람들과의 관계, 사랑",
        fear: "혼자가 되는 것, 사랑받지 못하는 것",
        shadowSide: "집착, 외모 지상주의",
        color: "#e91e63",
        description: "열정적이고 감성적입니다. 아름다움과 깊은 유대감을 소중히 여기며 감각적인 즐거움을 중시합니다."
    },
    {
        id: "creator",
        name: "창조자 (The Creator)",
        motto: "상상할 수 있다면 만들 수 있다",
        coreDesire: "영원한 가치를 지닌 것을 만드는 것",
        goal: "비전을 실현하는 것",
        fear: "평범함, 비전의 부재",
        shadowSide: "완벽주의, 비현실성",
        color: "#9c27b0",
        description: "창의적이고 상상력이 풍부합니다. 독창적인 자기표현을 통해 세상에 영구적인 흔적을 남기려 합니다."
    },
    {
        id: "jester",
        name: "광대 (The Jester)",
        motto: "즐겁지 않으면 의미 없다",
        coreDesire: "현재를 즐기는 것",
        goal: "세상을 즐겁게 하고 웃음을 주는 것",
        fear: "지루함, 따분함",
        shadowSide: "시간 낭비, 책임 회피",
        color: "#ffeb3b",
        description: "유머 감각이 뛰어나고 장난기 가득합니다. 심각한 상황에서도 즐거움을 찾아내며 사람들을 웃게 만듭니다."
    },
    {
        id: "sage",
        name: "현자 (The Sage)",
        motto: "진리가 너희를 자유케 하리라",
        coreDesire: "진리를 발견하는 것",
        goal: "지능과 분석을 통한 세상 이해",
        fear: "속는 것, 무지함",
        shadowSide: "냉담함, 행동하지 않는 비판",
        color: "#3f51b5",
        description: "지적이고 분석적입니다. 객관적인 데이터와 논리를 바탕으로 진실을 탐구하며 지혜를 나눕니다."
    },
    {
        id: "magician",
        name: "마법사 (The Magician)",
        motto: "나는 일어나게 만든다",
        coreDesire: "우주의 기본 법칙을 이해하는 것",
        goal: "꿈을 현실로 만드는 것",
        fear: "의도하지 않은 부정적 결과",
        shadowSide: "조작, 흑마술(권력 남용)",
        color: "#673ab7",
        description: "직관적이고 변화를 이끕니다. 보이지 않는 힘을 활용하여 큰 변화를 만들어내며 가능성을 현실로 바꿉니다."
    },
    {
        id: "ruler",
        name: "통치자 (The Ruler)",
        motto: "질서가 전부다",
        coreDesire: "통제와 장악",
        goal: "번영하는 공동체 또는 가족 형성",
        fear: "혼란, 왕좌에서 쫓겨나는 것",
        shadowSide: "독재, 위계적 태도",
        color: "#ffc107",
        description: "책임감이 강하고 리더십이 있습니다. 안정과 질서를 유지하려 하며 주변을 이끄는 힘이 있습니다."
    }
];
