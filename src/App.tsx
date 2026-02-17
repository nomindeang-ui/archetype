import React, { useState, useEffect } from 'react';

// --- ENHANCED DATA WITH PSYCHOLOGICAL INSIGHTS ---
const archetypes = [
  {
    id: "innocent",
    name: "순수주의자 (The Innocent)",
    motto: "자유롭고 행복하게",
    color: "#ffffff",
    description: "당신은 세상의 선함을 믿고 긍정적인 에너지를 전파하는 사람입니다. 단순한 기쁨을 소중히 여기며 정직하고 순수한 관계를 지향합니다.",
    likes: "낙관적인 대화, 단순한 일상의 평화, 투명한 관계",
    shadowDesc: "실수나 잘못을 저지르는 것에 대한 과도한 두려움이 있을 수 있습니다. 현실의 어두운 면을 부정하거나 회피하려는 경향이 현재 당신의 성장을 방해하고 있을지 모릅니다."
  },
  {
    id: "orphan",
    name: "평범한 이웃 (The Orphan)",
    motto: "모든 사람은 동등하다",
    color: "#8d6e63",
    description: "당신은 겸손하고 현실적이며 타인의 고통에 깊이 공감합니다. 모두가 소외받지 않고 존중받는 세상을 꿈꾸는 따뜻한 마음의 소유자입니다.",
    likes: "소속감, 평등한 관계, 친근하고 편안한 분위기",
    shadowDesc: "다른 사람에게 의존하거나 무시당하는 것에 대한 깊은 불안이 있을 수 있습니다. '나는 항상 피해자'라는 생각이나 냉소적인 태도가 무의식 중에 당신을 가두고 있을 수 있습니다."
  },
  {
    id: "hero",
    name: "영웅 (The Hero)",
    motto: "의지가 있는 곳에 길이 있다",
    color: "#d32f2f",
    description: "당신은 도전 정신이 강하고 결단력이 있습니다. 자신의 가치를 증명하기 위해 장애물을 극복하고 성취해내는 과정에서 가장 큰 활력을 느낍니다.",
    likes: "공정성, 성취감, 스스로 한계를 뛰어넘는 도전",
    shadowDesc: "약해 보이거나 무능해 보이는 것에 대한 강박적인 거부감이 있을 수 있습니다. 타인을 적으로 간주하거나 오만하게 대하는 공격성이 당신의 그림자일 수 있습니다."
  },
  {
    id: "caregiver",
    name: "조력자 (The Caregiver)",
    motto: "이웃을 내 몸과 같이 사랑하라",
    color: "#4caf50",
    description: "당신은 관대하고 타인을 돌보는 데서 행복을 찾습니다. 주변 사람들의 필요를 먼저 살피며 안전하고 평화로운 환경을 구축하는 수호자 역할을 합니다.",
    likes: "감사 인사, 안정감, 타인을 돕는 활동",
    shadowDesc: "이기적으로 보이는 것에 대한 공포로 인해 자신의 욕구를 과도하게 희생하고 있을 수 있습니다. '내가 아니면 안 된다'는 생각으로 상대를 조종하려는 무의식이 숨어있을지 모릅니다."
  },
  {
    id: "explorer",
    name: "탐험가 (The Explorer)",
    motto: "나를 가두지 마라",
    color: "#ff9800",
    description: "당신은 자유롭고 독립적인 영혼입니다. 익숙한 곳을 떠나 새로운 세상을 경험하고 진정한 자아를 발견해 나가는 여정 자체를 소중히 여깁니다.",
    likes: "자유, 새로운 자극, 자신만의 독특한 경험",
    shadowDesc: "정착하거나 구속받는 것에 대한 과도한 거부감이 있습니다. 의미 있는 목표 없이 방황하거나, 깊은 관계를 회피하는 것이 당신의 무의식적 그림자일 수 있습니다."
  },
  {
    id: "rebel",
    name: "반항아 (The Rebel)",
    motto: "규칙은 깨기 위해 존재한다",
    color: "#212121",
    description: "당신은 변화를 갈망하며 기존의 질서나 관습에 의문을 던집니다. 비효율적인 것을 부수고 새로운 질서를 창조하려는 혁명가적 면모를 가졌습니다.",
    likes: "자유로운 발언, 변화, 금기를 깨는 짜릿함",
    shadowDesc: "무기력해지거나 영향력을 잃는 것에 대한 두려움으로 인해 파괴적인 성향을 보일 수 있습니다. 건전한 비판을 넘어 모두를 부정하고 스스로를 사회적으로 고립시키는 경향이 있습니다."
  },
  {
    id: "lover",
    name: "애인 (The Lover)",
    motto: "당신만이 나의 전부",
    color: "#e91e63",
    description: "당신은 열정적이고 감각적이며 사람과의 깊은 유대감을 소중히 여깁니다. 아름다움과 사랑에 대한 찬란한 감수성을 지닌 매력적인 사람입니다.",
    likes: "아름다운 예술, 깊은 친밀감, 감각적인 즐거움",
    shadowDesc: "혼자 남겨지거나 사랑받지 못하는 것에 대한 공포로 인해 타인에게 과하게 집착할 수 있습니다. 외적인 면에만 치중하거나 주도성을 잃고 끌려다니는 성향이 그림자일 수 있습니다."
  },
  {
    id: "creator",
    name: "창조자 (The Creator)",
    motto: "상상하면 만들 수 있다",
    color: "#9c27b0",
    description: "당신은 상상력이 풍부하고 자신의 비전을 독창적인 결과물로 표현하길 원합니다. 평범함을 거부하고 세상에 영구적인 흔적을 남기려는 창조적 욕구가 강합니다.",
    likes: "창작 활동, 영감, 자신만의 스타일 완성",
    shadowDesc: "평범해지는 것에 대한 두려움으로 인해 극심한 완벽주의에 빠질 수 있습니다. 무의식 중에 비현실적인 기대를 하거나, 생각에만 잠겨 실행하지 못하는 그림자가 있을 수 있습니다."
  },
  {
    id: "jester",
    name: "광대 (The Jester)",
    motto: "즐겁지 않으면 의미 없다",
    color: "#ffeb3b",
    description: "당신은 유머러스하고 인생의 즐거움을 극대화할 줄 압니다. 심각한 상황에서도 밝은 면을 찾아내며 주변 사람들을 웃게 만드는 긍정의 마술사입니다.",
    likes: "웃음, 놀이, 즉흥적인 활동",
    shadowDesc: "지루함과 따분함에 대한 공포로 인해 책임을 회피하거나 삶을 가볍게만 보려는 성향이 있습니다. 깊은 감정을 마주하기 어려워 농담으로만 때우려는 경향이 당신의 무시된 측면입니다."
  },
  {
    id: "sage",
    name: "현자 (The Sage)",
    motto: "진리가 너희를 자유케 하리라",
    color: "#3f51b5",
    description: "당신은 지적이고 분석적이며 세상의 진실을 탐구하려 합니다. 객관적인 데이터와 논리를 바탕으로 현상을 통찰하며 지혜를 나누는 것을 좋아합니다.",
    likes: "독서, 지식 습득, 명확한 논리 구조",
    shadowDesc: "속거나 무지해 보이는 것에 대한 두려움으로 인해 감정적으로 냉담해질 수 있습니다. 현실에서 행동하거나 공감하기보다 비판만 하는 관찰자가 되어버린 모습이 그림자일 수 있습니다."
  },
  {
    id: "magician",
    name: "마법사 (The Magician)",
    motto: "나는 일어나게 만든다",
    color: "#673ab7",
    description: "당신은 변화를 이끌어내는 직관과 통찰력을 가졌습니다. 우주의 원리나 보이지 않는 힘을 이해하며, 불가능해 보이는 꿈을 현실로 바꾸는 능력자입니다.",
    likes: "직관, 기적 같은 변화, 가능성의 확장",
    shadowDesc: "의도치 않은 부정적인 결과에 대한 두려움으로 인해 상황을 조종하거나 권력을 독점하려 할 수 있습니다. 신비로운 측면에만 몰두하여 현실 감각을 잃어버리는 경향이 있습니다."
  },
  {
    id: "ruler",
    name: "통치자 (The Ruler)",
    motto: "질서가 전부다",
    color: "#ffc107",
    description: "당신은 책임감이 강하고 조직의 질서와 안정을 유지하는 능력이 탁월합니다. 번영하는 공동체나 가정을 이끄는 신뢰받는 리더의 기질을 타고났습니다.",
    likes: "통제권, 질서, 명확한 책임 분담",
    shadowDesc: "권위를 잃거나 혼란이 오는 것에 대한 두려움으로 인해 독선적이고 위계적인 태도를 취할 수 있습니다. 위임하지 못하고 모든 것을 스스로 통제하려는 강박이 당신의 숨겨진 그림자입니다."
  }
];

