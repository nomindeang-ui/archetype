export interface Question {
    id: number;
    text: string;
    archetypeId: string;
    weight: number;
}

export const questions: Question[] = [
    // Innocent
    { id: 1, text: "나는 세상이 본질적으로 선한 곳이라고 믿는다.", archetypeId: "innocent", weight: 1 },
    { id: 2, text: "복잡한 생각보다는 단순하고 순수한 기쁨에서 행복을 찾는다.", archetypeId: "innocent", weight: 1 },
    { id: 3, text: "어떤 상황에서도 긍정적인 면을 보려고 노력한다.", archetypeId: "innocent", weight: 1 },

    // Orphan
    { id: 4, text: "나는 특별한 대우보다는 평범한 일원으로서 소속감을 느낄 때 편안하다.", archetypeId: "orphan", weight: 1 },
    { id: 5, text: "사람들이 겪는 현실적인 고통에 깊이 공감하고 함께하고자 한다.", archetypeId: "orphan", weight: 1 },
    { id: 6, text: "누구에게나 공평한 기회가 주어져야 한다고 생각한다.", archetypeId: "orphan", weight: 1 },

    // Hero
    { id: 7, text: "나에게 닥친 시련은 내가 얼마나 강한지 증명할 기회다.", archetypeId: "hero", weight: 1 },
    { id: 8, text: "불의를 보면 참지 못하고 맞서 싸우려는 경향이 있다.", archetypeId: "hero", weight: 1 },
    { id: 9, text: "목표를 달성하기 위해 스스로를 한계까지 밀어붙인다.", archetypeId: "hero", weight: 1 },

    // Caregiver
    { id: 10, text: "다른 사람을 돕고 보살필 때 내 삶의 의미를 느낀다.", archetypeId: "caregiver", weight: 1 },
    { id: 11, text: "나의 희생으로 주변 사람이 행복해진다면 그것으로 충분하다.", archetypeId: "caregiver", weight: 1 },
    { id: 12, text: "도움이 필요한 사람을 외면하는 것은 상상하기 어렵다.", archetypeId: "caregiver", weight: 1 },

    // Explorer
    { id: 13, text: "익숙한 곳을 떠나 새로운 세상을 경험하는 것이 설렌다.", archetypeId: "explorer", weight: 1 },
    { id: 14, text: "규율이나 관습에 얽매이지 않고 자유롭게 살고 싶다.", archetypeId: "explorer", weight: 1 },
    { id: 15, text: "진정한 나의 자아를 찾기 위해 끊임없이 시도한다.", archetypeId: "explorer", weight: 1 },

    // Rebel
    { id: 16, text: "잘못된 시스템이나 관습은 완전히 부수고 새로 만들어야 한다.", archetypeId: "rebel", weight: 1 },
    { id: 17, text: "나는 남들이 '아니'라고 할 때 '예'라고 할 용기가 있다.", archetypeId: "rebel", weight: 1 },
    { id: 18, text: "금지된 것에 대해 더 강한 호기심과 매력을 느낀다.", archetypeId: "rebel", weight: 1 },

    // Lover
    { id: 19, text: "사랑하는 사람과의 깊은 정서적 유대감이 무엇보다 중요하다.", archetypeId: "lover", weight: 1 },
    { id: 20, text: "아름다운 예술작품이나 자연 경관에 깊이 매료되곤 한다.", archetypeId: "lover", weight: 1 },
    { id: 21, text: "나의 매력을 가꾸고 타인에게 매력적으로 보이는 것에 신경 쓴다.", archetypeId: "lover", weight: 1 },

    // Creator
    { id: 22, text: "나만의 독창적인 결과물을 만들어내는 과정이 즐겁다.", archetypeId: "creator", weight: 1 },
    { id: 23, text: "평범하게 사는 것보다 무언가 가치 있는 흔적을 남기고 싶다.", archetypeId: "creator", weight: 1 },
    { id: 24, text: "머릿속의 상상을 현실로 구현해낼 때 희열을 느낀다.", archetypeId: "creator", weight: 1 },

    // Jester
    { id: 25, text: "인생은 즐기기 위해 있는 것이지, 너무 심각할 필요는 없다.", archetypeId: "jester", weight: 1 },
    { id: 26, text: "웃음이야말로 세상의 모든 긴장을 녹이는 최고의 도구다.", archetypeId: "jester", weight: 1 },
    { id: 27, text: "지루하고 반복적인 일상은 나를 견디기 힘들게 만든다.", archetypeId: "jester", weight: 1 },

    // Sage
    { id: 28, text: "감정에 치우치기보다 객관적인 지식과 진실을 알고 싶다.", archetypeId: "sage", weight: 1 },
    { id: 29, text: "문제가 생기면 논리적으로 분석하여 원인을 파악하려 한다.", archetypeId: "sage", weight: 1 },
    { id: 30, text: "세상이 어떻게 돌아가는지 그 원리를 이해하는 것이 즐겁다.", archetypeId: "sage", weight: 1 },

    // Magician
    { id: 31, text: "나에게는 현실을 변화시킬 수 있는 보이지 않는 힘이 있다고 믿는다.", archetypeId: "magician", weight: 1 },
    { id: 32, text: "직관을 믿으며, 가끔 기적 같은 일이 일어날 수 있다고 생각한다.", archetypeId: "magician", weight: 1 },
    { id: 33, text: "꿈을 현실로 만드는 나만의 비법이나 통찰력이 있다.", archetypeId: "magician", weight: 1 },

    // Ruler
    { id: 34, text: "나는 혼란 상태보다 명확한 질서와 규칙이 있는 것을 선호한다.", archetypeId: "ruler", weight: 1 },
    { id: 35, text: "책임감을 가지고 사람들을 이끄는 리더 역할을 맡는 데 익숙하다.", archetypeId: "ruler", weight: 1 },
    { id: 36, text: "성공적인 공동체를 만들기 위해 통제와 규율은 필수적이다.", archetypeId: "ruler", weight: 1 }
];