const questions = [
  // Innocent
  { id: 1, text: "나는 세상이 본질적으로 선한 곳이라고 믿으며, 미래에 대해 낙관적이다.", archetypeId: "innocent" },
  { id: 2, text: "복잡한 문제보다는 삶의 단순하고 정직한 기쁨들을 좋아한다.", archetypeId: "innocent" },
  { id: 3, text: "나쁜 일이 일어날까 봐 혹은 실수할까 봐 걱정되어 행동을 망설일 때가 많다.", archetypeId: "innocent" },
  // Orphan
  { id: 4, text: "사람들이 겪는 현실적인 고통에 깊이 공감하고, 누구나 평등한 대우를 받아야 한다고 생각한다.", archetypeId: "orphan" },
  { id: 5, text: "소외받거나 무시당하는 것에 대한 불안감이 커서 어디든 소속되려 노력한다.", archetypeId: "orphan" },
  { id: 6, text: "인생은 힘들고 기댈 곳이 필요하다고 느끼며, 냉소적인 생각이 들 때가 있다.", archetypeId: "orphan" },
  // Hero
  { id: 7, text: "목표를 달성하기 위해 스스로를 채찍질하고 장애물을 정면으로 돌파하는 데서 보람을 느낀다.", archetypeId: "hero" },
  { id: 8, text: "나약해 보이거나 무능해 보이는 것을 견딜 수 없어 스스로를 강하게 유지한다.", archetypeId: "hero" },
  { id: 9, text: "어려운 상황을 해결하고 성취를 이뤄내어 나의 가치를 증명하고 싶다.", archetypeId: "hero" },
  // Caregiver
  { id: 10, text: "다른 사람의 필요를 살피고 보살피며 평화롭고 안전한 환경을 만드는 것이 즐겁다.", archetypeId: "caregiver" },
  { id: 11, text: "나의 희생을 통해 주변이 행복해진다면 그것으로 내 삶의 의미가 충분하다.", archetypeId: "caregiver" },
  { id: 12, text: "내가 돕지 않으면 다른 사람들이 힘들어질까 봐 내 욕구를 포기할 때가 많다.", archetypeId: "caregiver" },
  // Explorer
  { id: 13, text: "자유롭게 새로운 세상을 경험하며 진정한 나 자신을 찾아가는 여정을 꿈꾼다.", archetypeId: "explorer" },
  { id: 14, text: "규율이나 관습에 얽매이기보다 독립적으로 나만의 길을 가는 것을 선호한다.", archetypeId: "explorer" },
  { id: 15, text: "어딘가에 안정적으로 정착하는 것보다 계속해서 새로운 자극을 찾는 경향이 있다.", archetypeId: "explorer" },
  // Rebel
  { id: 16, text: "기존의 낡고 비효율적인 방식은 완전히 부수고 새로운 질서를 만들어야 한다고 믿는다.", archetypeId: "rebel" },
  { id: 17, text: "모두가 '예'라고 할 때, 나는 의문을 제기하고 금기된 것에 도전하는 편이다.", archetypeId: "rebel" },
  { id: 18, text: "고장 난 시스템이나 불공정한 환경을 보면 강하게 분노가 차오르며 저항하고 싶다.", archetypeId: "rebel" },
  // Lover
  { id: 19, text: "사랑하는 사람과의 깊고 뜨거운 유대감, 정서적 일체감을 무엇보다 소중하게 생각한다.", archetypeId: "lover" },
  { id: 20, text: "아름다운 예술작품, 자연, 감각적인 즐거움에 깊이 매료되는 편이다.", archetypeId: "lover" },
  { id: 21, text: "혼자 남겨지거나 사랑받지 못하는 상태가 되는 것에 큰 두려움을 느낀다.", archetypeId: "lover" },
  // Creator
  { id: 22, text: "상상 속에 있는 것을 실제로 구현하여 나만의 독창적인 흔적을 남기고 싶다.", archetypeId: "creator" },
  { id: 23, text: "평범하게 사는 것보다 무언가 가치 있는 상징을 창조해 내는 인생을 살고 싶다.", archetypeId: "creator" },
  { id: 24, text: "내 비전이 완벽하게 실현되지 않으면 결과물에 만족하기가 무척 힘들다.", archetypeId: "creator" },
  // Jester
  { id: 25, text: "인생은 즐기기 위해 있는 것이다. 유머와 웃음으로 지루함을 타파해야 한다.", archetypeId: "jester" },
  { id: 26, text: "진지하고 심각한 상황을 가벼운 농담이나 장난으로 풀어내는 데 능숙하다.", archetypeId: "jester" },
  { id: 27, text: "책임감에 짓눌리거나 지루한 일상이 반복되면 견디기 힘들고 도망치고 싶다.", archetypeId: "jester" },
  // Sage
  { id: 28, text: "감정에 치우치기보다 세상을 객관적인 논리와 지식으로 명확히 이해하고 싶다.", archetypeId: "sage" },
  { id: 29, text: "신뢰할 수 있는 정보를 수집하고 분석하여 진실에 접근하려 노력한다.", archetypeId: "sage" },
  { id: 30, text: "주관적인 믿음보다는 보편적인 진리가 주는 힘을 신뢰한다.", archetypeId: "sage" },
  // Magician
  { id: 31, text: "직관을 믿으며, 꿈이나 보이지 않는 힘을 통해 현실을 변화시킬 수 있다고 믿는다.", archetypeId: "magician" },
  { id: 32, text: "원하는 변화를 일으키기 위해 주변 상황을 내가 바라는 방향으로 정렬하고 싶다.", archetypeId: "magician" },
  { id: 33, text: "내 노력이 의도하지 않은 부정적인 결과를 가져올지 모른다는 막연한 불안이 있다.", archetypeId: "magician" },
  // Ruler
  { id: 34, text: "혼란보다는 명확한 질서와 규율을 선호하며, 책임지고 이끄는 리더십을 발휘한다.", archetypeId: "ruler" },
  { id: 35, text: "나의 성공뿐만 아니라 내가 속한 집단의 번영과 안정을 만드는 일이 소중하다.", archetypeId: "ruler" },
  { id: 36, text: "상황이 통제 불능이 되거나 질서가 무너질 때 극심한 스트레스를 받는다.", archetypeId: "ruler" }
];

export default function App() {
  const [screen, setScreen] = useState('INTRO');
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState({});
  const [results, setResults] = useState(null);

  useEffect(() => {
    const s = {};
    archetypes.forEach(a => s[a.id] = 0);
    setScores(s);
  }, []);

  const handleAnswer = (val) => {
    const q = questions[qIndex];
    if (!q) return;
    const nextScores = { ...scores, [q.archetypeId]: (scores[q.archetypeId] || 0) + val };
    setScores(nextScores);

    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setScreen('LOADING');
      setTimeout(() => {
        const sorted = [...archetypes].sort((a, b) => (nextScores[b.id] || 0) - (nextScores[a.id] || 0));
        setResults({
          primary: sorted[0],
          auxiliary: sorted[1],
          shadow: sorted[sorted.length - 1]
        });
        setScreen('RESULT');
      }, 3000);
    }
  };

  const containerStyle = {
    backgroundColor: '#0a0b1e',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    color: '#e0e0e0',
    padding: '20px',
    lineHeight: '1.6'
  };

  const glassStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(15px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    padding: '50px 40px',
    maxWidth: '850px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)'
  };

  const buttonStyle = {
    background: 'linear-gradient(135deg, #8a2be2, #ff00ff)',
    border: 'none',
    padding: '16px 40px',
    color: 'white',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    marginTop: '30px',
    fontWeight: 'bold',
    transition: 'transform 0.2s',
    letterSpacing: '1px'
  };

  const optionStyle = {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '18px',
    color: '#fff',
    borderRadius: '12px',
    cursor: 'pointer',
    marginBottom: '12px',
    width: '100%',
    textAlign: 'center',
    fontSize: '1.05rem',
    transition: 'all 0.2s'
  };

  if (screen === 'INTRO') {
    return (
      <div style={containerStyle}>
        <div style={glassStyle}>
          <h1 style={{ fontSize: '3rem', marginBottom: '20px', fontWeight: '800', background: 'linear-gradient(to right, #fff, #8a2be2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>무의식의 그림자</h1>
          <p style={{ color: '#bbb', fontSize: '1.15rem', marginBottom: '40px' }}>
            칼 융의 분석심리학을 통해 당신의 깊은 내면을 들여다봅니다.<br />
            어떤 가치가 당신을 움직이고, 무엇이 당신의 뒤편에 숨어있을까요?
          </p>
          <button style={buttonStyle} onClick={() => setScreen('TEST')}>내면의 탐험 시작</button>
        </div>
      </div>
    );
  }

  if (screen === 'TEST') {
    const q = questions[qIndex];
    const progress = ((qIndex + 1) / questions.length) * 100;
    return (
      <div style={containerStyle}>
        <div style={{ ...glassStyle, maxWidth: '750px' }}>
          <div style={{ color: '#8a2be2', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '15px', letterSpacing: '2px' }}>JOURNEY {qIndex + 1} / {questions.length}</div>
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', marginBottom: '40px', borderRadius: '4px' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(to right, #8a2be2, #ff00ff)', transition: 'width 0.4s' }} />
          </div>
          <h2 style={{ marginBottom: '50px', fontSize: '1.6rem', fontWeight: '400', fontStyle: 'italic', wordBreak: 'keep-all' }}>"{q.text}"</h2>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {['매우 그렇다', '그렇다', '보통이다', '아니다', '전혀 아니다'].map((t, i) => (
              <button key={t} style={optionStyle} onClick={() => handleAnswer(4 - i)} onMouseEnter={e => e.target.style.background = 'rgba(138,43,226,0.2)'} onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.03)'}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'LOADING') {
    return (
      <div style={containerStyle}>
        <div style={{ width: '80px', height: '80px', border: '5px solid #8a2be2', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1.5s linear infinite' }} />
        <h2 style={{ color: '#8a2be2', marginTop: '30px', fontSize: '1.5rem', letterSpacing: '2px' }}>심연 속의 조각들을 맞추는 중...</h2>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (screen === 'RESULT' && results) {
    const { primary, auxiliary, shadow } = results;
    return (
      <div style={{ ...containerStyle, padding: '40px 20px' }}>
        <div style={{ ...glassStyle, maxWidth: '1000px', textAlign: 'left' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '50px', fontSize: '2.5rem' }}>당신의 무의식 지도</h1>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', marginBottom: '50px' }}>
            {/* Primary */}
            <div style={{ padding: '35px', borderRadius: '20px', background: 'rgba(255,255,255,0.02)', borderLeft: `6px solid ${primary.color}` }}>
              <div style={{ color: primary.color, fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '10px' }}>주원형: 나의 핵심 에너지</div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>{primary.name}</h2>
              <p style={{ color: '#ddd', fontSize: '1.05rem', marginBottom: '20px' }}>{primary.description}</p>
              <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <strong style={{ color: primary.color }}>이런 점을 좋아하시나요?</strong><br />
                <span style={{ fontSize: '0.95rem' }}>{primary.likes}</span>
              </div>
            </div>

            {/* Auxiliary */}
            <div style={{ padding: '35px', borderRadius: '20px', background: 'rgba(255,255,255,0.02)', borderLeft: `6px solid ${auxiliary.color}` }}>
              <div style={{ color: auxiliary.color, fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '10px' }}>보조원형: 나를 돕는 지원군</div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>{auxiliary.name}</h2>
              <p style={{ color: '#ddd', fontSize: '1.05rem', marginBottom: '20px' }}>{auxiliary.description}</p>
              <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <strong style={{ color: auxiliary.color }}>평소의 당신은?</strong><br />
                <span style={{ fontSize: '0.95rem' }}>{auxiliary.likes}</span>
              </div>
            </div>
          </div>

          {/* Shadow Section */}
          <div style={{ padding: '40px', borderRadius: '20px', background: 'rgba(255,0,0,0.03)', border: '1px solid rgba(255,0,0,0.2)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#ff4d4d' }} />
            <div style={{ color: '#ff4d4d', fontWeight: 'bold', fontSize: '1rem', marginBottom: '15px', letterSpacing: '1px' }}>그림자 (THE SHADOW): 숨겨진 면모</div>
            <h2 style={{ fontSize: '2.2rem', color: '#ff4d4d', marginBottom: '25px' }}>{shadow.name}</h2>
            <div style={{ fontSize: '1.1rem', color: '#ffdada', lineHeight: '1.9' }}>
              {shadow.shadowDesc}
              <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px dashed rgba(255,77,77,0.3)' }}>
                <strong>무의식적 메시지:</strong><br />
                당신이 이 원형의 성향을 거부하거나 두려워하고 있다면, 사실 그것은 당신이 가장 갈구하거나 혹은 변화를 위해 수용해야 할 **'황금 그림자'**일 수 있습니다.
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '60px' }}>
            <button style={buttonStyle} onClick={() => window.location.reload()}>새로운 탐색 시작</button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
